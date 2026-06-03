const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  if (sequelize.models.Product) return sequelize.models.Product;

  const Product = sequelize.define('Product', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    category: { type: DataTypes.STRING(80), allowNull: false },
    price: { type: DataTypes.DECIMAL(10,2), allowNull: false },
    stock: { type: DataTypes.INTEGER, allowNull: false },
  }, { timestamps: false });

  return Product;
};
