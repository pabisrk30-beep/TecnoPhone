const express = require('express');
const router = express.Router();
const conexion = require('../database');

// CONSULTAR TODOS LOS FABRICANTES
router.get('/', async (req, res) => {
    try {
        const [resultado] = await conexion.query(
            'SELECT * FROM fabricantes'
        );

        res.json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// REGISTRAR FABRICANTE
router.post('/', async (req, res) => {
    try {
        const { nombre, pais, descripcion } = req.body;

        const [resultado] = await conexion.query(
            'INSERT INTO fabricantes (nombre, pais, descripcion) VALUES (?, ?, ?)',
            [nombre, pais, descripcion]
        );

        res.json({
            mensaje: 'Fabricante registrado correctamente',
            id: resultado.insertId
        });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// MODIFICAR FABRICANTE
router.put('/:id', async (req, res) => {
    try {
        const { nombre, pais, descripcion } = req.body;
        const { id } = req.params;

        const [resultado] = await conexion.query(
            'UPDATE fabricantes SET nombre=?, pais=?, descripcion=? WHERE id=?',
            [nombre, pais, descripcion, id]
        );

        res.json({
            mensaje: 'Fabricante actualizado correctamente',
            afectados: resultado.affectedRows
        });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// ELIMINAR FABRICANTE
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [resultado] = await conexion.query(
            'DELETE FROM fabricantes WHERE id=?',
            [id]
        );

        res.json({
            mensaje: 'Fabricante eliminado correctamente',
            afectados: resultado.affectedRows
        });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

module.exports = router;