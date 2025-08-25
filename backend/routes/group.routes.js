import express from "express";
import { auth } from "../middleware/auth.js";
import { addMemberController, createGroupController, groupMessage, removeMemberController } from "../controller/group.controller.js";

const router = express.Router();

router.post('/create',auth,createGroupController);
router.post('/add',auth,addMemberController);
router.put('/remove',auth,removeMemberController);
router.post('/message',auth,groupMessage);

export default router;