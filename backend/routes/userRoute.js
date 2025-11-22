import express from "express";
import { Login, Signup, editUserDetails, getUserDetails } from "../controllers/userController.js";
//import upload from "../middlwares/multer";
import authenticateToken from "../middlwares/authMiddleware.js";

const userRouter = express.Router();

//signup
userRouter.post('/user-signup', Signup);
userRouter.post('/user-login', Login)
userRouter.get('/user-details', authenticateToken, getUserDetails);
userRouter.put('/user-details', authenticateToken, editUserDetails);



export default userRouter;