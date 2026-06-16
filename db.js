// Importa Pool para gestionar conexiones PostgreSQL
const { Pool } = require('pg');

// Carga variables del archivo .env
require('dotenv').config();

// Crea el pool de conexiones
const pool = new Pool({

    // Usuario PostgreSQL
    user: process.env.DB_USER,

    // Contraseña PostgreSQL
    password: process.env.DB_PASSWORD,

    // Host PostgreSQL
    host: process.env.DB_HOST,

    // Puerto PostgreSQL
    port: process.env.DB_PORT,

    // Base de datos
    database: process.env.DB_NAME

});

// Exporta la conexión
module.exports = pool;