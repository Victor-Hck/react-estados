import { useEffect, useRef } from "react";

interface Props {
    src: string;
    isPlaying: boolean;
}
// Exemplo de uso do useEffects ! só se utiliza ele quando precisa interagir com algo externo !
export const VideoPlayer = ({isPlaying, src}: Props) => {
    const videoTag = useRef<HTMLVideoElement>(null);
    useEffect(() => {
        if(isPlaying) {
            videoTag.current?.play();
        } else {
            videoTag.current?.pause();
        }
    });
    return(
        <video ref={videoTag} src={src} loop playsInline></video>
    );
};