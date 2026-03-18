const db = require("../db/dbconnect.js");

class Tarefa {
    static async readAllTarefas() {
        console.log("tarefas.model.js", "readAllTarefas()");
        const query = "select * from tarefas";
        return db.executarQuery(query);
    }
}

module.exports = Tarefa;