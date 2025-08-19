const express = require('express');
const mongoose = require('mongoose');
const familiaModel = require('./src/model/familia');
const app = express();

app.use(express.json());

app.post('/familias', async (req, res) => {
  try {
    const { nome, idade, profissao } = req.body;
    const response = await familiaModel.create({ nome, idade, profissao });
    return res.status(201).json({ data: response });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

app.get('/familias', async (req, res) => {
  try {
    const membros = await familiaModel.find({});
    return res.status(200).json({ data: membros });
  } catch (err) {
    return res.status(500).json({ error: 'Erro ao listar famílias' });
  }
});


app.get('/familias/:id', async (req, res) => {
  try {
    const membro = await familiaModel.findById(req.params.id);
    if (!membro) return res.status(404).json({ error: 'Membro não encontrado' });
    return res.status(200).json({ data: membro });
  } catch (err) {
    return res.status(400).json({ error: 'Não foi possivel encontrar este ID' });
  }
});
app.put('/familias/:id', async (req,res) =>{
  if(!mongoose.isValidObjectId(req.params.id)){
    return res.status(400).json({
      data: {},
      message: 'O id não corresponde a um ObjectId valido'
    })
  }
  const membro = await familiaModel.updateOne({_id: req.params.id }, req.body)
   
  return res.status(200).json({
    data: membro
   })
})

app.delete('/familias/:id', async (req,res) =>{
  if(!mongoose.isValidObjectId(req.params.id)){
     return res.status(400).json({
      data: {},
      message: 'O id não correspondew a um ObjectId válido'
     })
  }
  const membro = await familiaModel.deleteOne({_id: req.params.id})

  return res.status(200).json({
    data: membro
  })
  })



app.listen(8080, () => {
  console.log('Servidor operacional');
});
