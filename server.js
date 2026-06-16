const usuariosRoutes = require('./routes/usuarios');
const recursosRoutes = require('./routes/recursos');
// Importa Express
const express = require('express');

// Importa CORS
const cors = require('cors');

// Carga variables .env
require('dotenv').config();

// Importa conexión PostgreSQL
const pool = require('./db');

// Crea aplicación Express
const app = express();

// Habilita CORS
app.use(cors());

// Permite recibir JSON
app.use(express.json());
app.use('/usuarios', usuariosRoutes);
app.use('/recursos', recursosRoutes);

app.use(
    '/uploads',
    express.static('uploads')
);

// Ruta de prueba BD
app.get('/test-db', async (req, res) => {

    try {

        // Ejecuta consulta simple
        const resultado = await pool.query('SELECT NOW()');

        // Devuelve resultado
        res.json(resultado.rows);

    } catch (error) {

        // Muestra error
        console.error(error);

        res.status(500).json({
            error: error.message
        });

    }

});

// Puerto servidor
const PORT = process.env.PORT || 3000;

// Inicia servidor
app.listen(PORT, () => {

    console.log(`Servidor ejecutándose en puerto ${PORT}`);

});