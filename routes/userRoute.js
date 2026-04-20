const express = require("express");
const route = express.Router();
const User = require("../modules/user");
const bcrypt = require("bcrypt")


route.get("/login", async (req, res)=>{
    const users = await User.deleteMany()
    res.status(200).send(users)
})
route.post("/register", async (req, res) => {
    try {
        const {username, password} = req.body;
        const userExist = await User.findOne({username: username})
        console.log(req.body)
        if (userExist) {
            res.status(400).send("already exist")
            return
        }
        const passHash = await bcrypt.hash(password, 10)
        const user = new User({username, password: passHash})
        user.save()
        res.status(200).send("Added user successfull")
    }catch {
        res.status(404).send(err.message)
    }
})
route.post("/login", async (req, res) => {
    console.log(req.body)
    try {
        const {username, password} = req.body;
        const userExist = await User.findOne({username: username});
        if (userExist) {
            const isMatch = await bcrypt.compare(password, userExist.password);
            if (isMatch) {
                res.status(200).json({todo: userExist.todo});
                return
            }
        }
        res.status(400).send("User not found")
    } catch {
        res.status(404).json({error: err.messege})
    }
})
route.put("/addtodo", async (req, res) => {
    try{
        const {username, todo} = req.body;
        await User.findOneAndUpdate({username: username}, {todo: [...todo]})
        res.status(200).send("Added Todo successfull")
    }catch {
        res.status(404).json({error: err.messege})
    }
})
module.exports = route

