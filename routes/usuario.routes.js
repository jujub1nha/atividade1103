const express = require("express");
const tarefasControllers = require("../controllers/tarefas.controller");
const router = express.Router();

router.get("/", tarefasControllers.mostrarTarefas);

module.exports = router;