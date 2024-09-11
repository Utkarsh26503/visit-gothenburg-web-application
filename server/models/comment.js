"use strict";

var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var commentSchema = new Schema({
    reply: { type: String, required: true},
    // author: {}
    // review: {}
});

module.exports = mongoose.model('comment', commentSchema);