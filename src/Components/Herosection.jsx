import { MoveRight } from "lucide-react";
import { MoveDown } from "lucide-react";
import User1 from "../assets/User1.png";
const Herosection = () => {
  return (
    <>
      <section className="flex flex-col-reverse lg:flex-row items-center justify-between mt-0 px-6 lg:px-24 py-16">
        <div className="lg:w-2/3 text-center lg:text-left">
          <h1 className="text-5xl lg:text-6xl font-bold text-black leading-tight mb-4">
            Your Skin, Perfectly <br /> Understood by AI.
          </h1>
          <p className="mt-8 text-lg text-gray-600">
            Experience advanced skin analysis that reveals what your skin truly
            need <br />
            and helping you choose the right care with confidence and clarity
          </p>

          <button className="mt-10 bg-[#b1a379] py-2 px-3 text-white text-sm flex items-center gap-2">
            Analyze now
            {<MoveRight size={20} />}
          </button>
        </div>
        <div className="flex lg:w-1/2  mb-0 justify-center lg:justify-end">
          <img
            src={User1}
            alt="skin Ai"
            className=" w-full max-w-sm lg:w-50%"
          />
        </div>
      </section>
      <div className="flex mx-24 py-16  gap-2 mt-16">
        {" "}
        <p className="text-sm text-[#685b34]">Scroll Down</p>{" "}
        <MoveDown size={20} color="#b1a379" />{" "}
      </div>
    </>
  );
};

export default Herosection;
