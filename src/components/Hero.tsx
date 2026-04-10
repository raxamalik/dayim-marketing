import { ArrowUpRight, Star } from "lucide-react";
import mainVideo from "@/assets/main.mp4";
import expert1 from "@/assets/expert-1.jpg";
import expert2 from "@/assets/expert-2.jpg";
import expert3 from "@/assets/expert-3.jpg";
import expert4 from "@/assets/expert-4.jpg";


const Hero = () => {
  return (
    <div id="home" className="min-h-screen bg-white">
      <section className="min-h-screen container-custom !max-w-[1800px] md:pt-[98px] pt-[64px] px-4 sm:px-6 lg:px-8 xl:px-20 pb-10 relative flex overflow-hidden">
        {/* Background */}
        <div className="xl:pl-20 md:pl-12 pl-6 rounded-[32px_32px_0_32px] flex relative overflow-hidden h-auto w-full flex-1">
          <div className="absolute inset-0 overflow-hidden">
            <div className="relative h-full w-full">
              <video
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
              >
                <source src={mainVideo} type="video/mp4" />
              </video>

              <div className="absolute inset-0 bg-black/20" />

              <div className="absolute inset-0 z-20 grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: "Dayim Signature Apartment", subtitle: "Luxury living with modern amenities", href: "/dayim-signature-apartments" },
                  { title: "Dayim Living", subtitle: "Comfortable and affordable apartments", href: "/dayim-living" },
                  { title: "Dayim Zindagi", subtitle: "Your dream home in Lahore", href: "/dayim-zindagi" },
                ].map((item) => (
                  <div key={item.title} className="relative h-full w-full">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 px-3">                
                      <p className="px-3 py-1 rounded-full text-white text-5xl font-semibold pointer-events-none text-center break-words">
                        {item.title}
                      </p>
                      <p className="text-white text-lg font-light text-center max-w-xs">
                        {item.subtitle}
                      </p>
                      <a
                        href={item.href}
                        className="inline-flex items-center gap-2 bg-primary-foreground/90 border border-primary-foreground/30 text-primary rounded-full px-4 py-2 text-xs sm:text-sm font-[300] hover:opacity-95 transition-opacity mt-2"
                      >
                        Explore More
                        <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                          <ArrowUpRight size={12} />
                        </span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          
         
          
          

          


         











          
          {/* Agent avatars - bottom right */}

          <div className="flex flex-col items-end absolute right-0 bottom-0 z-10">
            <div className="rotate-180 relative w-10 h-10 aspect-square">
              <div className="w-full h-full flex flex-col justify-center items-center">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 0L0 20C0 8.95431 8.95431 0 20 0L0 0Z"
                    fill="white"
                  />
                </svg>
              </div>
            </div>
            <div className="flex items-end relative overflow-hidden">
              <div className="rotate-180 relative w-10 h-10 aspect-square">
                <div className="w-full h-full flex flex-col justify-center items-center">
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0 0L0 20C0 8.95431 8.95431 0 20 0L0 0Z"
                      fill="white"
                    />
                  </svg>
                </div>
              </div>
              <div className="flex md:flex-row flex-col items-center md:gap-3 gap-2 bg-background backdrop-blur-sm rounded-tl-[32px] pt-3 pl-4">
                <div className="flex -space-x-3">
                  {[expert1, expert2, expert3, expert4].map((src, idx) => (
                    <div
                      key={src}
                      className="md:w-[70px] md:h-[70px] w-[45px] h-[45px] rounded-full border-2 border-background bg-muted overflow-hidden"
                    >
                      <img
                        src={src}
                        alt={`Agent ${idx + 1}`}
                        className="w-full object-cover object-center"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-foreground text-sm font-semibold">
                    Dayim Marketing Apartments
                  </p>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        size={12}
                        className="fill-[hsl(38,90%,55%)] text-[hsl(38,90%,55%)]"
                      />
                    ))}
                    <span className="text-foreground text-xs font-medium ml-1">
                      5 / 5
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        
      </section>
    </div>
  );
};

export default Hero;
