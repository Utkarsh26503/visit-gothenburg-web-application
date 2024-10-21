const express = require('express');
const router = express.Router();
const Review = require('../models/review');
const User = require('../models/user');
const Attraction = require('../models/attraction');
const Comment = require('../models/comment');

// POST Create Review for a user
router.post('/api/users/:authorID/reviews', async (req, res) => {
    try {
        console.log(`Looking for user with ID: ${req.params.authorID}`);
        
        const user = await User.findById(req.params.authorID);
        if (!user) {
            console.error("User not found");
            return res.status(404).send({ message: "User not found" });
        }
        console.log("User found:", user);

        const review = new Review({
            ...req.body,
            author: user._id  
        });
        
        console.log("Saving review:", review);
        await review.save();
        console.log("Review saved successfully.");

        // Add the review to the user's reviews array
        if (!user.reviews || !Array.isArray(user.reviews)) {
            user.reviews = [];
        }
        user.reviews.push(review._id);
        await user.save();
        console.log("User updated with review.");

        // Update the attraction to include this review
        const attraction = await Attraction.findById(req.body.attractions); // Fetch attraction
        if (!attraction) {
            console.error("Attraction not found");
            return res.status(404).send({ message: "Attraction not found" });
        }
        
        console.log("Attraction found:", attraction);
        attraction.reviews.push(review._id); // Add review to attraction
        
        // Fetch all reviews for the attraction to calculate avgRating
        const reviews = await Review.find({ attractions: req.body.attractions });
        
        // Calculate the new average rating
        const totalStars = reviews.reduce((sum, r) => sum + r.stars, 0);
        attraction.avgRating = (totalStars / reviews.length).toFixed(1); // Update avgRating

        await attraction.save();
        console.log("Attraction updated with review and avgRating:", attraction.avgRating);

        res.status(201).send(review);
    } catch (error) {
        console.error("Error creating review:", error);
        res.status(500).send({ message: "Error creating review", error: error.message });
    }
});



//GET All Reviews of a users
router.get('/api/users/:authorID/reviews', async (req, res) => {
    try {
        const reviews = await Review.find({ author: req.params.authorID }).populate('author', 'username').populate('attractions').select('stars text _id');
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

// GET reviews for a specific attraction
router.get('/api/attractions/:attractionsID/reviews', async (req, res) => {
    try {
        const reviews = await Review.find({ attractions: req.params.attractionsID })
            .populate('author', 'username')  // Populate author field to get the username
            .select('stars text author _id'); // Include author field in the selection
        res.status(200).send(reviews);
    } catch (error) {
        res.status(500).send({ message: "Error retrieving reviews", error: error.message });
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
        if (!req.body.text) return res.sendStatus(400);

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