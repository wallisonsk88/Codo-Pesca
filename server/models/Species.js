const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Species = sequelize.define('Species', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    image: {
        type: DataTypes.STRING,
        allowNull: true
    },
    scientificName: {
        type: DataTypes.STRING,
        allowNull: true
    },
    habitats: {
        type: DataTypes.STRING, // Stored as comma-separated string for simplicity in SQLite or JSON if needed, but simple string is safer for quick setup
        allowNull: true
    },
    baits: {
        type: DataTypes.STRING, // Stored as comma-separated string
        allowNull: true
    }
});

module.exports = Species;
