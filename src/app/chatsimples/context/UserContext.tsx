import { ReactNode, useState, useContext, createContext } from "react";
import { UserContextt } from "../types/tipos";

export const UserContext = createContext<UserContextt | null>(null);

export const UserProvider = ({ children }: { children: ReactNode}) => {
    const [user, setUser] = useState("");

    return(
        <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);