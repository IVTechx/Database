const express = require('express');
const router = express.Router();
const mongoController = require('../controllers/mongoController');

// CREATE sample records
router.post('/students/seed', mongoController.seed);

// CREATE
router.post('/students', mongoController.create);

// READ all (with pagination)
router.get('/students', mongoController.list);

// READ one
router.get('/students/:id', mongoController.getOne);

// UPDATE
router.put('/students/:id', mongoController.update);

// DELETE
router.delete('/students/:id', mongoController.delete);

module.exports = router;
