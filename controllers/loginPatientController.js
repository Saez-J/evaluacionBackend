import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";
import { config } from "../config.js";
import patientsModel from "../models/patientsModel.js";

const loginPatientsController = {};

loginPatientsController.login = async (req, res) => {
    try {
        const {email, password} = req.body;

        const patientFound = patientsModel.findOne({email})

        if(!patientFound){
            return res.status(404).json({message: "Patient not Found"});
        }

        if (patientFound.timeOut && patientFound.timeOut > Date.now()){
            return res.status(403).json({message: "Account is blocked"});
        }

        const isMatch = await bcrypt.compare(password, patientFound.password);

        if (!isMatch){
            patientFound.loginAttemps = (patientFound.LoginAttemps + 1) 
            await patientFound.save();
             if (patientFound.loginAttemps >= 5){
            patientFound.timeOut = Date.now()+5*60*1000; 
        }
        await patientFound.save();
        return res.status(403).json({message: "Account is wrong pass"});
        }

        patientFound.loginAttemps = 0;
        patientFound.timeOut = null;

        const token = jsonwebtoken.sign({id: patientFound.id, userType: "Patient"},
        config.JWT.secret,
        {expiresIn: "30d"}
        )

        res.cookie("AuthCookie", token)

        return res.status(200).json({message: "Lgin Successfull", token});
    } catch (error) {
        console.log(error + "Error en el Login");
        return res.status(500).json({message: "Internal Server Error"})
    }
}

export default loginPatientsController;
