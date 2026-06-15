import medicalAppointmentsModel from "../models/medicalAppointmentsModel.js";

const medicalAppointmentsController = {};

medicalAppointmentsController.getAllMedicalAppointments = async (req, res) => {
    try {
        const medicalAppointment = await medicalAppointmentsModel.find();
        return res.status(200).json(medicalAppointment)
    } catch (error) {
        console.log("Error" + error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

medicalAppointmentsController.insertsMedicalAppointments = async (req, res) => {
    try {
        const {patient_id, speciality_id, appointmentDate, reason, status, observations} = req.body;

        const newMedicalAppointments = new medicalAppointmentsModel({
            patient_id,
            speciality_id,
            appointmentDate,
            reason,
            status,
            observations
        });

        await newMedicalAppointments.save();

        return res.status(200).json({message: "Medical Appointment Saved"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

medicalAppointmentsController.deleteMedicalAppointments = async (req, res) => {
    try {
        const medicalAppointmentsFound = await medicalAppointmentsModel.findById(req.params.id);

        const medicalAppointmentsDeleted = await medicalAppointmentsModel.findByIdAndDelete(req.params.id);

        if (!medicalAppointmentsFound){
            return res.status(400).json({message: "Medical Appointment not Found"})
        }

        return res.status(200).json({message: "Medical Appointment deleted"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"});
    }
}

medicalAppointmentsController.updateMedicalAppointments = async (req, res) =>{
    try {
        const {patient_id, speciality_id, appointmentDate, reason, status, observations} = req.body;

        const medicalAppointment = await medicalAppointmentsModel.findById(req.params.id);

        const updateData = {
            patient_id,
            speciality_id,
            appointmentDate,
            reason,
            status,
            observations
        }

    await medicalAppointmentsModel.findByIdAndUpdate(req.params.id, updateData, {
        new: true,
    });
    return res.status(200).json({message: "medical appointment updated"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"});
    }
}

export default medicalAppointmentsController;
