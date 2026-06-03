const { sequelize } = require('../config/postgres');
const Product = require('../models/postgres/Product')(sequelize);

const sampleProducts = [
  { name: 'Wireless Keyboard', category: 'Electronics', price: 49.99, stock: 35 },
  { name: 'Ergonomic Office Chair', category: 'Furniture', price: 189.50, stock: 12 },
  { name: 'Stainless Steel Water Bottle', category: 'Accessories', price: 24.95, stock: 80 },
];

const createProduct = async (data) => {
  return await Product.create(data);
};

const createSampleProducts = async () => {
  return await Product.bulkCreate(sampleProducts, { validate: true });
};

const getProducts = async (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  const { rows, count } = await Product.findAndCountAll({
    offset,
    limit,
    order: [['id', 'ASC']],
  });
  return { data: rows, total: count, page, limit };
};

const getProductById = async (id) => {
  return await Product.findByPk(id);
};

const updateProduct = async (id, updates) => {
  const product = await Product.findByPk(id);
  if (!product) return null;
  await product.update(updates);
  return product;
};

const deleteProduct = async (id) => {
  const product = await Product.findByPk(id);
  if (!product) return false;
  await product.destroy();
  return true;
};

module.exports = {
  createSampleProducts,
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
