import patientsModel from "../models/patientsModel.js";
import { v2 as cloudinary} from "cloudinary";

const patientsController = {};

patientsController.getAllPatients = async (req, res) => {
    try {
        const patients = await patientsModel.find();
        return res.status(200).json(patients);
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
};

patientsController.insertPatients = async (req, res) => {
    try {
        const {name, lastName, email, password, birthdate, phone, address, phoneEmergencyContacts} = req.body;

        const newPatients = new patientsModel({
            name,
            lastName,
            email,
            password,
            birthdate,
            phone,
            address,
            phoneEmergencyContacts,
            profilePhoto: req.file.path,
            public_id: req.file.filename
        });

        await newPatients.save();

        return res.status(200).json({message: "Patient saved"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"});
    }
};

patientsController.deletePatients = async (req, res) => {
    try {
        const patientFound = await patientsModel.findById(req.params.id)

        await cloudinary.uploader.destroy(patientFound.public_id);

        const patientDeleted = await patientsModel.findByIdAndDelete(req.param.id);

        if (!patientDeleted){
            return res.status(400).json({message: "Patient not Found"})
        }

        return res.status(200).json({message: "Patient deleted"})
    } catch (error) {
        console.log("error " + error)
        return res.status(500).json({message: "internal Server Error"})
    }
};

patientsController.updatePatients = async (req, res) => {
    try {
        const {name, lastName, email, password, birthdate, phone, address, phoneEmergencyContacts} = req.body;

        const patientFound = await patientsModel.findById(req.params.id);

        const updateData = {
            name,
            lastName,
            email,
            password,
            birthdate,
            phone,
            address,
            phoneEmergencyContacts
        }

        if (req.file){
            await cloudinary.uploader.destroy(patientFound.public_id)

            updateData.profilePhoto = req.file.path;
            updateData.public_id = req.file.filename;
        }

        await patientsModel.findByIdAndUpdate(req.params.id , updateData, {
            new: true
        });

        return res.status(200).json({message: "Patient Updated"})
    } catch (error) {
        console.log("error" + error);
        res.status(500).json({message: "Internal Server Error"})
    }
}

export default patientsController;