const express = require('express');
const router = express.Router();
const User = require('../models/user');


// POST Create a user
router.post('/api/users', async(req,res) => {
    try {
            const users = await User.findById(req.params.username);
            if (!users) {
                return res.status(400).send({ message:'Username already in use'});
            }
            else {
                const user = new User(req.body);

                await user.save();
            }
        } catch(error){
        res.status(500).send({ message: "Error creating user", error: error.message});
    }
});

//GET user 
router.get('/api/users/:username', async(req,res) => {
    try {
        const user = await User.findById(req.params.username);

        if (!user){
           return res.status(404).send({ message: "User not found"});
        }
        res.status(200).send(user); 
    }
    catch(error){
        res.status(500).send({ message: "Error finding user", error: error.message});    
    }
});

//Update username
router.put('/api/users/:username', async(req,res) => {
    try{
        const user = await User.findByIdAndUpdate(req.params.username, req.body);

        if(!user){
            return res.status(404).send({ message: "User not found"});
        } else {
            res.status(200).send(user);
        }
    }catch(error){
        res.status(500).send({ message: "Error updating username", error: error.message});    
    }
});

//Delete user
router.delete('/api/users/:username', async(req,res) =>{
    try {
        const user = await User.findByIdAndDelete(req.params.username);
        if(!user){
            return res.status(404).send({ message: "User not found"});
        }
        res.status(200).send(user);
    } catch(error) {
        res.status(500).send({ message: "Error updating username", error: error.message});    
    }
});
