export type ThemeContextt = {
    theme: string;
    setTheme: (newTheme: string) => void;
}

export type Props = {
    label: string,
    onClick: () => void;
}