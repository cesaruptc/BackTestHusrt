const { DataTypes } = require('sequelize');
const sequelize = require('../../config/configDb');
const Usuario = require('../generales/Usuario');
const Equipo = require('./Equipo');

const ReporteChequeo = sequelize.define('ReporteChequeo', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    fechaHora: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    estado: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    observaciones: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Usuario,
            key: 'id'
        }
    },
    equipoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Equipo,
            key: 'id'
        }
    }
}, {
    tableName: 'ReporteChequeo',
    timestamps: true
});

ReporteChequeo.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });
Usuario.hasMany(ReporteChequeo, { foreignKey: 'usuarioId', as: 'reportesChequeo' });

ReporteChequeo.belongsTo(Equipo, { foreignKey: 'equipoId', as: 'equipo' });
Equipo.hasMany(ReporteChequeo, { foreignKey: 'equipoId', as: 'reportesChequeo' });

module.exports = ReporteChequeo;