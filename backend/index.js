const express = require('express');
const { Client } = require('pg');
const app = express();

const client = new Client({
    host: process.env.DB_HOST || 'db-cinema',
    user: 'cine_admin',
    password: 'cinema2026',
    database: 'cinema_db'
});

const connectWithRetry = () => {
    client.connect()
        .then(() => console.log('Connecté à la BDD !'))
        .catch(err => {
            console.error('Échec de connexion, nouvelle tentative dans 5 secondes...');
            setTimeout(connectWithRetry, 5000);
        });
};

connectWithRetry();

app.get('/api/movies', async (req, res) => {
    try {
        const result = await client.query('SELECT * FROM movies');
        res.json(result.rows);
    } catch (err) {
        console.error("Erreur lors de la requête SQL:", err);
        res.status(500).json({ error: "Erreur BDD" });
    }
});

app.listen(3000, '0.0.0.0', () => {
    console.log('Serveur Cinéma démarré sur le port 3000');
});