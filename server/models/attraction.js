"use strict";

var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var attractionSchema = new Schema({
    attractionName: { type: String, required: true, unique: true},
    location: { type: String, required: true, unique: true},
    description: { type: String, required: true, unique: true},
    avgRating: { type: Number, default: 0},
    reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'review' }] // Reference to reviews
});

module.exports = mongoose.model('attraction', attractionSchema);