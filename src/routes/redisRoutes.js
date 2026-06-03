const express = require("express");
const router = express.Router();
const redisController = require("../controllers/redisController");

router.post("/posts/seed", redisController.seed);

router.post("/posts", redisController.create);

router.get("/posts", redisController.list);

router.get("/posts/:id", redisController.getOne);

router.put("/posts/:id", redisController.update);

router.delete("/posts/:id", redisController.delete);

module.exports = router;
