// useSound.ts
import { useRef } from "react";

export function useSound(
  src: string,
  volume: number // default full volume
): () => Promise<void> {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  if (!audioRef.current) {
    audioRef.current = new Audio(src);
    audioRef.current.volume = volume; // ⬅️ set the volume here
  }

  const play = async () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = 0;
    await audioRef.current.play();
  };

  return play;
}
