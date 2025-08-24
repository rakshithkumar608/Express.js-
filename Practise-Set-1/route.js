import express from "express";
import { userLogin } from "../controller";
import { userLogout } from "./servers";


const router = express.Router();

router.get('/login',userLogin);
router.get('/logout',userLogout);

export default router;