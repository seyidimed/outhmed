const express = require('express');
const router = express.Router();
const db = require('../firebase');

// Enregistrement d’un rendez-vous
router.post('/', async (req, res) => {
  const { nomPatient, medcinNom, date, heure, patientID } = req.body;

  if (!nomPatient || !medcinNom || !date || !heure || !patientID) {
    return res.status(400).send({ error: 'Champs requis manquants.' });
  }

  try {
    await db.collection('rendezvous').add({
      nomPatient,
      medcinNom,
      patientID,
      date,
      heure,
      status: 'Confirmé',
      timestamp: new Date()
    });

    res.status(201).send({ message: 'Rendez-vous enregistré' });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Récupération des rendez-vous d’un patient
router.get('/:patientID', async (req, res) => {
  try {
    const patientID = req.params.patientID;
    const snapshot = await db.collection('rendezvous').where('patientID', '==', patientID).get();

    if (snapshot.empty) {
      return res.status(200).send([]);
    }

    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    res.status(200).send(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Modifier un rendez-vous
router.put('/:id', async (req, res) => {
  const { date, heure } = req.body;
  const id = req.params.id;

  if (!date || !heure) {
    return res.status(400).send({ error: 'Date et heure sont requises' });
  }

  try {
    await db.collection('rendezvous').doc(id).update({
      date,
      heure,
      status: 'Modifié',
    });
    res.status(200).send({ message: 'Rendez-vous modifié' });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

module.exports = router;

