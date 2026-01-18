const express = require('express');
const router = express.Router();
const db = require('../firebase');

// Ajouter un utilisateur
router.post('/', async (req, res) => {
  try {
    const data = req.body;
    const docRef = await db.collection('users').add(data);
    res.status(201).send({ id: docRef.id });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

// Lister tous les utilisateurs
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('users').get();
    const utilisateurs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).send(utilisateurs);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

module.exports = router;
