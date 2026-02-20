import Tarefas from "./componets/Tarefas";
import { useState, useEffect } from "react";
import AddTarefas from "./componets/AddTarefas";

function App() {
  const [tarefas, setTarefas] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [
      {
        id: 1,
        titulo: "Comprar pão",
        descricao: "Comprar pão na padaria",
        concluida: false,
      },
      {
        id: 2,
        titulo: "Estudar React",
        descricao: "Estudar React",
        concluida: false,
      },
      {
        id: 3,
        titulo: "Estudar C#",
        descricao: "Estudar C#",
        concluida: false,
      },
    ],
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tarefas));
  }, [tarefas]);


  function onTaskClick(id) {
    const novaTarefa = tarefas.map((tarefa) => {
      if (tarefa.id === id) {
        return { ...tarefa, concluida: !tarefa.concluida };
      }
      return tarefa;
    });
    setTarefas(novaTarefa);
  }

  function onTaskDelete(id) {
    const novaTarefa = tarefas.filter((tarefa) => tarefa.id !== id);
    setTarefas(novaTarefa);
  }

  function onTaskAdd(titulo, descricao) {
    const novaTarefa = {
      id: tarefas.length + 1,
      titulo: titulo,
      descricao: descricao,
      concluida: false,
    };
    setTarefas([...tarefas, novaTarefa]);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <h1 className="text-3xl text-slate-100 font-bold text-center">
          Gerenciador de tarefas
        </h1>
        <AddTarefas onTaskAdd={onTaskAdd} />
        <Tarefas
          tarefas={tarefas}
          onTaskClick={onTaskClick}
          onTaskDelete={onTaskDelete}
        />
      </div>
    </div>
  );
}

export default App;
