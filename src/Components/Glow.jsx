import User4 from "../assets/User4.png";
import { glow } from "../Constants";

const Glow = () => {
  return (
    <div>
      <section className="flex flex-col-reverse lg:flex-row items-center justify-between mt-0 px-6 lg:px-24 py-16">
        <div className="lg:w-2/4 text-center lg:text-left">
          <h1 className="text-5xl lg:text-6xl font-medium text-black leading-tight mb-4 tracking-wide font-serif">
            Every Glow Begins <br /> With Getting It.
          </h1>
          <div className="grid grid-col-3 gap-4 mb-8 ">
            {glow.map((item, index) => (
              <div
                key={index}
                className="bg-white p-10 border border-[#ebe8df] "
              >
                <div className="flex items-start gap-4 ">
                  <span className=" flex w-10 h-10 rounded-full bg-[#f8f7f3] text-[#685b34] font-serif text-lg justify-center items-center">
                    {item.index}
                  </span>
                  <div>
                    <p className="  mt-2 font-bold text-xl">{item.title}</p>
                    <p className="mt-2 text-gray-700 text-lg">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="bg-[#b1a379] text-white px-6 py-3 rounded hover:bg-yellow-800 transition">
            Scan Now →
          </button>
        </div>
        <div className="flex lg:w-1/2  mb-0 justify-center lg:justify-end">
          <img src={User4} alt="" className=" w-full max-w-sm lg:w-50%" />
        </div>
      </section>
    </div>
  );
};

export default Glow;
