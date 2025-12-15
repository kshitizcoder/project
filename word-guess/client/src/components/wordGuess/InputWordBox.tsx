type InputWordBoxProps = {
  enterWords: string[];
  length: number;
};
const InputWordBox = ({ enterWords, length }: InputWordBoxProps) => {
  return (
    <div>
      <h1 className="text-2xl text-gray-800 text-center font-bold">
        Enter Your Word:
      </h1>
      <div className="flex justify-center gap-2 items-center mt-7 ">
        {Array.from({ length }).map((_, i) => (
          <div
            className="bg-white border-3 border-gray-200 w-13 h-13 md:w-20 md:h-20      px-1   rounded-full flex justify-center items-center"
            key={i}
          >
            <input
              readOnly
              value={enterWords[i] || ""}
              className={`md:text-4xl text-center rounded-full ${
                enterWords[i]
                  ? "bg-primary shadow-[0px_4px_0px_-1px_#b36200]"
                  : ""
              }  rounded text-gray-900  focus:outline-none uppercase font-bold  w-12 h-12 md:w-15 md:h-15`}
              // onChange={(e) => setValue(e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default InputWordBox;
