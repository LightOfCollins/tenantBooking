import { Router } from "express";
import controller from "../controllers/auth.controller.ts";
const router = Router();

router.post("/register", controller.register);

export default router;
