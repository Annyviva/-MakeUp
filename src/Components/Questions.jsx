import { questions } from "../Constants";
import { MoveRight } from "lucide-react";

const Questions = () => {
  return (
    <div className="bg-white py-24 justify-center items-center">
      <div className="text-4xl md:text-5xl font-serif font-bold text-center leading-tight mb-16">
        <h1>FAQs</h1>
      </div>
      <div className="container mx-auto px-4">
        <div className=" grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          {questions.map((item, index) => (
            <div
              key={index}
              className="bg-[#f8f7f3] py-10 border-white font-serif text-lg mb-6  px-4 "
            >
              <span className="text-3xl text-[#b1a379] mb-4">{item.icon}</span>
              <p className="mt-2 font-bold text-xl">{item.title}</p>
              <p className="mt-2 text-gray-700 text-lg">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-center items-center mt-12">
        <button className="inline-flex border-2 jus border-[#685b34] py-4 px-6 text-[#8b805e] tracking-wider font-serif font-semibold">
          Learn More {<MoveRight />}
        </button>
      </div>
    </div>
  );
};

export default Questions;
