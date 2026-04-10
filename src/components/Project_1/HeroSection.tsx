import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import video from "@/assets/building_1.mp4";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen w-full overflow-hidden">
      <Link
        to="/"
        className="absolute top-16 md:top-20 left-6 md:left-12 lg:left-20 z-30 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      <div className="absolute inset-x-0 bottom-0 top-24 md:top-28 px-4 md:px-8 lg:px-20">
        <div className="relative w-full h-full rounded-3xl overflow-hidden">
          <video
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src={video} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/50" />
        </div>
      </div>

      <div className="absolute left-10 z-10 flex h-full w-full flex-col justify-center pl-6 pr-6 md:pl-12 lg:pl-20">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[28px] md:text-[40px] lg:text-[48px] font-bold text-white max-w-[500px] leading-[1.15]"
        >
          City living with a touch of nature
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 md:mt-8"
        >
          <p className="text-sm md:text-base lg:text-lg text-white/90 max-w-[560px] leading-relaxed">
            Discover modern apartments designed for comfort, style, and a
            better everyday lifestyle at Dayim Signature.
          </p>
          <div className="mt-6 flex items-center gap-6 md:gap-10">
            <div>
              <h2 className="text-white text-3xl md:text-5xl font-bold">2</h2>
              <p className="text-white/80 text-xs md:text-sm">
                Shopes Floors
              </p>
            </div>
            <div>
              <h2 className="text-white text-3xl md:text-5xl font-bold">1</h2>
              <p className="text-white/80 text-xs md:text-sm">
                Office Floor
              </p>
            </div>
            <div>
              <h2 className="text-white text-3xl md:text-5xl font-bold">5</h2>
              <p className="text-white/80 text-xs md:text-sm">
                Residential Floors
              </p>
            </div>
          </div>
        </motion.div>
      </div>
      
    </section>
  );
};

export default HeroSection;
