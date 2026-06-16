// Importa Express
const express = require('express');

// Crea un router
const router = express.Router();

// Importa la conexión PostgreSQL
const pool = require('../db');

// Endpoint para registrar usuarios
router.post('/', async (req, res) => {

    try {

        // Obtiene datos enviados desde el cliente
        const { nombre, email } = req.body;

        // Inserta usuario en PostgreSQL
        const resultado = await pool.query(
            `
            INSERT INTO usuarios(nombre,email)
            VALUES($1,$2)
            RETURNING *
            `,
            [nombre, email]
        );

        // Devuelve usuario creado
        res.status(201).json(resultado.rows[0]);

    } catch (error) {

        // Muestra error en consola
        console.error(error);

        // Devuelve error
        res.status(500).json({
            error: error.message
        });

    }

});

// Endpoint para listar usuarios
router.get('/', async (req, res) => {

    try {

        // Consulta todos los usuarios
        const resultado = await pool.query(
            'SELECT * FROM usuarios ORDER BY id'
        );

        // Devuelve los usuarios
        res.json(resultado.rows);

    } catch (error) {

        // Muestra error
        console.error(error);

        // Devuelve error
        res.status(500).json({
            error: error.message
        });

    }

});

// Exporta router
module.exports = router;