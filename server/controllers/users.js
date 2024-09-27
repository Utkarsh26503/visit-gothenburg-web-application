const express = require('express');
const router = express.Router();
const User = require('../models/user');


// POST Create a user
router.post('/api/users', async(req,res) => {
    try {
        const admins = await User.find({"isAdmin":true});
        if(!admins){
            var admin= new User({username: "Admin", email: "visitGothernburg@gmail.com", password:"DefaultAdmin123"});
            await admin.save();
            return res.status(200).send({message: "default admin created"});
        } else{
            const users = await User.findById(req.params.username);
            if (!users) {
                const user = new User(req.body);

                await user.save();
                res.status(200).send({message: 'user created'});
            }
            else {
                return res.status(400).send({ message:'Username already in use'});
            }
        }
        } catch(error){
        res.status(500).send({ message: "Error creating user", error: error.message});
    }
});

//GET user 
router.get('/api/users/:userId', async(req,res) => {
    try {
        const user = await User.findById(req.params.userId);

        if (!user){
           return res.status(404).send({ message: "User not found"});
        }
        res.status(200).send(user); 
    }
    catch(error){
        res.status(500).send({ message: "Error finding user", error: error.message});    
    }
});

//Get all users
router.get('/api/users', async(req,res) =>{
    try{
        const users = await User.find();

        if(!users){
            return res.status(404).send({message: "No users found"})
        }
        res.status(200).send(users);
    }catch(error){
        res.status(500).send({ message: "Error finding user", error: error.message});    
    }
})

//Patch for password
router.patch('/api/users/:userId', async(req,res) => {
    try{
        const user = await User.findByIdAndUpdate(req.params.userId,{password: req.body.password});
        
        if(!user){
            return res.status(404).send({ message: "User not found"});
        } 
        res.status(200).send(user);

    }catch(error){
        res.status(500).send({ message: "Error updating password", error: error.message});    
    }
});


//Delete user
router.delete('/api/users/:userId', async(req,res) =>{
    try {
        const user = await User.findByIdAndDelete(req.params.userId);
        if(!user){
            return res.status(404).send({ message: "User not found"});
        }
        res.status(200).send({ message:"user successfully deleted"});
    } catch(error) {
        res.status(500).send({ message: "Error deleting user", error: error.message});    
    }
});

//delete all users
router.delete('/api/users', async(req,res)=>{
    try {
        const user = await User.deleteMany({})
        res.status(200).send({message: "All users deleted"})
    } catch(error) {
        res.status(500).send({ message: "Error deleting users", error: error.message});    
    }
});

module.exports = router;