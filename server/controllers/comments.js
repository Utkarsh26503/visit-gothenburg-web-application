const express = require('express');
const router = express.Router();
const Review = require('../models/review');
const User = require('../models/user');
const Comment = require('../models/comment');

// POST Create Comment on a Review
router.post('/api/reviews/:reviewId/comments', async (req, res) => {
    try {
        const review = await Review.findById(req.params.reviewId);
        if (!review) {
            return res.status(404).send({ message: "Review not found" });
        }

        const user = await User.findById(req.body.author);
        if (!user) {
            return res.status(404).send({ message: "User not found" });
        }

        const comment = new Comment({
            reply: req.body.reply,
            author: user._id,
            review: review._id
        });

        await comment.save();

        review.comments.push(comment._id);  // Link comment to review
        await review.save();

        res.status(201).send(comment);
    } catch (error) {
        res.status(500).send({ message: "Error creating comment", error: error.message });
    }
});

// GET All Comments for a Review
router.get('/api/reviews/:reviewId/comments', async (req, res) => {
    try {
        const review = await Review.findById(req.params.reviewId).populate({
            path: 'comments',
            populate: { path: 'author', select: 'username' }
        });

        if (!review) {
            return res.status(404).send({ message: "Review not found" });
        }

        res.status(200).send(review.comments);
    } catch (error) {
        res.status(500).send({ message: "Error retrieving comments", error: error.message });
    }
});

// PATCH Update a Specific Comment
router.patch('/api/reviews/:reviewId/comments/:commentId', async (req, res) => {
  try {
      // Find the comment by reviewId and commentId
      const comment = await Comment.findOne({
          _id: req.params.commentId,
          review: req.params.reviewId
      });

      if (!comment) {
          return res.status(404).send({ message: "Comment not found" });
      }

      // Update the comment with new content from request body
      if (req.body.reply) {
          comment.reply = req.body.reply;
      }

      // Save the updated comment
      await comment.save();

      res.status(200).send({ message: "Comment updated successfully", comment });
  } catch (error) {
      res.status(500).send({ message: "Error updating comment", error: error.message });
  }
});


// DELETE a Specific Comment
router.delete('/api/reviews/:reviewId/comments/:commentId', async (req, res) => {
    try {
        const comment = await Comment.findOneAndDelete({
            _id: req.params.commentId,
            review: req.params.reviewId
        });

        if (!comment) {
            return res.status(404).send({ message: "Comment not found" });
        }

        // Remove the comment from the review's comments array
        await Review.findByIdAndUpdate(req.params.reviewId, {
            $pull: { comments: req.params.commentId }
        });

        res.status(200).send({ message: "Comment deleted successfully" });
    } catch (error) {
        res.status(500).send({ message: "Error deleting comment", error: error.message });
    }
});

module.exports = router;

  
  
  