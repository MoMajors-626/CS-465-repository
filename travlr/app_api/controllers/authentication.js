const passport = require('passport');
const mongoose = require('mongoose');
const User = require('../models/user');

const register = async (req, res) => {
  // Make sure all fields were entered
  if (!req.body.name || !req.body.email || !req.body.password) {
    return res
      .status(400)
      .json({"message": "All fields required"});
  }

  const user = new User({
    name: req.body.name,
    email: req.body.email,
    password: ''
  });

  // Set the password
  user.setPassword(req.body.password);

  const q = await user.save();

  if (!q) {
    return res
      .status(400)
      .json(err);
  } else {
    // Return the token
    const token = user.generateJWT();
    return res
      .status(200)
      .json({token});
  }
};

const login = (req, res) => {
  // Make sure email and password were entered
  if (!req.body.email || !req.body.password) {
    return res
      .status(400)
      .json({"message": "All fields required"});
  }

  // Use Passport to check the login
  passport.authenticate('local', (err, user, info) => {
    if (err) {
      return res
        .status(404)
        .json(err);
    }

    if (user) {
      // Login worked, return a new token
      const token = user.generateJWT();
      res
        .status(200)
        .json({token});
    } else {
      // Login failed
      res
        .status(401)
        .json(info);
    }
  })(req, res);
};

module.exports = {
  register,
  login
};