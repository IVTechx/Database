const postgresService = require('../services/postgresService');

exports.create = async (req, res, next) => {
  try {
    const { name, category, price, stock } = req.body;
    if (!name || !category || price === undefined || stock === undefined) {
      return res.status(400).json({ error: 'name, category, price, stock required' });
    }
    const product = await postgresService.createProduct({ name, category, price, stock });
    res.status(201).json(product);
  } catch (err) { next(err); }
};

exports.seed = async (req, res, next) => {
  try {
    const products = await postgresService.createSampleProducts();
    res.status(201).json({ message: 'Sample PostgreSQL products created', data: products });
  } catch (err) { next(err); }
};

exports.list = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const result = await postgresService.getProducts(page, limit);
    res.json(result);
  } catch (err) { next(err); }
};

exports.getOne = async (req, res, next) => {
  try {
    const product = await postgresService.getProductById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const product = await postgresService.updateProduct(req.params.id, req.body);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) { next(err); }
};

exports.delete = async (req, res, next) => {
  try {
    const deleted = await postgresService.deleteProduct(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Product not found' });
    res.status(204).send();
  } catch (err) { next(err); }
};
