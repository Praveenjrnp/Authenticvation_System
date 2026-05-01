const express = require("express");
const StudentPortal = require("StudentDB");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const router = express.Router();

router.post("/register", async (req, res)=>{
    const {email, password} = req.body;

    const user = await StudentPortal.findOne({email});

    const hash = await bycrypt.hash(password, 10);
    await StudentrPortal.create({email, password:hash});
    res.json({message: "Registration Successful"});
});

router.post("/login", async(req, res)=>{
    const {email, password} = req.body;
    const user = await StudentPortal.findOne({email});
    if(!user){
        return res.status(400).json({message: "Wrong Password or Email"});
    }
    const MatchedPass = await bycrypt.compare(password, user.password);
    if(!MatchedPass){
        return res.status(400).json({message: "Wrong Password or Email"});
    }
});

module.exports = router;




