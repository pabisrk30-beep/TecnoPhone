
const express = require('express');
const router = express.Router();
const conexion = require('../database');

// CONSULTAR TODOS LOS ARTICULOS
router.get('/', async (req, res) => {
    try {
        const [resultado] = await conexion.query(
            'SELECT * FROM articulos'
        );

        res.json(resultado);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// REGISTRAR ARTICULO
router.post('/', async (req, res) => {
    try {
        const {
            nombre,
            modelo,
            precio,
            stock,
            fabricante_id
        } = req.body;

        const [resultado] = await conexion.query(
            `INSERT INTO articulos
            (nombre, modelo, precio, stock, fabricante_id)
            VALUES (?, ?, ?, ?, ?)`,
            [nombre, modelo, precio, stock, fabricante_id]
        );

        res.json({
            mensaje: 'Articulo registrado correctamente',
            id: resultado.insertId
        });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// MODIFICAR ARTICULO
router.put('/:id', async (req, res) => {
    try {
        const {
            nombre,
            modelo,
            precio,
            stock,
            fabricante_id
        } = req.body;

        const { id } = req.params;

        const [resultado] = await conexion.query(
            `UPDATE articulos
            SET nombre=?, modelo=?, precio=?, stock=?, fabricante_id=?
            WHERE id=?`,
            [nombre, modelo, precio, stock, fabricante_id, id]
        );

        res.json({
            mensaje: 'Articulo actualizado correctamente',
            afectados: resultado.affectedRows
        });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

// ELIMINAR ARTICULO
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [resultado] = await conexion.query(
            'DELETE FROM articulos WHERE id=?',
            [id]
        );

        res.json({
            mensaje: 'Articulo eliminado correctamente',
            afectados: resultado.affectedRows
        });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
});

module.exports = router;
