import express from "express"
import { deleteUser, getAllUsers, getUser, updateUser } from "../controllers/users.controller.js"
import { verifyAdmin, verifyToken, verifyUser } from "../utils/verifyToken.js"

const router = express.Router()
//authentication
router.get("/checkauthentication",verifyToken,(req,res,next)=>{
    res.send("hi user, you are logged in")
})

router.get("/checkuser/:id",verifyUser,(req,res,next)=>{
    res.send("hi user, you are logged in and you can delete your account")
})

router.get("/checkadmin/:id",verifyAdmin,(req,res,next)=>{
    res.send("hi admin, you are logged in and you can delete all account")
})
//update
router.put("/:id",verifyUser, updateUser)
//delete
router.delete("/:id",verifyUser,deleteUser)
//get
router.get("/:id",verifyUser,getUser)
//getall
router.get("/",verifyAdmin,getAllUsers)

export default router; 