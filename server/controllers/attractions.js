const express = require('express');
const router = express.Router();
const Attraction = require('../models/attraction');

//get attraction
router.get('/api/attractions/:attractionID', async(req,res) =>{
    try {
        const attraction = await Attraction.findById(req.params.attractionID);

        if (!user){
            return res.status(404).send({ message: "Attraction not found"});
         }
         res.status(200).send(attraction); 
    } catch(error){
        res.status(500).send({ message: "Error getting attraction", error: error.message });
    }
});

//get all attractions
router.get('/api/attractions', async (req, res) => {
    try {
        const attractions = await Attraction.find();
        res.status(200).send(attractions);
    } catch (error) {
        res.status(500).send({ message: "Error retrieving attractions", error: error.message });
    }
});