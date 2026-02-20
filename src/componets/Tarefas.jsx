import { ChevronRightIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
function Tarefas(props) {
  const navigate = useNavigate();

  function onSeeDetails(id) {
    const query = new URLSearchParams();
    query.set("titulo", id.titulo);
    query.set("descricao", id.descricao);
    navigate(`/task?${query.toString()}`);
  }
  return (
    <ul className="space-y-4 bg-slate-200 p-6 rounded-md shadow">
      {props.tarefas.map((tarefa) => (
        <li key={tarefa.id} className="flex gap-2">
          <button
            onClick={() => props.onTaskClick(tarefa.id)}
            className={`text-left w-full text-white p-2 rounded-md ${
              tarefa.concluida ? "bg-green-600" : "bg-slate-600"
            }`}
          >
            {tarefa.titulo}
          </button>
          <button
            onClick={() => onSeeDetails(tarefa)}
            className="bg-slate-600 text-white p-2 rounded-md"
          >
            <ChevronRightIcon />
          </button>

          <button
            onClick={() => props.onTaskDelete(tarefa.id)}
            className="bg-slate-600 text-white p-2 rounded-md"
          >
            <TrashIcon />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Tarefas;
