-- Crée l'utilisateur 'odoo' avec un mot de passe
CREATE ROLE odoo WITH LOGIN PASSWORD 'odoo';

-- Donne à l'utilisateur 'odoo' les droits de super-utilisateur
ALTER USER odoo WITH SUPERUSER CREATEDB CREATEROLE;
