import Navbar from "../Components/Navbar";
import Landing from "./Landing";

const Home = () => {
  return (
    <div className="relative text-white bg-black">
      <Navbar />

      <Landing />

      <div className="h-screen w-full bg-[#0d0905] px-[8%] ">
        <div className="w-full h-[40%] flex flex-col justify-start items-center pt-[15vh]">

          <div className="uppercase text-xl tracking-wide text-[#d18c07]">
            <p>Our  Craft</p>
          </div>

          <div className="text-6xl py-4">
            <h1>Signature Services</h1>
          </div>

          <div className="text-lg text-gray-400">
            <p>
              From sacred vows to timeless restorations - every frame is treated
              as art
            </p>
          </div>
          {/* Gold line */}
          <div className="w-[20vw] sm:w-[20vw] h-px bg-linear-to-r from-transparent via-[#d18c07] to-transparent mt-4 sm:mt-6"></div>
        </div>
        <div className="flex gap-[4vw] overflow-x-auto">
            <div className="h-[50vh] w-[30vw] bg-red-400 rounded-4xl cursor-pointer"></div>
            <div className="h-[50vh] w-[30vw] bg-red-400 rounded-4xl cursor-pointer"></div>
            <div className="h-[50vh] w-[30vw] bg-red-400 rounded-4xl cursor-pointer"></div>
        </div>

        <div className="flex justify-center pt-17">
          {/* Gold line */}
          <div className="w-[40vw] sm:w-[40vw] h-px bg-linear-to-r from-transparent via-[#d18c07] to-transparent mt-4 sm:mt-6"></div>
        </div>
      </div>


      <div className="h-screen w-full bg-black px-[8%] ">
        
      </div>
    </div>
  );
};

export default Home;
