const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const app = express();
const {checkToken} =  require('./../utilities/middleware');

const usuarioRoutes = require('./../routes/general/usuarioRoutes');
const rolRoutes = require('./../routes/general/rolRoutes');
const servicios = require('./../routes/general/servicioRoutes');
const equipo = require('./../routes/biomedica/equipoRoutes');
const sede = require('./../routes/general/sedeRoutes');
const sequelize = require('./../config/configDb');
const tipoEquipo = require('../routes/general/tipoEquipoRouter');
const reporteChequeo = require('./../routes/biomedica/reporteChequeosRoutes')


app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());

app.use(rolRoutes);
app.use(usuarioRoutes);
app.use(servicios, checkToken);
app.use(equipo, checkToken);
app.use(sede, checkToken);
app.use(servicios, checkToken);
app.use(tipoEquipo, checkToken);
app.use(reporteChequeo, checkToken)


sequelize.sync()
  .then(() => {
    app.listen(3005,'0.0.0.0', () => {
      console.log('Server is running on http://localhost:3005');
    });
  })
  .catch(err => console.log('Error:', err));