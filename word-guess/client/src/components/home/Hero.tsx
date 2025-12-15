import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className=" lg:max-w-[80%] py-5 mx-auto h-[60vh] lg:h-screen flex items-center">
      <div className="flex justify-center flex-col items-center  gap-7">
        <h1 className="  font-semibold text-gray-800 text-center text-3xl sm:text-3xl lg:text-4xl md:w-[70%] xl:w-[50%] ">
          Welcome To Word Games: Play Unlimited
          <strong className="text-primary ml-3">Word Games</strong>
        </h1>
        <p className=" text-center  text-lg text-gray-700 md:w-[70%] lg:w-[55%]">
          Play the fun and addictive word puzzle game that challenges your
          vocabulary and keeps you entertained for hours! Rearrange letters,
          uncover hidden words, and progress through exciting levels designed .
          Ready to test your word skills? Dive in and let the guessing begin!
        </p>
        <div className="overflow-visible">
          <Link
            to="/word-guess"
            className="bg-primary overflow-visible shadow-btn shadow-[0px_10px_0px_-1px_#b36200]   py-2 font-semibold rounded-full px-3 sm:px-10 text-xl sm:text-2xl "
          >
            PLay Word Guess Game
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
