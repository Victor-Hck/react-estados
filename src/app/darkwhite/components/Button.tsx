import { Props } from "../types/Theme";

export const Button = ({ label, onClick }: Props) => {
    return(
        <button 
        /* className={`border px-4 py-3 rounded-md cursor-pointer ${themeCtx?.theme === 'dark' ? 'bg-white text-black' : 'bg-black text-white'}`}  */
            className="border px-4 py-3 rounded-md bg-black text-white dark:bg-white dark:text-black"
            onClick={onClick}>
            {label}
        </button>
    );
};