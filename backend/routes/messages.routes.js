import express from "express";
import { auth } from "../middleware/auth.js";
import {getMessageController, sentMessageController} from "../controller/message.controller.js"


const router = express.Router();

router.post('/send',auth,sentMessageController);
router.get('/get',auth,getMessageController);


export default router;