"use strict";

var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var reviewSchema = new Schema({
    text: { type: String, required: true},
    stars: { type: Number, min: 1, max: 5, required: true},
    author: {type: mongoose.Schema.Types.ObjectId, ref: 'user' , required: true},
    attractions: {type: mongoose.Schema.Types.ObjectId, ref: 'attraction' , required: true},
    comments: [{type: mongoose.Schema.Types.ObjectId, ref: 'comment' , required: true}]
});

module.exports = mongoose.model('review', reviewSchema);