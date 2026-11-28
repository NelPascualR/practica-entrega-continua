
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Ruta principal
app.get('/', (req, res) => {
    res.send(`
        <h1>¡Hola Mundo!</h1>
        <p>Mi primera aplicación web utilizando Docker.</p>
        <p>Práctica de Entrega Continua - Electiva 2</p>
    `);
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
