"use strict";

var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var attractionSchema = new Schema({
    attractionName: { type: String, required: true, unique: true},
    location: { type: String, required: true, unique: true},
    description: { type: String, required: true, unique: true},
    avgRating: { type: Number, default: 0}
    // implement reviews somehow, should connect to other
});

module.exports = mongoose.model('attraction', attractionSchema);