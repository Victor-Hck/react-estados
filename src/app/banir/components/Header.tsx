import { useContext } from "react";
import { OnliUsers } from "../components/OnlineUsers";
import { CountContext } from "../context/CaountContext";

export const Header = () => {
    const countCtx = useContext(CountContext);
    return(
        <div>
            <header>
                <h1 className="text-3xl">Título da página ( {countCtx?.onlineCount} )</h1>
                <OnliUsers />
            </header>
        </div>
    );
};