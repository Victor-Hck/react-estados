"use client";

import { Button } from "../darkwhite/components/Button";
import { Container } from "../darkwhite/components/Container";
import { ThemeProvider } from "../darkwhite/context/ThemeContext";
import { ThemeSwitch } from "../darkwhite/components/ThemeSwitch";

const Page = () => {
    return(
        <ThemeProvider>
            <Container>
                <header className="py-5">
                    <h1 className="text-3xl">Título da página</h1>
                </header>
                <section>
                    <p className="py-5">Conteúdo da página</p>
                    <Button
                        label="Clique em mim"
                        onClick={() => {}}
                    />
                </section>
                <ThemeSwitch/>
            </Container>
        </ThemeProvider>
    );
};

export default Page;