"use client";

import { Headers } from "../logado/components/Headers";
import { LoggedUserProvider } from "../logado/contexts/LoggedUser";

const Page = () => {
    return(
        <div className="container mx-auto">
            <LoggedUserProvider>
                <Headers/>
            </LoggedUserProvider>
        </div>
    );
};

export default Page;