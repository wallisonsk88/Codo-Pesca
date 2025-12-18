const { Sequelize } = require('sequelize');
const path = require('path');

// Initialize Database (Hybrid: Cloud Postgres vs Local SQLite)
const dbUrl = process.env.DATABASE_URL;

const sequelize = dbUrl
    ? new Sequelize(dbUrl, {
        dialect: 'postgres',
        protocol: 'postgres',
        logging: false,
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: false // Required for Neon/Render free tier
            }
        }
    })
    : new Sequelize({
        dialect: 'sqlite',
        storage: path.join(__dirname, '../database.sqlite'),
        logging: false
    });

console.log(`Database Configured: ${dbUrl ? 'PostgreSQL (Cloud)' : 'SQLite (Local)'}`);

module.exports = sequelize;
