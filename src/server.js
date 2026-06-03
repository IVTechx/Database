const path = require('path');

require('dotenv').config({
  path: path.join(__dirname, '.env')
});
const express = require("express");
const postgresRoutes = require("./routes/postgresRoutes");
const mongoRoutes = require("./routes/mongoRoutes");
const redisRoutes = require("./routes/redisRoutes");

const { initPostgres } = require("./config/postgres");
const initMongo = require("./config/mongo");
const { initRedis } = require("./config/redis");

const notFoundMiddleware = require("./middlewares/notFoundMiddleware");
const errorMiddleware = require("./middlewares/errorMiddleware");

const app = express();
app.use(express.json());

app.use("/postgres", postgresRoutes);
app.use("/mongo", mongoRoutes);
app.use("/redis", redisRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await initPostgres(); // Sequelize
    await initMongo(); // Mongoose
    await initRedis(); // ioredis
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("Startup error:", err);
    process.exit(1);
  }
})();
