import medicalEquipmentsModel from "../models/medicalEquipmentsModel";
import { v2 as cloudinary} from "cloudinary";

const medicalEquipmentsController = {};

medicalEquipmentsController.getAllEquipments = async (req, res) => {
    try {
        const equipments = await medicalEquipmentsModel.find();
        return res.status(200).json(equipments);
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
};

medicalEquipmentsController.insertEquipments = async (req, res) => {
    try {
        const {equipmentName, description, brand, model, purcharseDate, maintenanceDate, condition, status} = req.body;

        const newEquipments = new medicalEquipmentsModel({
            equipmentName,
            description,
            brand,
            model,
            purcharseDate,
            maintenanceDate,
            condition,
            image: req.file.path,
            public_id: req.file.filename,
            status
        });

        await newEquipments.save();

        return res.status(200).json({message: "Equipment saved"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"});
    }
};

medicalEquipmentsController.deleteEquipments = async (req, res) => {
    try {
        const equipmentsFound = await medicalEquipmentsModel.findById(req.params.id)

        await cloudinary.uploader.destroy(equipmentsFound.public_id);

        const equipmentDeleted = await medicalEquipmentsModel.findByIdAndDelete(req.param.id);

        if (!equipmentDeleted){
            return res.status(400).json({message: "Equipment not Found"})
        }

        return res.status(200).json({message: "Equipment deleted"})
    } catch (error) {
        console.log("error " + error)
        return res.status(500).json({message: "internal Server Error"})
    }
};

medicalEquipmentsController.updateEquipment = async (req, res) => {
    try {
        const {equipmentName, description, brand, model, purcharseDate, maintenanceDate, condition, status} = req.body;

        const equipmentsFound = await medicalEquipmentsModel.findById(req.params.id);

        const updateData = {
            equipmentName,
            description,
            brand,
            model,
            purcharseDate,
            maintenanceDate,
            condition,
            status
        }

        if (req.file){
            await cloudinary.uploader.destroy(patientFound.public_id)

            updateData.image = req.file.path;
            updateData.public_id = req.file.filename;
        }

        await medicalEquipmentsModel.findByIdAndUpdate(req.params.id , updateData, {
            new: true
        });

        return res.status(200).json({message: "Equipment Updated"})
    } catch (error) {
        console.log("error" + error);
        res.status(500).json({message: "Internal Server Error"})
    }
}

export default medicalEquipmentsController;