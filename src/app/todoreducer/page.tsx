"use client";

import { listReducer } from "../todoreducer/reducers/listReducer";
import { useReducer, useState } from "react";
import { Teste } from "../todoreducer/components/Teste";

const Page = () => {
    const [list, dispatch] = useReducer(listReducer, []); 
    const [addField, setAddField] = useState("");

    const handleAddButton = () => {
        if(addField.trim() === "") return false;
        dispatch({
            type: "add",
            payload: {
                text: addField.trim()
            }
        });
        setAddField("");
    };

    const handleEdit = (id: number) => {
        const item = list.find(it => it.id === id);
        if(!item) return false;

        const newText = window.prompt("Editar Tarefa", item.text);
        if(!newText || newText.trim() === "") return false;
        
        dispatch({
            type: "editText",
            payload: {
                id,
                newText
            }
        });
    };

    const handleRemove = (id: number) => {
        if(!window.confirm("Tem certeza que deseja excluir?")) return false;
        dispatch({
            type: "remove",
            payload: {
                id
            }
        });
    };

    const handleDoneCheckBox = (id: number) => {
        dispatch({
            type: "toggleDone",
            payload: { id }
        });
    };

    return(
        <div className="container mx-auto">
            <h1 className="text-center text-4xl my-4">Lista de Tarefas</h1>
            <div className="max-w-2xl mx-auto flex border border-gray-400 p-4 my-4 bg-gray-900">
                <input type="text"
                    placeholder="Digite um item"
                    value={addField}
                    onChange={e => setAddField(e.target.value)}
                    className="flex-1 rounded-md bg-white border border-white p-3 text-black outline-none"/>
                <button
                    onClick={handleAddButton}
                    className="mx-2 border bg-blue-400 text-black rounded-md p-1 cursor-pointer">Adicionar</button>
            </div>
            <div className="max-w-2xl mx-auto">
                {list.length > 0 ?
                    <ul >
                        {list.map(item => (
                            <li className="flex items-center p-3 my-3 border-b border-gray-700 gap-3" 
                                key={item.id}>
                                <input type="checkbox" 
                                    className="w-5 h-5 mr-4" 
                                    checked={item.done} 
                                    onClick={() => handleDoneCheckBox(item.id)}/>
                                <p className="flex-1 text-lg">{item.text}</p>
                                <button onClick={() => handleEdit(item.id)} className="cursor-pointer hover:underline">[ EDITAR ]</button>
                                <button onClick={() => handleRemove(item.id)}  className="cursor-pointer hover:underline">[ DELETAR ]</button></li>
                        ))}
                    </ul>
                    : <Teste/>}
            </div>
        </div>
    );
};

export default Page;