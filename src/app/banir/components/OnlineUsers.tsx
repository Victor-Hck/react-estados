import { CountContext } from "../context/CaountContext";
import { useContext } from "react";

export const OnliUsers = () => {
    const countCtx = useContext(CountContext);

    const handleBanAll = () => {
        countCtx?.setOnlineCount(0);
    };

    return(
        <>
            <p>Online: {countCtx?.onlineCount}</p>
            <button 
                className="border border-white rounded-md p-1 cursor-pointer bg-blue-400 text-black hover:bg-violet-600 hover:text-white"
                onClick={handleBanAll}>Banir todo mundo</button>
        </>
    );
};