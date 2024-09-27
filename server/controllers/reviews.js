const express = require('express');
const router = express.Router();
const Review = require('../models/review');
const User = require('../models/user');
const Attraction = require('../models/attraction');
const Comment = require('../models/comment');

// POST Create Review for a user
router.post('/api/users/:authorID/reviews', async (req, res) => {
    try {
        const users = await User.findById(req.params.authorID);
        if (!users) {
            return res.status(404).send({ message: "User not found" });
        }

        const review = new Review({
            ...req.body,
            author: users._id  
        });

        await review.save();

        // Add the review to the user's reviews array
        if( !users.reviews || !Array.isArray(users.reviews)){
            users.reviews = [];
        }
        users.reviews.push(review._id);
        await users.save();

        // Update the attraction to include this review
        const attraction = await Attraction.findById(req.body.attractions); // Fetch attraction
        if (!attraction) {
            return res.status(404).send({ message: "Attraction not found" });
        }

        attraction.reviews.push(review._id); // Add review to attraction
        await attraction.save();

        res.status(201).send(review);
    } catch (error) {
        res.status(500).send({ message: "Error creating review", error: error.message });
    }
});


//GET All Reviews of a users
router.get('/api/users/:authorID/reviews', async (req, res) => {
    try {
        const reviews = await Review.find({ author: req.params.authorID }).populate('author', 'username').select('stars text _id');
        res.status(200).send(reviews);
    } catch (error) {
        res.status(500).send({ message: "Error retrieving reviews", error: error.message });
    }
});

//GET a Specific Review of a users
router.get('/api/users/:authorID/reviews/:rId', async (req, res) => {
    try {
        const review = await Review.findById(req.params.rId).populate('author', 'username'); 

        if (!review) { // Check if the review exists
            return res.status(404).send({ message: "Review not found" });
        }
        if (review.author._id.toString() !== req.params.authorID) { 
            return res.status(404).send({ message: "Review not found for users" });
        }
        // Respond with the review data
        res.status(200).send(review);
    } catch (error) {
        res.status(500).send({ message: "Error retrieving review", error: error.message });
    }
});

//DELETE a Specific Review of a users
router.delete('/api/users/:authorID/reviews/:rId', async (req, res) => {
    try {
        const review = await Review.findOneAndDelete({ 
            _id: req.params.rId, 
            author: req.params.authorID 
        });

        if (!review) {
            return res.status(404).send({ message: "Review not found" });
        }
        res.status(200).send({ message: "Review deleted successfully" });
    } catch (error) {
        res.status(500).send({ message: "Error deleting review", error: error.message });
    }
});


router.put('/api/reviews/:rID', async (req, res) => {
    try {
        const rID = req.params.rID;

        // Find the review by ID and update it with the new data
        const updatedReview = await Review.findByIdAndUpdate(
            rID,
            req.body, // This will update all fields
            { new: true, runValidators: true } // Returns the updated document and ensures validation is run
        );

        if (!updatedReview) {
            return res.status(404).send({ message: 'Review not found' });
        }

        res.status(200).send(updatedReview);
    } catch (error) {
        res.status(500).send({ message: 'Error updating Review', error: error.message });
    }
});

module.exports = router;