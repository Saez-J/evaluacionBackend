import specialtiesModel from "../models/specialtiesModel";

const specialtiesController = {};

specialtiesController.getAllSpecialities = async (req, res) => {
    try {
        const specialities = await specialtiesModel.find();
        return res.status(200).json(specialities)
    } catch (error) {
        console.log("Error" + error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

specialtiesController.insertSpecialities = async (req, res) => {
    try {
        const {specialtyName, description, isAvailable} = req.body;

        const newSpecialty = new specialtiesModel({
            specialtyName, 
            description,
            isAvailable
        });

        await newSpecialty.save();

        return res.status(200).json({message: "Specialty Saved"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

specialtiesController.deleteSpecialties = async (req, res) => {
    try {
        const specialtyFound = await specialtiesModel.findById(req.params.id);

        const specialitiesDeleted = await specialtiesModel.findByIdAndDelete(req.params.id);

        if (!specialitiesDeleted){
            return res.status(400).json({message: "speciality not Found"})
        }

        return res.status(200).json({message: "Specialties deleted"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"});
    }
}

specialtiesController.updateSpecialities = async (req, res) =>{
    try {
        const {specialtyName, description, isAvailable} = req.body;

        const specialities = await specialtiesModel.findById(req.params.id);

        const updateData = {
        specialtyName,
        description,
        isAvailable
        }

    await specialtiesModel.findByIdAndUpdate(req.params.id, updateData, {
        new: true,
    });
    return res.status(200).json({message: "specialty updated"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"});
    }
}

export default specialtiesController;
