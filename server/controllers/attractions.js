const express = require('express');
const router = express.Router();
const Attraction = require('../models/attraction');

// POST attraction
router.post('/api/attractions', async(req,res) => {
    try {
            const attractions = await Attraction.findById(req.params.attractionID);
            if (!attractions) {
                const attraction = new Attraction(req.body);

                await attraction.save();
                res.status(200).send({message: 'attraction created'});
            }
            else {
                return res.status(400).send({ message:'This attraction already exists'});
            }
        } catch(error){
        res.status(500).send({ message: "Error creating attraction", error: error.message});
    }
});

//get attraction
router.get('/api/attractions/:attractionID', async(req,res) =>{
    try {
        const attraction = await Attraction.findById(req.params.attractionID);

        if (!attraction){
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

//delete attraction
router.delete('/api/attractions/:attractionID', async(req,res)=>{
    try{
        const del= await Attraction.findByIdAndDelete(req.params.attractionID);
            if (!del) {
                return res.status(400).send({ message:"Attraction couldn't be found"});
            }
            res.status(200).send({message: "Attraction successfully deleted"})
    } catch (error) {
        res.status(500).send({ message: "Error deleting attraction", error: error.message });
    }
});

//delete all attractions
router.delete('/api/attractions' , async(req,res)=>{
    try {
        const result = await Attraction.deleteMany({})
        res.status(200).send({message: "All attractions deleted"})
    } catch(error) {
        res.status(500).send({ message: "Error deleting attractions", error: error.message});    
    }
});

//patch description
router.patch('/api/attractions/:attractionId', async(req,res) => {
    try{
        const attraction = await Attractions.findByIdAndUpdate(req.params.Attractions,{description: req.body.description});
        
        if(!attraction){
            return res.status(404).send({ message: "Attraction not found"});
        } 
        res.status(200).send(attraction);

    }catch(error){
        res.status(500).send({ message: "Error updating description", error: error.message});    
    }
});

// PUT for updating attraction
router.put('/api/attractions/:attractionID', async (req, res) => {
    try {
        const attractionID = req.params.attractionID;

        // Find the attraction by ID and update it with the new data
        const updatedAttraction = await Attraction.findByIdAndUpdate(
            attractionID,
            req.body, // This will update all fields
            { new: true, runValidators: true } // Returns the updated document and ensures validation is run
        );

        if (!updatedAttraction) {
            return res.status(404).send({ message: 'Attraction not found' });
        }

        res.status(200).send(updatedAttraction);
    } catch (error) {
        res.status(500).send({ message: 'Error updating attraction', error: error.message });
    }
});

module.exports = router;