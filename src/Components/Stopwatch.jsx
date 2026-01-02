import { useRef, useState, useEffect } from "react";

export default function Stopwatch() {
  const [isRunning, setIsRunning] = useState(true);
  const [timeElapse, setTimeElapse] = useState(0);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(0);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeElapse(Date.now() - startTimeRef.current);
      }, 10);
    }

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  function start() {
    setIsRunning(true);
    startTimeRef.current = Date.now() - timeElapse;
    console.log(startTimeRef.current);
  }

  function reset() {
    setTimeElapse(0);
    setIsRunning(false);
  }

  function stop() {
    setIsRunning(false);
  }

  function formatTime() {
    let hours = Math.floor(timeElapse / (1000 * 60 * 60));
    let minutes = Math.floor((timeElapse / (1000 * 60)) % 60);
    let seconds = Math.floor((timeElapse / 1000) % 60);
    let milisec = Math.floor((timeElapse % 100) / 10);

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    milisec = String(milisec).padStart(2, "0");

    return `${hours}:${minutes}:${seconds}:${milisec}`;
  }

  return (
    <>
      <div className=" flex items-center justify-center h-screen text-center font-bold">
        <div className="font-mono rounded-[45px] border-5 ">
          <div className="text-7xl p-10 text-gray-700">{formatTime()}</div>
          <div className="flex gap-4 items-center justify-center p-5">
            <button
              onClick={stop}
              className="text-[20px] bg-red-500 active:bg-red-400 text-white px-5 py-2 rounded-br-lg rounded-tl-md cursor-pointer "
            >
              Stop
            </button>
            <button
              onClick={reset}
              className="text-[20px] bg-blue-700 active:bg-blue-600 text-white px-5 py-2 rounded-br-lg rounded-tl-md cursor-pointer "
            >
              Reset
            </button>
            <button
              onClick={start}
              className="text-[20px] bg-green-700 active:bg-green-500 text-white px-5 py-2 rounded-bl-lg rounded-tr-md cursor-pointer "
            >
              Start
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
