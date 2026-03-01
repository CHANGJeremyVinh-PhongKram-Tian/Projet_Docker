Projet Cinema Docker
Ce projet est une application web conteneurisée permettant d'afficher une liste de films via une architecture micro-services.

Architecture
L'application est composée de quatre services :

Database : Instance PostgreSQL pour le stockage des données.

API : Serveur Node.js (Express) assurant la liaison avec la base de données.

Frontend : Interface utilisateur statique (HTML/CSS/JS).

Gateway : Serveur Nginx servant de reverse proxy pour le routage des requêtes.

Installation et Démarrage
1. Lancer les services
A la racine du projet, exécutez la commande suivante pour construire et démarrer les containers :

Bash

docker compose up -d --build
2. Initialiser les données
Exécutez la commande suivante pour créer la table et insérer les films de test (Inception et Interstellar) :

Bash

docker exec -i docker-db-cinema-1 psql -U cine_admin -d cinema_db <<EOF
CREATE TABLE IF NOT EXISTS movies (id SERIAL PRIMARY KEY, title VARCHAR(100), year INT);
INSERT INTO movies (title, year) VALUES ('Inception', 2010), ('Interstellar', 2014) ON CONFLICT DO NOTHING;
EOF
Accès aux Services
Application Web : http://localhost:8080

API (JSON) : http://localhost:8080/api/movies

Maintenance
Consulter les logs : docker compose logs -f api-cinema

Vérifier le contenu de la base : docker exec -it docker-db-cinema-1 psql -U cine_admin -d cinema_db -c "SELECT * FROM movies;"

Arrêter et supprimer les volumes : docker compose down -v

Structure du Projet
Plaintext

backend/
frontend/
nginx/         
docker-compose.yml 