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

// PATCH Update the description of an attraction
router.patch('/api/attractions/:attractionId', async (req, res) => {
    try {
        // Find the attraction by ID and update the description
        const updatedAttraction = await Attraction.findByIdAndUpdate(
            req.params.attractionId, // Use the correct parameter name
            { description: req.body.description }, // Only update the description
            { new: true, runValidators: true } // Returns the updated document and validates it
        );

        if (!updatedAttraction) {
            return res.status(404).send({ message: "Attraction not found" });
        } 
        
        // Send the updated attraction as the response
        res.status(200).send(updatedAttraction);

    } catch (error) {
        res.status(500).send({ message: "Error updating description", error: error.message });
    }
});


// PUT for updating attraction
router.put('/api/attractions/:attractionID', async (req, res) => {
    try {
        const attractionID = req.params.attractionID;
        if(!req.body.attractionName){ return res.status(400).send({ message: "Attraction name missing" });}
        if(!req.body.location){ return res.status(400).send({ message: "Attraction location missing" });}
        if(!req.body.description){ return res.status(400).send({ message: "Attraction description missing" });}
        if(!req.body.avgRating){  return res.status(400).send({ message: "Attraction rating missing" });}
        if(!req.body.reviews){  return res.status(400).send({ message: "Attraction reviews missing" });}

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