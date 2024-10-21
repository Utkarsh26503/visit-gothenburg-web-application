const express = require('express');
const router = express.Router();
const User = require('../models/user');
const Review = require('../models/review');
const Comment = require('../models/comment');
const Attraction = require('../models/attraction');
const user = require('../models/user');


// POST Create a user
router.post('/api/users', async(req,res) => {
    try {
        var admins = await User.findOne({isAdmin:true});
        if(!admins){
            var admin= new User({username: "Admin", email: "visitGothenburg@gmail.com", password:"123", isAdmin: true});
            await admin.save();
        }

        const users = await User.findOne({ username: req.body.username});
        const email = await User.findOne({email: req.body.email})
        if (users) {
            return res.status(400).send({ message:'Username already in use', error: error.message});
        } else if (email) {
            return res.status(409).send({ message: "That email is already in use", error: error.message});
        } else {
            const user = new User(req.body);
            await user.save();
            res.status(201).send({message: 'user created', _id:user._id, username: user.username, email: user.email});
        }
    } catch(error){
        const users = await User.findOne({ username: req.body.username});
        const email = await User.findOne({email: req.body.email})
        if (users) {
            return res.status(400).send({ message:'Username already in use', error: error.message});
        } else if (email) {
            return res.status(409).send({ message: "That email is already in use", error: error.message});
        }else {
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
        res.status(200).send(users);
    }catch(error){
        res.status(500).send({ message: "Error finding user", error: error.message});    
    }
})

//Patch for password
router.patch('/api/users/:username', async(req,res) => {
    try{
        const users = await User.findOne({email: req.body.email})
        if (users) {
            return res.status(400).send({ message: "That email is already in use", error: error.message});
        }
        const user = await User.findOneAndUpdate(req.params,{email: req.body.email,password: req.body.password});
        
        if(!user){
            return res.status(404).send({ message: "User not found"});
        } 
        res.status(200).send(user);

    }catch(error){
        const users = await User.findOne({email: req.body.email})
        if (users) {
            res.status(400).send({ message: "That email is already in use", error: error.message});
        } else {
            res.status(500).send({ message: "Error updating user", error: error.message});    
        }
    }
});


//Delete user
router.delete('/api/users/:username', async(req,res) =>{
    try {
        const user = await User.findOneAndDelete(req.params);
        if(!user){
            return res.status(404).send({ message: "User not found"});
        } 

        // Find all reviews associated with this user
        const reviews = await Review.find({ author: user._id });
        const comments =  await Comment.find({ author: user._id });

        // Delete all comments associated with each review
        await Comment.deleteMany({ _id: { $in: reviews.flatMap(review => review.comments) } });
        // Delete all comments associated with the user
        await Comment.deleteMany({ author: user._id });
        // Delete all reviews associated with the user
        await Review.deleteMany({ author: user._id });

        for (i=0; i < reviews.length; i++) { //for each review by the user
            let attraction = await Attraction.findById(reviews[i].attractions);  //find the attraction its posted to
            let index = attraction.reviews.indexOf(reviews[i]._id); //find its index number in the reviews array
            attraction.reviews.splice(index,1); //remove the review from the array

            // Fetch all reviews of the attraction to recalculate avgRating
            const attReviews = await Review.find({ attractions: attraction._id });
            
            if(attReviews && attReviews.length) {
                // Calculate the new average rating
                let totalStars = attReviews.reduce((sum, r) => sum + r.stars, 0);
                attraction.avgRating = (totalStars / attReviews.length).toFixed(1); // Update avgRating
            } else {
                attraction.avgRating = 0;
            }

            await attraction.save() //update the attraction 
        }

        for (i=0; i < comments.length; i++) { //for each coment by the user
            var review = await Review.findById(comments[i].review); //find the review its responding to

            if (review){
                var index = review.comments.indexOf(comments[i]._id); //find its index number in the comments array
                review.comments.splice(index,1); //remove the comment from the array
                await review.save();  //update the review
            }
        }

        res.status(200).send({ message:"user successfully deleted along with their reviews and comments"});
    } catch(error) {
        res.status(500).send({ message: "Error deleting user", error: error.message});    
    }
});

//delete all users
router.delete('/api/users', async(req,res)=>{
    try {
        await User.deleteMany({});
        await Review.deleteMany({});
        await Comment.deleteMany({});
        await Attraction.updateMany({},{avgRating: 0, reviews: []}); // reset the reviews array for all attractions

        res.status(200).send({message: "All users, reviews and comments deleted"})
    } catch(error) {
        res.status(500).send({ message: "Error deleting users", error: error.message});    
    }
});

module.exports = router;