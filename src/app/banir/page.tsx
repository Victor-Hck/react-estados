"use client";

import { Header } from "../banir/components/Header";
import { CountProvider } from "../banir/context/CaountContext";

const Page = () => {
    return(
        <div className="container mx-auto">
            <CountProvider>
                <Header/>
            </CountProvider>
        </div>
    );
};

export default Page;