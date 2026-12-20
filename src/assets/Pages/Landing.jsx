import heroImage from "../Photos/hero-wedding.jpg";

const Landing = () => {
    return (
        <div className="relative h-screen w-full overflow-hidden z-9999">
            {/* Background Image */}
            <img
                src={heroImage}
                alt="backgroundImage"
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/65 to-black/10" />

            {/* Content */}
            <div className="relative z-10 h-full w-full flex flex-col justify-center items-center px-4 pt-[12vh]">
                {/* Address */}
                <div className="uppercase flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-gray-400">
                    <span className="whitespace-nowrap">Bhagalpur</span>
                    <span className="whitespace-nowrap">Bihar</span>
                    <span className="whitespace-nowrap">India</span>
                </div>

                {/* Name */}
                <div className="mt-4 sm:mt-[1%] text-7xl sm:text-9xl md:text-9xl">
                    <h1 className="flex flex-col md:flex-row gap-0 md:gap-3 text-center leading-[0.9]">
                        <span>Studio</span>
                        <span className="bg-linear-to-r from-[#f5d98b] via-[#d18c07] to-[#6b4200] bg-clip-text text-transparent">
                            Keshri
                        </span>
                    </h1>
                </div>

                {/* Gold line Small */}
                <div className="w-32 sm:w-40 md:w-50 h-px bg-linear-to-r from-transparent via-[#d18c07] to-transparent mx-auto my-5 sm:my-6"></div>

                {/* Slogan */}
                <div className="text-gray-400 text-sm sm:text-base text-center px-4">
                    <p>Capturing Moments, Creating Memories</p>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row pt-[6vh] sm:pt-[8vh] gap-4 sm:gap-6 text-sm sm:text-lg">
                    <button className="px-7 py-2.5 sm:px-8 sm:py-3 rounded-full bg-black/20 backdrop-blur-sm text-[#d18c07] border border-[#d18c07]/70 transition-all duration-300 hover:bg-[#d18c07] hover:text-black hover:-translate-y-1 active:scale-95 cursor-pointer">
                        Book Now
                    </button>

                    <button className="px-7 py-2.5 sm:px-8 sm:py-3 rounded-full bg-black/20 backdrop-blur-sm text-[#d18c07] border border-[#d18c07]/70 transition-all duration-300 hover:bg-[#d18c07] hover:text-black hover:-translate-y-1 active:scale-95 cursor-pointer">
                        Our Work
                    </button>
                </div>

                {/* Bottom Section */}
                <div className="absolute bottom-0 w-full flex flex-col items-center">
                    {/* Scroll */}
                    <div className="scroll-animation flex flex-col items-center gap-2 sm:gap-3 text-[#d18c07]">
                        <span className="text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase">
                            Scroll
                        </span>

                        <div className="h-8 sm:h-10 w-0.5 bg-linear-to-b from-[#f5d98b] via-[#d18c07] to-transparent [clip-path:polygon(0_0,100%_0,100%_85%,50%_100%,0_85%)]"></div>
                    </div>

                    {/* Gold line */}
                    <div className="w-[70vw] sm:w-[50vw] h-px bg-linear-to-r from-transparent via-[#d18c07] to-transparent mt-4 sm:mt-6"></div>
                </div>
            </div>
        </div>
    )
}

export default Landing