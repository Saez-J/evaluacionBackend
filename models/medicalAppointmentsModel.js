import mongoose, { Schema , model} from "mongoose"
import patientsModel from "./patientsModel"
import { type } from "node:os"

const AppointmentsSchema = new Schema({
    patient_id: {
        type: mongoose.Types.ObjectId,
        ref: "Patients"
    },
    speciality_id: {
        type: mongoose.Types.ObjectId,
        ref: "Specialties"
    },
    appointmentDate: {type: Date},
    reason: {type: String},
    status: {type: String},
    observations: {type: String}
}, {
    timestamps: true,
    strict: false
})

export default model("Appointments", AppointmentsSchema)