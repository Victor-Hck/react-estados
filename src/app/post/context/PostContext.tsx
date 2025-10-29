import { PostActions, postReducer } from "../reducers/postReducer";
import { Post, PostContextType } from "../types/Post";
import { stringify } from "querystring";
import { ReactNode, createContext, useContext, useEffect, useReducer } from "react";

const STORAGE_KEY = "postContextContent";



export const PostContext = createContext<PostContextType | null>(null);

export const PostProvider = ({ children }: { children: ReactNode }) => {
    const [posts, dispatch] = useReducer(
        postReducer,
        JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")
    );

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    }, [posts]);
    return(
        <div>
            <PostContext.Provider value={{ posts, dispatch }}>{children}</PostContext.Provider>
        </div>
    );
};

export const usePosts = () => useContext(PostContext);