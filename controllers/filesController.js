import filesModel from "../models/filesModel.js";

const filesController = {};

filesController.getAllFiles = async (req, res) => {
    try {
        const files = await filesModel.find();
        return res.status(200).json(files)
    } catch (error) {
        console.log("Error" + error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

filesController.insertFiles = async (req, res) => {
    try {
        const {patient_id, diagnosis, medications, medicalNotes} = req.body;

        const newFile = new filesModel({
            patient_id,
            diagnosis,
            medications,
            medicalNotes
        });

        await newFile.save();

        return res.status(200).json({message: "File Saved"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

filesController.deleteFiles = async (req, res) => {
    try {
        const FileFound = await filesModel.findById(req.params.id);

        const FileDeleted = await filesModel.findByIdAndDelete(req.params.id);

        if (!FileDeleted){
            return res.status(400).json({message: "File not Found"})
        }

        return res.status(200).json({message: "File deleted"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"});
    }
}

filesController.updateFiles = async (req, res) =>{
    try {
        const {patient_id, diagnosis, medications, medicalNotes} = req.body;

        const Files = await filesModel.findById(req.params.id);

        const updateData = {
            patient_id,
            diagnosis,
            medications,
            medicalNotes
            }

    await filesModel.findByIdAndUpdate(req.params.id, updateData, {
        new: true,
    });
    return res.status(200).json({message: "File updated"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"});
    }
}

export default filesController;
