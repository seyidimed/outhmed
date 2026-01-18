const express = require('express');
const cors = require('cors');

const disponibilitesRoutes = require('./routes/disponibilites');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/disponibilites', disponibilitesRoutes);

const rendezvousRoutes = require('./routes/rendezvous');
app.use('/api/rendezvous', rendezvousRoutes);

const listeAttenteRoutes = require('./routes/liste-attente');
app.use('/api/liste-attente', listeAttenteRoutes);



app.listen(3001, '0.0.0.0', () => {
  console.log('✅ Serveur backend lancé sur http://localhost:3001');
});
