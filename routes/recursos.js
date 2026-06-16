// Importa Express
const express = require('express');

// Crea router
const router = express.Router();

// Importa Multer para subir archivos
const multer = require('multer');

// Importa PostgreSQL
const pool = require('../db');

// Configuración de almacenamiento
const storage = multer.diskStorage({

    // Carpeta donde se guardarán los archivos
    destination: function (req, file, cb) {

        cb(null, 'uploads/');

    },

    // Nombre del archivo
    filename: function (req, file, cb) {

        cb(
            null,
            Date.now() + '-' + file.originalname
        );

    }

});

// Configuración final de Multer
const upload = multer({
    storage: storage
});

// Registrar recurso multimedia
router.post(
    '/',
    upload.single('archivo'),
    async (req, res) => {

        try {

            const {
                titulo,
                descripcion,
                usuario_id
            } = req.body;

            const archivo_url =
                req.file.filename;

            const resultado =
                await pool.query(
                    `
                    INSERT INTO recursos
                    (
                        titulo,
                        descripcion,
                        archivo_url,
                        usuario_id
                    )
                    VALUES
                    (
                        $1,$2,$3,$4
                    )
                    RETURNING *
                    `,
                    [
                        titulo,
                        descripcion,
                        archivo_url,
                        usuario_id
                    ]
                );

            res.status(201).json(
                resultado.rows[0]
            );

        } catch (error) {

            console.error(error);

            res.status(500).json({
                error: error.message
            });

        }

    }
);

// Listar recursos
router.get('/', async (req, res) => {

    try {

        const resultado =
            await pool.query(
                `
                SELECT *
                FROM recursos
                ORDER BY id
                `
            );

        res.json(
            resultado.rows
        );

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: error.message
        });

    }

});

// Obtener metadatos
router.get('/:id', async (req, res) => {

    try {

        const { id } = req.params;

        const resultado =
            await pool.query(
                `
                SELECT *
                FROM recursos
                WHERE id = $1
                `,
                [id]
            );

        res.json(
            resultado.rows[0]
        );

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: error.message
        });

    }

});

module.exports = router;