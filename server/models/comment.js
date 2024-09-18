"use strict";

var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var commentSchema = new Schema({
    reply: { type: String, required: true},
    author: {type: mongoose.Schema.Types.ObjectId, ref: 'user' , required: true},
    review: {type: mongoose.Schema.Types.ObjectId, ref: 'review' , required: true},
});

module.exports = mongoose.model('comment', commentSchema);