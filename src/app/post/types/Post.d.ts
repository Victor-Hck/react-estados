export type PostContextType = {
    posts: Post[];
    dispatch: Dispatch<PostActions>;
}

export type Post = {
    id: number
    title: string;
    body: string;
}