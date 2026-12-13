const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // Register model
const Model = mongoose.model('trips');

// DELETE: /trips/:tripCode - deletes a trip
// Source: Mongoose. (n.d.). Queries.
// https://mongoosejs.com/docs/queries.html
const tripsList = async(req, res) => {
    const q = await Model
        .find({})
        .exec();

    if(!q) {
        return res
            .status(404)
            .json({ message: 'No trips found' });
    } else {
        return res
            .status(200)
            .json(q);
    }
};

// GET: /trips/:tripCode - lists a single trip
const tripsFindByCode = async(req, res) => {
    const q = await Model
        .find({ 'code': req.params.tripCode })
        .exec();

    if(!q) {
        return res
            .status(404)
            .json({ message: 'Trip not found' });
    } else {
        return res
            .status(200)
            .json(q);
    }
};

// POST: /trips - adds a new trip
const tripsAddTrip = async(req, res) => {
    try {
        const newTrip = await Model.create({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        });

        if (!newTrip) {
            return res
                .status(400)
                .json({ message: 'Unable to create trip' });
        }

        return res
            .status(201)
            .json(newTrip);

    } catch (err) {
        console.log(err);

        return res
            .status(400)
            .json(err);
    }
};

// PUT: /trips/:tripCode - updates an existing trip
const tripsUpdateTrip = async(req, res) => {
    try {
        const q = await Model
            .findOneAndUpdate(
                { 'code': req.params.tripCode },
                {
                    code: req.body.code,
                    name: req.body.name,
                    length: req.body.length,
                    start: req.body.start,
                    resort: req.body.resort,
                    perPerson: req.body.perPerson,
                    image: req.body.image,
                    description: req.body.description
                },
                { new: true }
            )
            .exec();

        if(!q) {
            return res
                .status(400)
                .json({ message: 'Trip not found' });
        } else {
            return res
                .status(201)
                .json(q);
        }

    } catch (err) {
        console.log(err);

        return res
            .status(400)
            .json(err);
    }
};

// DELETE: /trips/:tripCode - deletes a trip
const tripsDeleteTrip = async(req, res) => {
    try {
        const q = await Model
            .findOneAndDelete({ 'code': req.params.tripCode })
            .exec();

        if(!q) {
            return res
                .status(404)
                .json({ message: 'Trip not found' });
        } else {
            return res
                .status(200)
                .json(q);
        }

    } catch (err) {
        console.log(err);

        return res
            .status(400)
            .json(err);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};