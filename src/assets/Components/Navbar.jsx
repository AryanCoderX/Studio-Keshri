const Navbar = () => {
    return (
        <div className="h-[8vh] w-full bg-black/30 backdrop-blur-md flex px-5 sm:px-[6%] lg:px-[8%] justify-between items-center uppercase fixed top-0 z-999">
            {/* Logo */}
            <div className="text-xl sm:text-2xl lg:text-3xl whitespace-nowrap">
                <span className="bg-linear-to-r from-[#f5d98b] to-[#8a5700] bg-clip-text text-transparent">
                    Studio
                </span>
                <span> Keshri</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-5 lg:gap-8 text-sm lg:text-xl text-gray-200">
                <p className="cursor-pointer hover:text-[#d18c07] transition-colors">
                    Home
                </p>
                <p className="cursor-pointer hover:text-[#d18c07] transition-colors">
                    Services
                </p>
                <p className="cursor-pointer hover:text-[#d18c07] transition-colors">
                    Studio
                </p>
                <p className="cursor-pointer hover:text-[#d18c07] transition-colors">
                    Contact
                </p>
            </div>

            {/* Book Now */}
            <div className="hidden sm:block text-sm lg:text-lg">
                <button className="border border-[#f5d98b] rounded-full py-1.5 px-4 lg:py-2 lg:px-7 text-[#f5d98b] cursor-pointer transition-all duration-300 hover:bg-[#d18c07] hover:text-black active:scale-95">
                    Book Now
                </button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-[#f5d98b] text-2xl cursor-pointer">
                ☰
            </button>
        </div>
    );
};

export default Navbar;
