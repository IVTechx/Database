const { Sequelize } = require("sequelize");
const sequelize = new Sequelize(
  process.env.POSTGRES_DB,
  process.env.POSTGRES_USER,
  process.env.POSTGRES_PASSWORD,
  {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    dialect: "postgres",
    logging: false,
  },
);

const initPostgres = async () => {
  try {
    await sequelize.authenticate();
    console.log("PostgreSQL connected");
    // Import all models and sync
    require("../models/postgres/Product")(sequelize);
    await sequelize.sync({ alter: true });
    console.log("PostgreSQL models synced");
  } catch (err) {
    console.error("PostgreSQL init error:", err);
    throw err;
  }
};

module.exports = { sequelize, initPostgres };
