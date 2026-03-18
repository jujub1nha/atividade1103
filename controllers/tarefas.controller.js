const tarefasModel = require("../models/tarefas.model");

const criarTarefa = (req, res) => {
    res.end("criar tarefa vou implementar");
};

const mostrarTarefas = (req, res) => {

    tarefasModel.readAllTarefas().then((tarefas) => {
        res.render("index", {title: "principal", dados: tarefas});
    });
};

const alterarTarefa = (req, res) => {
    res.end("alterar tarefa vou implementar");
}

const deletarTarefa = (req, res) => {
    res.end("deletar tarefa vou implementar");
}

//Permite usar as funções fora deste modulo
module.exports = {
  mostrarTarefas,
  criarTarefa,
  alterarTarefa,
  deletarTarefa,
};