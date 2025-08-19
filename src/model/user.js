// src/model/user.js
const mongoose = require('mongoose');
const connect = require('../../config/mongo');

connect(); 

const userSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true },
  },
  { collection: 'users', timestamps: true }
);

const User = mongoose.models.User || mongoose.model('User', userSchema);

module.exports = User;
