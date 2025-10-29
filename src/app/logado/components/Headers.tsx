import { LoggedUserContext } from "../contexts/LoggedUser";
import { useContext } from "react";

export const Headers = () => {
    const loggedUserCtx = useContext(LoggedUserContext);
    
    const handleLogout = () => {
        loggedUserCtx?.setName("");
    };

    return(
        <div>
            <h1 className="text-3xl">Teste da página</h1>
            {loggedUserCtx?.name &&
                <>
                    <p>Usuário Logado: {loggedUserCtx?.name}</p>
                    <button
                        className="border p-2 rounded-md cursor-pointer" 
                        onClick={handleLogout}>
                        Sair
                    </button>
                </>
            }
            {!loggedUserCtx === null || loggedUserCtx?.name === "" &&
                <p>Usuário DESLOGADO</p>
            }
        </div>
    );
};