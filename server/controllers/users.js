const express = require('express');
const router = express.Router();
const User = require('../models/user');


// POST Create a user
router.post('/api/users', async(req,res) => {
    try {
        var admins = await User.findOne({isAdmin:true});
        if(!admins){
            var admin= new User({username: "Admin", email: "visitGothenburg@gmail.com", password:"DefaultAdmin123", isAdmin: true});
            await admin.save();
        }

        const user = new User(req.body);

        await user.save();
        res.status(201).send({message: 'user created', _id:user._id, username: user.username, email: user.email});
        
    } catch(error){
        const users = await User.findOne({ username: req.body.username});
        if (users) {
            res.status(400).send({ message:'Username already in use', error: error.message});
        } else {
            res.status(500).send({ message: "Error creating user", error: error.message});
        }
    }
});

//GET user 
router.get('/api/users/:username', async(req,res) => {
    try {
        const user = await User.findOne(req.params);
        res.status(200).send(user); 
    }
    catch(error){
        const users = await User.findOne(req.params);
        if (users) {
            res.status(404).send({ message:'This user does not exist', error: error.message});
        } else {
            res.status(500).send({ message: "Error fetching user", error: error.message});
        }    
    }
});

//Get all users
router.get('/api/users', async(req,res) =>{
    try{
        const users = await User.find();

        if(!users){
            return res.status(404).send({message: "No users found"})
        }
        res.status(201).send(users);
    }catch(error){
        res.status(500).send({ message: "Error finding user", error: error.message});    
    }
})

//Patch for password
router.patch('/api/users/:username', async(req,res) => {
    try{
        const user = await User.findOneAndUpdate(req.params,{email: req.body.email,password: req.body.password});
        
        if(!user){
            return res.status(404).send({ message: "User not found"});
        } 
        res.status(201).send(user);

    }catch(error){
        res.status(500).send({ message: "Error updating user", error: error.message});    
    }
});


//Delete user
router.delete('/api/users/:username', async(req,res) =>{
    try {
        const user = await User.findOneAndDelete(req.params);
        res.status(201).send({ message:"user successfully deleted"});
    } catch(error) {
        res.status(500).send({ message: "Error deleting user", error: error.message});    
    }
});

//delete all users
router.delete('/api/users', async(req,res)=>{
    try {
        const user = await User.deleteMany({})
        res.status(201).send({message: "All users deleted"})
    } catch(error) {
        res.status(500).send({ message: "Error deleting users", error: error.message});    
    }
});

module.exports = router;