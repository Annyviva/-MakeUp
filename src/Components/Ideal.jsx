import { ideal } from "../Constants";
import User3 from "../assets/User3.png";

const Ideal = () => {
  return (
    <section className="flex flex-col-reverse lg:flex-row items-center justify-between mt-0 px-6 lg:px-24 py-16">
      <div className="lg:w-2/4 text-center lg:text-left">
        <h1 className="text-5xl lg:text-6xl font-medium text-black leading-tight mb-4 tracking-wide font-serif">
          Ideal for Every <br /> Skin Adventure
        </h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          {ideal.map((item, index) => (
            <div key={index} className="bg-white p-10 border border-[#ebe8df] ">
              <span className=" w-10 h-10 rounded-full bg-[#f8f7f3] text-[#685b34] font-serif text-lg mb-6 py-3 px-4">
                {item.index}
              </span>
              <p className="mt-2 text-gray-700 text-sm">{item.text}</p>
            </div>
          ))}
        </div>
        <button className="bg-[#b1a379] text-white px-6 py-3 rounded hover:bg-yellow-800 transition">
          Analyze Now →
        </button>
      </div>
      <div className="flex lg:w-1/2  mb-0 justify-center lg:justify-end">
        <img src={User3} alt="" className=" w-full max-w-sm lg:w-50%" />
      </div>
    </section>
  );
};

export default Ideal;
