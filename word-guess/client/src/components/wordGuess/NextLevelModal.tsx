import { useEffect, useState } from "react";
import { FaAward } from "react-icons/fa";
import { IoAlarmSharp } from "react-icons/io5";

const NextLevelModal = ({
  handleNextLevel,
  timeTaken,
}: {
  handleNextLevel: () => void;
  timeTaken: string;
}) => {
  const [currentLevel, setCurrentLevel] = useState<number>(0);
  useEffect(() => {
    let level = localStorage.getItem("currentLocalIndex");

    setCurrentLevel(Number(level));
  }, [currentLevel]);
  return (
    <div
      className="absolute px-4 z-100 bg-[rgba(0,0,0,.6)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-screen h-[140vh] flex-col flex justify-center items-center
    "
    >
      <div className="bg-pure w-full sm:w-[40%] h-80 rounded-2xl flex flex-col items-center  py-5">
        <div>
          <FaAward className="bg-secondary text-6xl text-gray-900 px-3 rounded-full" />
        </div>
        <div className="my-6">
          <h3 className="text-3xl font-semibold text-center text-gray-800">
            Well Done!
          </h3>
          <p className="text-center text-xl">
            You've completed Level {currentLevel + 1}
          </p>
          <div className="flex items-center justify-center mt-3">
            <IoAlarmSharp className="text-2xl text-gray-900 mr-2" />
            <h5 className="text-center text-xl font-medium ">
              Time: {timeTaken}
            </h5>
          </div>
        </div>
        <div className="flex gap-7">
          <button
            onClick={handleNextLevel}
            className="bg-primary px-5 md:px-7 py-2 text-gray-800 font-semibold md:text-xl rounded-full"
          >
            Next Level
          </button>
          {/* <button className="bg-orange-300 px-5 md:px-7 py-2 text-gray-800 font-semibold md:text-xl rounded-full">
            Main Menu
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default NextLevelModal;
