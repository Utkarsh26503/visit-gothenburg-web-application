"use strict";

var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var reviewSchema = new Schema({
    text: { type: String, required: true},
    stars: { type: Number, min: 1, max: 5, required: true},
    // author: {}
    // attraction: {}
    // comments: {}
});

module.exports = mongoose.model('review', reviewSchema);