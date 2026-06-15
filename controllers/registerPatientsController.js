import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import patientsModel from "../models/patientsModel.js";
import { config } from "../config.js";
import { register } from "module";
import { text } from "body-parser";

const registerPatientsController = {};

registerPatientsController.register = async (req, res) =>{
    try {
        const {name, lastName, email, password, birthdate, phone, address, phoneEmergencyContacts} = req.body;

        const existPatient = await patientsModel.findOne({email});
        if(existPatient){
            return res.status(400).json({message: "Patient already exists"});
        }

        const passwordHashed = await bcryptjs.hash(password, 10);

        const randomCode = crypto.randomBytes(3).toString("hex");

        const token = jsonwebtoken.sign(
            {
               name,
               lastName,
               email,
               password: passwordHashed,
               birthdate,
               phone,
               address,
               phoneEmergencyContacts,
            },
            config.JWT.secret,
            {expiresIn: "15m"}
        );

        res.cookie("registrationCookie", token, {maxAge: 15*60*1000})

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_password,
            },
        });

        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "Verificacion de Cuenta",
            text:
            "Para verificar tu cuenta utiliza este codigo " + randomCode + " " + "expira en 15 minutos"
        };

        transporter.sendMail(mailOptions, (error, info)=>{
            if (error){
                console.log("error " + error);
                return res.status(500).json({message: "Error sending mail"})
            }
            return res.status(200).json({message: "Email sent"});
        });
    } catch (error) {
        console.log("error " + error);
        res.status(500).json({message: "Internal Server Error"});
    }
};

registerPatientsController.verifyCode = async (req, res) => {
    try {
        const { verificationCodeRequest} = req.body;

        const token = req.cookies.registrationCookie;

        const decoded = jsonwebtoken.verify(token, config.JWT.secret);
        const {
            randomCode: storedCode,
            name,
            lastName,
            email,
            password,
            birthdate,
            phone,
            address,
            phoneEmergencyContacts,
        } = decoded;

        if (verificationCodeRequest !== storedCode) {
            return res.status(400).json({message: "invalid Code"});
        }

        const newPatient = patientsModel({
            name,
            lastName,
            email,
            password,
            birthdate,
            phone,
            address,
            phoneEmergencyContacts,
            isVerified: true
        });

        await newPatient.save();

        res.clearCookie("registrationCookie");

        return res.status(200).json({message: "Patient Saved Correctly"})
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"})
    }
};

export default registerPatientsController;