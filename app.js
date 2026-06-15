import Express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
import patientsRoutes from "./routers/patientsRoutes.js"
import registerPatientsRoutes from "./routers/registerPatientsRoutes.js"
import loginPatientsRoutes from "./routers/loginPatientsRoutes.js"
import recoveryPasswordRoutes from "./routers/recoveryPasswordRoutes.js"


const app = Express();

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true
}))

app.use(cookieParser());
app.use(Express.json());

app.use("/api/patients", patientsRoutes);
app.use("/api/registerPatients", registerPatientsRoutes);
app.use("/api/loginPatients", loginPatientsRoutes);
app.use("/api/recoveryPassword", recoveryPasswordRoutes);

export default app;
