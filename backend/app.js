const express = require("express");
const bodyParser = require('body-parser');
const mongoose = require("mongoose");

// Bonne adresse
const Thing = require('./models/Things')

//Connexion à MongoDB valide
//Code du cours manifestement obsolète
mongoose
.connect("mongodb+srv://syntaxerror:Mongo12345@cluster0.28mlqmf.mongodb.net/openclassrooms")
  .then(() => console.log("Connexion à MongoDB réussie !"))
  .catch(err => console.error("Connexion à MongoDB échouée :", err));

const app = express();

//app.use(express.json());

//Headers
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content, Accept, Content-Type, Authorization",
  );
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, PATCH, OPTIONS",
  );
  next();
});

app.use(bodyParser.json());

// Route POST
app.post('/api/stuff', (req, res, next) => {
  delete req.body._id;
  const thing = new Thing({
//Spread operator
    ...req.body
  });
  thing.save()
    .then(() => res.status(201).json({ message: 'Objet enregistré !'}))
    .catch(error => res.status(400).json({ error }));
});

//Route PUT
app.put('/api/stuff/:id', (req, res, next) => {
  Thing.updateOne({ _id: req.params.id }, { ...req.body, _id: req.params.id })
    .then(() => res.status(200).json({ message: 'Objet modifié !'}))
    .catch(error => res.status(400).json({ error }));
});

//Route Delete
app.delete('/api/stuff/:id', (req, res, next) => {
  Thing.deleteOne({ _id: req.params.id })
    .then(() => res.status(200).json({ message: 'Objet supprimé !'}))
    .catch(error => res.status(400).json({ error }));
});

//Route GET pour Affichage dynamique
app.get('/api/stuff/:id', (req, res, next) => {
  Thing.findOne({_id: req.params.id})
  .then(things => res.status(200).json(things)) 
  .catch(error => res.status(400).json({error}));
});

// Route GET
app.get('/api/stuff', (req, res, next) => {
  Thing.find()
    .then(things => res.status(200).json(things))
    .catch(error => res.status(400).json({ error }));
});

module.exports = app;
