const express = require('express');
const router = express.Router();
const Review = require('../models/review');
const User = require('../models/user');
const Attraction = require('../models/attraction');
const Comment = require('../models/comment');


// POST Create Review for a users
router.post('/api/users/:id/reviews', async (req, res) => {
    try {
        const users = await users.findById(req.params.id);
        if (!users) {
            return res.status(404).send({ message: "users not found" });
        }
        
        const review = new Review({
            ...req.body,
            usersId: users.id  // note: it's 'usersId' to match the review schema
        });
        await review.save();
        users.reviews.push(review.id);
        await users.save();
        
        res.status(201).send(review);
    } catch (error) {
        res.status(500).send({ message: "Error creating review", error: error.message });
    }
});

//GET All Reviews of a users
router.get('/api/users/:id/reviews', async (req, res) => {
    try {
        const reviews = await Review.find({ uID: req.params.id }).select('stars text _id');
        res.status(200).send(reviews);
    } catch (error) {
        res.status(500).send({ message: "Error retrieving reviews", error: error.message });
    }
});

//GET a Specific Review of a users
router.get('/api/users/:uID/reviews/:rId', async (req, res) => {
    try {
        const review = await Review.findById(req.params.rId).populate('uID'); 

        if (!review) { // Check if the review exists
            return res.status(404).send({ message: "Review not found" });
        }
        if (review.uID._id.toString() !== req.params.uID) { 
            return res.status(404).send({ message: "Review not found for users" });
        }
        // Respond with the review data
        res.status(200).send(review);
    } catch (error) {
        res.status(500).send({ message: "Error retrieving review", error: error.message });
    }
});

//DELETE a Specific Review of a users
router.delete('/api/users/:uId/reviews/:rId', async (req, res) => {
    try {
        const review = await Review.findOneAndDelete({ 
            _id: req.params.rId, 
            uId: req.params.uId 
        });

        if (!review) {
            return res.status(404).send({ message: "Review not found" });
        }
        res.status(200).send({ message: "Review deleted successfully" });
    } catch (error) {
        res.status(500).send({ message: "Error deleting review", error: error.message });
    }
});
