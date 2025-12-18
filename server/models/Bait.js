const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Bait = sequelize.define('Bait', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    type: {
        type: DataTypes.STRING, // 'artificial' or 'natural'
        allowNull: false
    },
    image: {
        type: DataTypes.STRING,
        allowNull: true
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    targetSpecies: { // Renamed from targetFish to match frontend/seed
        type: DataTypes.JSON, // Changed to JSON to store arrays directly
        allowNull: true
    }
});

module.exports = Bait;
