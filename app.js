require('dotenv').config();
const express = require('express');
const path = require('path');
const eventoRoutes = require('./src/routes/eventosRoutes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.use('/eventos', eventoRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'API EventoTech rodando com sucesso!' });
});

app.use((req, res) => {
    res.status(404).json({ error: 'Rota não encontrada' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:3000`);
});
