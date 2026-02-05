const Testimony = () => {
  return (
    <div className="bg-white py-24 justify-center items-center">
      <div className="text-4xl md:text-5xl font-serif font-bold text-center leading-tight mb-16">
        <h1>Testimonials</h1>
      </div>
      <div className="bg-[#f8f7f3] max-w-6xl mx-auto px-8 py-10">
        <div className="flex flex-col  items-center text-center font-serif ">
          <span className="block text-[100px] text-[#e6e2d8] -mb-4  ">“</span>
          <p className="max-w-3xl text-xl md:text-2xl leading-relaxed text-black">
            I've struggled with my sensitive skin and never knew <br />
            which product to trust. Skinetics provided the best skin analysis in{" "}
            <br />
            just a minutes! The personalized ingredient sugggestions have <br />{" "}
            made my skin feel more balanced than ever!
          </p>

          <div className="mb-10">
            <p className="font-semibold text-sm mt-6">Jessica Angeline</p>
            <p className="text-xs text-neutral-500 -mb-2">Dubai, UAE</p>
          </div>
        </div>
      </div>
      <div className="flex justify-center gap-3 mt-11">
        <div className="w-4 h-3 flex items-center justify-center rounded-full hover:bg-[#b1a379] transition">
          <span className="w-2 h-2 bg-[#e6e2d8] rounded-full"></span>
        </div>

        <div className="w-4 h-3 flex items-center justify-center rounded-full hover:bg-[#b1a379] transition">
          <span className="w-2 h-2 bg-[#e6e2d8] rounded-full"></span>
        </div>

        <div className="w-4 h-3 flex items-center justify-center rounded-full hover:bg-[#b1a379] transition">
          <span className="w-2 h-2 bg-[#e6e2d8] rounded-full"></span>
        </div>
      </div>
    </div>
  );
};

export default Testimony;
