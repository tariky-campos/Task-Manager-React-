import { useState } from "react"
function AddTarefas(props){
    const [titulo, setTitulo] = useState("")
    const [descricao, setDescricao] = useState("")
    
    return(
        <div className="flex gap-2 space-y-4 rounded-md shadow p-4  bg-slate-200 flex-col flex ">

            <input 
            className="p-2 rounded-md"
            type="text" placeholder="Adicione o titulo da tarefa" 
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            />

            <input 
            className="p-2 rounded-md"
            type="text" placeholder="Adicione a descricao da tarefa  " 
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            />

            <button  onClick={() => {if (!titulo.trim() || !descricao.trim()){
                return alert("Preencha todos os campos")
            } 
            props.onTaskAdd(titulo.trim(), descricao.trim())} }
            className="p-2 rounded-md bg-slate-600 text-white" type="submit">Adicionar</button>
        </div>
    )
}
export default AddTarefas