"use strict";

var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var userSchema = new Schema({
    username: { type: String, required: true, unique: true},
    email: { type: String, required: true, unique: true},
    password: { type: String, required: true},
    isAdmin: {type:Boolean, required:true},
    reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'review'}]
});

module.exports = mongoose.model('user', userSchema);