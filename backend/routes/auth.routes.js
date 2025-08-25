import express from "express";
import { registerController, loginController, logoutController , userInfoController, getUsers, addFriendController, getUserFriendsController} from "../controller/auth.controller.js";
import {auth} from "../middleware/auth.js";

const router = express.Router();

router.post('/login',loginController);
router.post('/register',registerController);
router.post('/logout',logoutController);
router.get('/info',auth,userInfoController);
router.get('/users',auth,getUsers);
router.get('/get',auth,getUserFriendsController);
router.put('/add',auth,addFriendController);

export default router;