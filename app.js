const express = require('express');
const mongoose = require('mongoose');

const app = express();

mongoose.connect(
  process.env.MONGO_URI
)
.then(() => console.log('MongoDB conectado'))
.catch(err => console.log(err));

app.get('/', (req, res) => {
  res.send('API funcionando correctamente');
});

app.listen(3000, () => {
  console.log('Servidor ejecutándose en puerto 3000');
});