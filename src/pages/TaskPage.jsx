import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function TaskPage() {
  const [searchParams] = useSearchParams();
  const titulo = searchParams.get("titulo");
  const descricao = searchParams.get("descricao");
  const navigate = useNavigate();
  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <div className="flex justify-between">
          <h1 className="text-3xl text-slate-100 font-bold text-center">
            Detalhes da tarefa
          </h1>
          <button
            onClick={() => navigate("/")}
            className="bg-slate-600 text-white p-2 rounded-md"
          >
            Voltar
          </button>
        </div>
        <div className="bg-slate-200 p-4 rounded-md shadow">
          <h1>{titulo}</h1>
          <p>{descricao}</p>
        </div>
      </div>
    </div>
  );
}
export default TaskPage;
