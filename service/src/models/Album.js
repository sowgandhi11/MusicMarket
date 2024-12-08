//TODO: Change once schema is defined
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db'); 

const Album = sequelize.define('Album', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    artist: {
        type: DataTypes.STRING,
        allowNull: false,
    }
});

module.exports = Album;
