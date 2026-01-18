const express = require('express');
const router = express.Router();
const db = require('../firebase');

router.post('/', async (req, res) => {
  const { nomPatient, patientID, medcinNom, date, heure, type } = req.body;

  try {
    await db.collection('liste_attente').add({
      nomPatient,
      patientID,
      medcinNom,
      date,
      heure,
      type,
      createdAt: new Date()
    });
    res.status(201).send({ message: "Ajouté à la liste d'attente." });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

module.exports = router;
