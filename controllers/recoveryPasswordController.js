import jsonwebtoken from "jsonwebtoken";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import nodemailer from "nodemailer";
import HTMLRecoveryMail from "../utils/sendMailRecovery.js"
import { config } from "../config.js"
import patientsModel from "../models/patientsModel.js"
import { error } from "console";

const recoveryPassword = {};

recoveryPassword.requestCode = async (req, res) => {
    try {
        const {email} = req.body;

        const userFound = await patientsModel.findOne({email});
        if(!userFound){
            return res.status(400).json({message: "User not found"})
        }

        const randomCode = crypto.randomBytes(3).toString("hex");
        const token = jsonwebtoken.sign(
            {email, randomCode, userType: "Patient", verified: false},
            config.JWT.secret,
            {
                expiresIn: "15m"
            }
        )
        res.cookie("recoveryCookie", token , {maxAge: 15*60*1000});

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_password,
            }
        });

        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "codigo de recuperacion",
            body: "El codigo vence en 15 minutos",
            html: HTMLRecoveryMail(randomCode)
        }

        transporter.sendMail(mailOptions, (error, info) =>{
            if (error){
                console.log(error);
                return res.status(500).json({message: "Error sending mail"});
            }
        });

        res.status(200).json({message: "code sent succesfully"});
    } catch (error) {
        console.log(error + " error");
        res.status(500).json({message: "Internal Server Error"});
    }
}

recoveryPassword.verifyCode = async (req, res) =>{
    try {
        const { code } = req.body;
        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        if (code !== decoded.randomCode){
            return res.status(400).json({message: "invalid Code"})
        }

        const newToken = jsonwebtoken.sign(
            {email: decoded.email, userType: "Patient", verified: true},
            config.JWT.secret,
            {expiresIn: "15m"}
        );

        res.cookie("recoveryCookie", newToken, {maxAge: 15*60*1000})
        return res.status(200).json({message: "Code verified successfully"})
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

recoveryPassword.newPassword = async (req, res) => {
    try {
        const {newPassword, confirmedNewPassword} = req.body;

        if(newPassword !== confirmedNewPassword){
            return res.status(400).json({message: "Password doesnt match"});
        }
        
        const token = req.cookies.recoveryCookie
        const decoded = jsonwebtoken.verify(token, config.JWT.secret)

        if(!decoded.verified){
            return res.status(400).json({message: "Code not verified"})
        }

        const passwordHash = await bcrypt.hash(newPassword, 10)

        await patientsModel.findByIdAndUpdate(
            {email: decoded.email},
            {password: passwordHash},
            {new: true}
        )

        res.clearCookie("recoveryCookie")
        return res.stats(200).json({message: "Password Updated"});
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"});
    }
}

export default recoveryPassword;