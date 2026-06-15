import { Schema , model} from "mongoose"

const filesSchema = new Schema({
    patient_id: {
            type: mongoose.Types.ObjectId,
            ref: "Patients"
        },
    diagnosis: {type: String},
    medications: [
        {
            medicineName: {type: String}
        }
    ],
    medicalNotes: {type: String}
}, {
    timestamps: true,
    strict: false
})

export default model("Files", filesSchema)