const express = require('express');
const router = express.Router();
const db = require('../firebase');

// POST: ajouter ou mettre à jour la disponibilité
router.post('/', async (req, res) => {
  const { medcinNom, date, creneaux } = req.body;

  if (!medcinNom || !date || !Array.isArray(creneaux)) {
    return res.status(400).send({ error: 'Champs requis manquants ou invalides.' });
  }

  try {
    const snapshot = await db.collection('disponibilites')
      .where('medcinNom', '==', medcinNom)
      .where('date', '==', date)
      .get();

    if (!snapshot.empty) {
      const docId = snapshot.docs[0].id;
      await db.collection('disponibilites').doc(docId).update({ creneaux });
      return res.send({ message: 'Disponibilité mise à jour' });
    }

    await db.collection('disponibilites').add({ medcinNom, date, creneaux });
    res.status(201).send({ message: 'Disponibilité ajoutée' });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

// GET route (pareil)

module.exports = router;
