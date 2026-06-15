import { Schema , model} from "mongoose"

const specialtiesModel = new Schema({
    specialtyName: {type: String},
    description: {type: String},
    isAvailable: {type: Boolean},
}, {
    timestamps: true,
    strict: false
})

export default model("Specialties", specialtiesModel)