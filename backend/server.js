const express = require('express');
const cors = require('cors');
const fabricantesRoutes = require('./routes/fabricantes');
const articulosRoutes = require('./routes/articulos');
require('dotenv').config();

const conexion = require('./database');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/fabricantes', fabricantesRoutes);
app.use('/api/articulos', articulosRoutes);

app.get('/', (req, res) => {
    res.send('Servidor de TecnoPhone funcionando correctamente');
});

app.get('/probar-conexion', async (req, res) => {
    try {
        const [resultado] = await conexion.query('SELECT 1');

        res.json({
            mensaje: 'Conexión con la base de datos exitosa',
            resultado
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: 'Error al conectar con la base de datos'
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor TecnoPhone funcionando en http://localhost:${PORT}`);
});