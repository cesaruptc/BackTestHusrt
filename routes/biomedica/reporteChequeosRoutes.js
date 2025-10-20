const ReporteChequeo = require('../../models/Biomedica/ReporteChequeo')
const { Router, request } = require('express');
const app = Router();
const {checkToken} =  require('../../utilities/middleware');
const Rol = require("../../models/generales/Rol");
const Equipo = require('../../models/Biomedica/Equipo')
const TipoEquipo = require("../../models/generales/TipoEquipo");

app.post('/addreporte', async (req, res) => {
    try {
        const { estado, observaciones, equipoId } = req.body;
        const usuarioId = req.user?.id;

        if (!estado || !equipoId) {
            return res.status(400).json({ error: "Los campos de estado y equipo son obligatorios"})
        }

        if (!usuarioId) {
            return res.status(400).json({ error: "No se pudo obtener el usuario"})
        }

        const equipoExiste = await Equipo.findByPk(equipoId);
        if (!equipoExiste) {
            return res.status(404).json({ error: `No existe un equipo con id ${equipoId}` });
        }

        const nuevoReporte = await ReporteChequeo.create({
            estado, observaciones, usuarioId, equipoId
        })

        res.status(201).json(nuevoReporte);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/reportes', checkToken, async (req, res) => {
    try {
        const reportes = await ReporteChequeo.findAll();
        res.status(200).json(reportes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/getReporteByEquipoId/:equipoId', checkToken, async (req, res) => {
    try {
        const reportes = await ReporteChequeo.findAll({where:{equipoId: req.params.equipoId}, order: [['fechaHora', 'DESC']]})
        if (!reportes) {
            return res.status(404).json({ error: 'No se encontraron reportes.' });
        }
        res.json(reportes);
    } catch(error) {
        res.status(500).json({ error: 'Error obteniendo reportes del equipo.', detalle: error.message });
    }
});

module.exports = app;