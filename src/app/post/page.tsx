"use client";

import { Headerss } from "../post/components/Header";
import { Footer } from "../post/components/Footer";
import { PostList } from "../post/components/PostList";
import { PostProvider } from "../post/context/PostContext";

const Page = () => {
    return(
        <PostProvider>
            <div className="container mx-auto">
                <Headerss/>
                <PostList/>
                <Footer/>
            </div>
        </PostProvider>
    );
};

export default Page;