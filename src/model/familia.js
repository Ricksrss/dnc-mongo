const mongoose = require('mongoose');
const connect = require('../../config/mongo');

connect()

const familiaSchema = mongoose.Schema({
    nome: String,
    idade: Number,
    profissao: String,
},{
    timestamps: true,
})

const familiaModel = mongoose.model('familias', familiaSchema)

module.exports = familiaModel