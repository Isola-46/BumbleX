import { motion } from "motion/react";
import { Plus, Play, Send, MessageCircle, Phone, Hexagon } from "lucide-react";

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="relative min-h-screen text-white font-sans overflow-x-hidden flex flex-col selection:bg-[#FFC800] selection:text-black">
      <div className="hero-background pointer-events-none"></div>
      
      {/* Navbar */}
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full flex items-center justify-between px-6 py-6 md:px-12 md:py-8 max-w-[1600px] mx-auto"
      >
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="relative w-[34px] h-[34px] flex items-center justify-center">
             <Hexagon className="absolute inset-0 w-full h-full text-[#FFC800] fill-[#FFC800] group-hover:rotate-12 transition-transform duration-300" />
             {/* Custom subtle lines to simulate the bee logo */}
             <div className="relative z-10 flex flex-col gap-[3px]">
                <div className="w-4 h-[2px] bg-black rounded-full" />
                <div className="w-[22px] h-[3px] bg-black rounded-full" />
                <div className="w-4 h-[2px] bg-black rounded-full" />
             </div>
          </div>
          <span className="text-[22px] font-bold tracking-tight mt-0.5">BumbleX</span>
        </div>

        <div className="hidden md:flex items-center gap-10 text-[15px] font-medium text-zinc-300">
          <a href="#" className="text-white hover:text-[#FFC800] transition-colors">Overview</a>
          <a href="#" className="hover:text-white transition-colors">Features</a>
          <a href="#" className="hover:text-white transition-colors">Specifications</a>
          <a href="#" className="hover:text-white transition-colors">Accessories</a>
        </div>

        <div className="hidden md:block text-[15px] font-semibold tracking-wide">
          +1 (555) 987-6543
        </div>
      </motion.nav>

      {/* Main Content */}
      <motion.main 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex-1 w-full max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col justify-center pb-12 md:pb-20"
      >
        <motion.img 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          src="https://res.cloudinary.com/diyyslvmm/image/upload/v1785774501/8dee646c-e45d-4d86-a65e-2ba8fe825eb1_fko85h.png" 
          alt="BumbleX Drone" 
          className="absolute top-[49%] left-[62%] -translate-x-1/2 -translate-y-1/2 w-[1400px] max-w-none z-20 pointer-events-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]" 
        />

        {/* Huge Title */}
        <motion.div variants={itemVariants} className="relative z-10 w-[55%] flex justify-start py-8 md:py-12">
          <h1 className="text-[clamp(3rem,10vw,11rem)] font-bold leading-none tracking-tighter cursor-default select-none">
            <span className="text-white">Bumble</span><span className="text-[#FFC800]">X</span>
          </h1>
        </motion.div>

        {/* Lower Section */}
        <div className="relative z-40 flex flex-col lg:flex-row justify-between items-end gap-12 lg:gap-8 mt-2 md:mt-4 w-full">
          
          {/* Left Column */}
          <motion.div variants={itemVariants} className="relative z-30 max-w-xl w-full">
            <h2 className="text-4xl md:text-[52px] lg:text-[56px] font-bold leading-[1.1] tracking-tight">
              <span className="text-[#FFC800]">High-performance</span><br/>
              <span className="text-white">drones delivered</span><br/>
              <span className="text-white">in up to <span className="text-[#FFC800]">3 days</span></span>
            </h2>
            
            <p className="text-zinc-300 mt-6 text-base md:text-lg max-w-[360px] leading-relaxed">
              Order now and get 10% off your first purchase. Limited time offer.
            </p>

            <div className="mt-8 md:mt-10 flex flex-col gap-3 max-w-[360px]">
              <div className="flex gap-2 h-[56px]">
                <button className="flex-1 bg-[#FFC800] hover:bg-[#e6b400] text-black font-semibold text-base rounded-[14px] transition-colors shadow-[0_0_20px_rgba(255,200,0,0.15)]">
                  Order Now
                </button>
                <button className="w-[56px] bg-[#FFC800] hover:bg-[#e6b400] text-black rounded-[14px] flex items-center justify-center transition-colors">
                  <Plus size={24} />
                </button>
              </div>
              <div className="flex gap-2 h-[56px]">
                <button className="flex-1 bg-[#141414] hover:bg-[#1f1f1f] text-white font-medium text-base rounded-[14px] transition-colors border border-zinc-800/50">
                  Explore Features
                </button>
                <button className="w-[56px] bg-[#141414] hover:bg-[#1f1f1f] text-white rounded-[14px] flex items-center justify-center transition-colors border border-zinc-800/50">
                  <Plus size={24} className="text-zinc-400" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div variants={itemVariants} className="flex flex-col items-start lg:items-end gap-5 w-full lg:w-auto mt-10 lg:mt-0">
            {/* Card */}
            <div className="relative z-30 p-6 rounded-[28px] bg-[#111111] w-full max-w-[360px] border border-zinc-800/60 shadow-2xl overflow-hidden">
              {/* Subtle top border highlight simulating the image's border style */}
              <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#FFC800]/30 to-transparent"></div>
              
              <h3 className="text-[#FFC800] font-semibold text-[15px] mb-2 relative z-10">
                Built for adventure.
              </h3>
              <p className="text-zinc-300 text-[15px] mb-6 leading-relaxed relative z-10 pr-2">
                Watch BumbleX in action across any landscape.
              </p>
              
              <div className="relative aspect-[16/10] bg-zinc-800 rounded-[20px] overflow-hidden group cursor-pointer border border-zinc-700/30">
                <img 
                  src="https://images.unsplash.com/photo-1579829366248-204fe8413f31?q=80&w=800&auto=format&fit=crop" 
                  alt="Drone over landscape" 
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-transparent transition-colors duration-500">
                  <div className="w-14 h-14 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-[#FFC800] transition-colors duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.3)] group-hover:scale-110">
                    <Play size={22} className="fill-black text-black ml-1" />
                  </div>
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="flex gap-3">
              <button className="w-[56px] h-[56px] bg-[#FFC800] hover:bg-[#e6b400] text-black rounded-[16px] flex items-center justify-center transition-transform hover:-translate-y-1 shadow-lg shadow-[#FFC800]/10">
                <Send size={24} className="-ml-1" fill="currentColor" />
              </button>
              <button className="w-[56px] h-[56px] bg-[#FFC800] hover:bg-[#e6b400] text-black rounded-[16px] flex items-center justify-center transition-transform hover:-translate-y-1 shadow-lg shadow-[#FFC800]/10">
                <MessageCircle size={24} fill="currentColor" />
              </button>
              <button className="w-[56px] h-[56px] bg-[#FFC800] hover:bg-[#e6b400] text-black rounded-[16px] flex items-center justify-center transition-transform hover:-translate-y-1 shadow-lg shadow-[#FFC800]/10">
                <Phone size={24} fill="currentColor" />
              </button>
            </div>
          </motion.div>
          
        </div>
      </motion.main>
    </div>
  );
}
