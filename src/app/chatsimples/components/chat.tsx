import { useUser } from "../context/UserContext";
import { ChatInput } from "../components/ChatInput";
import { ChatMessages } from "../components/ChatMessages";
import { NameInput } from "../components/NameInput";

export const Chat = () => {
    const userCtx = useUser();

    if(!userCtx) return null;
    if(!userCtx.user) return <NameInput/>;
    return(
        <div className="border border-white/30 rounded-md">
            <div className="h-96 p-3 overflow-y-auto [&::-webkit-scrollbar]:hidden">
                <ChatMessages/>
            </div>
            <div className="border-t border-t-white/30 p-3">
                <ChatInput name={userCtx.user}/>
            </div>
            <div className="border-t border-t-white/30 p-3">
                <ChatInput name={"bot"}/>
            </div>
        </div>
    );
};