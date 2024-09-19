const Comment = require('../models/comment');
const Review = require('../models/review');
const User = require('../models/user');


// Create comment
exports.createComment = async (req, res, next) => {
    try {
      const { reply, author, review } = req.body;
      
      // Ensure the author and review exist
      const user = await User.findById(author);
      const reviewExists = await Review.findById(review);
      
      if (!user || !reviewExists) {
        return res.status(404).json({ message: "User or Review not found" });
      }
      
      // Create a new comment
      const comment = new Comment({
        reply,
        author,
        review,
      });
      
      await comment.save();
      res.status(201).json(comment);
    } catch (err) {
      next(err);
    }
};

// Get all comments
exports.getAllComments = async (req, res, next) => {
    try {
      const comments = await Comment.find().populate('author review');
      res.json(comments);
    } catch (err) {
      next(err);
    }
};
  
// Get a specific comment by ID
exports.getCommentById = async (req, res, next) => {
    try {
      const comment = await Comment.findById(req.params.id).populate('author review');
      if (!comment) {
        return res.status(404).json({ message: "Comment not found" });
      }
      res.json(comment);
    } catch (err) {
      next(err);
    }
};

// Update comment (PUT)
exports.updateComment = async (req, res, next) => {
    try {
      const { reply } = req.body;
      const comment = await Comment.findById(req.params.id);
      
      if (!comment) {
        return res.status(404).json({ message: "Comment not found" });
      }
      
      // Update the comment's reply
      comment.reply = reply || comment.reply;
      await comment.save();
      
      res.json(comment);
    } catch (err) {
      next(err);
    }
};

// Delete comment by ID
exports.deleteComment = async (req, res, next) => {
    try {
      const comment = await Comment.findByIdAndDelete(req.params.id);
      
      if (!comment) {
        return res.status(404).json({ message: "Comment not found" });
      }
      
      res.json({ message: "Comment deleted successfully" });
    } catch (err) {
      next(err);
    }
  };
  
  
  