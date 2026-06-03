const express = require('express');
const controller = require('../controllers/postgresController');
const router = express.Router();

router.post('/products/seed', controller.seed);
router.post('/products', controller.create);
router.get('/products', controller.list);
router.get('/products/:id', controller.getOne);
router.put('/products/:id', controller.update);
router.delete('/products/:id', controller.delete);

module.exports = router;
