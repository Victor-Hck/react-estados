export type Message = {
    id: number;
    text: string;
    user: string;
}

export type AddAction = {
    type: "add";
    payload: {
        user: string;
        text:string;
    }
}

export type ChatContextImp = {
    chat: Message[];
    addMessage: (user: string, text: string) => void;
}

export type UserContextt = {
    user: string;
    setUser: (newUser: string) => void;
}