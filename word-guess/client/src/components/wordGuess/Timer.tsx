import { useEffect } from "react";
import { IoIosAlarm } from "react-icons/io";

export default function Timer({
  setTimeTaken,
  isCorrect,

  seconds,
  setSeconds,
}: {
  setTimeTaken: React.Dispatch<React.SetStateAction<string>>;

  isCorrect: boolean;
  seconds: number;
  setSeconds: React.Dispatch<React.SetStateAction<number>>;
}) {
  const formatTime = (total: number) => {
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    if (isCorrect) {
      clearInterval(interval);
      setTimeTaken(formatTime(seconds));
    }

    return () => clearInterval(interval);
  }, [seconds]);

  return (
    <div className="flex  gap-5">
      <div className="text-2xl flex">
        <IoIosAlarm className="text-3xl text-gray-800" />:
      </div>
      <span className="text-2xl text-gray-700"> {formatTime(seconds)}</span>
    </div>
  );
}
