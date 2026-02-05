import User2 from "../assets/User2.png";
import { MoveRight } from "lucide-react";
import { discover } from "../Constants";

const Discover = () => {
  return (
    <section className="bg-white py-24 justify-center items-center">
      <h1 className="text-4xl md:text-5xl font-serif font-bold text-center leading-tight mb-16">
        Discover the Benefits <br />
        of Our Skin Evaluation
      </h1>
      <div className="bg-[#f8f7f3] max-w-6xl mx-auto px-8 py-20">
        <div className="flex md:flex-nowrap flex-wrap justify-between  gap-8">
          {discover.map((item, index) => (
            <div
              key={index}
              className="bg-white p-10 border border-[#ebe8df] flex flex-col items-center
              w-full md:w-[calc(100%/3)]"
            >
              {/* Number circle */}
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#f8f7f3] text-[#685b34] font-serif text-lg mb-6">
                {item.index}
              </span>
              <h3 className="font-serif text-lg font-semibold mb-4">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-neutral-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
        <div className="flex justify-center items-center mt-10">
          {" "}
          <img
            src={User2}
            alt="Image2"
            className="w-1/2 max-w-sm lg:w-70%"
          />{" "}
        </div>
      </div>
      <div className="flex justify-center items-center mt-12">
        <button className="inline-flex border-2 border-[#685b34] py-4 px-6 text-[#8b805e] tracking-wider font-serif font-semibold">
          Analyze Now {<MoveRight />}
        </button>
      </div>
    </section>
  );
};

export default Discover;
