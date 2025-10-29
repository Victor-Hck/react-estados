import { createContext, ReactNode, useContext, useReducer } from "react";
import { ChatContextImp } from "../types/tipos";
import { chatReducer } from "../reducers/ChatReducer"; 

export const ChatContext = createContext<ChatContextImp | null>(null);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
    const [chat, dispatch] = useReducer(chatReducer, []);

    const addMessage = (user: string, text: string) => {
        dispatch({
            type: "add",
            payload: { user, text }
        });
    };
    return(
        <ChatContext.Provider value={{ chat, addMessage }}>{children}</ChatContext.Provider>
    );
};

export const useChat = () => useContext(ChatContext);