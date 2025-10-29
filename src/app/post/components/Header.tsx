import { usePosts } from "../context/PostContext";
import { useState } from "react";

export const Headerss = () => {
    const postCtx = usePosts();

    const [titleInput, setTitleInput] = useState("");
    const [bodyInput, setBodyInput] = useState("");

    const handleAddButton = () => {
        if(titleInput && bodyInput) {
            postCtx?.dispatch({
                type: "add",
                payload: {
                    title: titleInput,
                    body: bodyInput
                }
            });
            setTitleInput("");
            setBodyInput("");
        }
    };

    return(
        <header>
            <h1 className="text-3xl">Título da página</h1>

            <div className="max-w-xl max- flex flex-col border border-dotted gap-3 border-gray-400 p-3 my-4">
                <input
                    value={titleInput}
                    onChange={e => setTitleInput(e.target.value)}
                    type="text" 
                    placeholder="Digite um título"
                    className="border border-gray-300 p-2 text-black text-xl bg-white"
                />
                <textarea
                    value={bodyInput}
                    onChange={e => setBodyInput(e.target.value)}
                    placeholder="Digite um corpo"
                    className="h-24 border border-gray-300 p-2 text-black text-xl bg-white">
                </textarea>
                <button
                    onClick={handleAddButton} 
                    className="bg-blue-500 p-3 text-white rounded-md">Adicionar</button>
            </div>
        </header>
    );
};