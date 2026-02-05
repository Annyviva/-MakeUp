import { QrCode } from "lucide-react";
const Download = () => {
  return (
    <>
      <div className="bg-[#100f0f] justify-center items-center flex flex-col w-full">
        <div className=" justify-center items-center ">
          <h1 className="text-white text-4xl font-bold font-serif text-center tracking-wide mt-7">
            {" "}
            Scan to Download
            <br /> Mobile Version
          </h1>
          <span className="border border-[#121111] h-40 w-40 rounded-md flex items-center justify-center mt-5 mx-auto">
            <QrCode size={102} className="text-white" />
          </span>
          <div className=" mt-20 justify-center items-center mx-auto text-center">
            <h1 className="text-[#685b34] font-extrabold font-serif text-[190px] sm:text-5xl tracking-wide leading-none text-[64]">
              SKENEE
            </h1>
          </div>
        </div>
      </div>
    </>
  );
};

export default Download;
