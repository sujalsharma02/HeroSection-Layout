/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const trackRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLImageElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const letters = gsap.utils.toArray(".letter") as HTMLElement[];
      const valueAdd = headlineRef.current;
      if (!valueAdd || !carRef.current || !trailRef.current || !trackRef.current) return;

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: "top top",
          end: "+=2000",
          scrub: true,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      scrollTl.to(
        carRef.current,
        {
          x: () => window.innerWidth - (carRef.current?.offsetWidth || 150),
          ease: "none",
          duration: 1,
          onUpdate: function () {
            if (carRef.current && trailRef.current && valueAdd) {
              const carWidth = carRef.current.offsetWidth || 150;
              const carX = (gsap.getProperty(carRef.current, "x") as number) + carWidth / 2;
              const containerLeft = valueAdd.offsetLeft;

              letters.forEach((letter) => {
                // Calculate dynamically to avoid font-load width issues
                const letterX = containerLeft + letter.offsetLeft;
                if (carX >= letterX) {
                  letter.style.opacity = "1";
                } else {
                  letter.style.opacity = "0";
                }
              });

              gsap.set(trailRef.current, { width: carX });
            }
          },
        },
        0
      );

      // Stats Cards Reveal Animations staggered across the scroll duration
      scrollTl.to(statsRef.current[0], { opacity: 1, duration: 0.1 }, 0.1);
      scrollTl.to(statsRef.current[2], { opacity: 1, duration: 0.1 }, 0.2);
      scrollTl.to(statsRef.current[1], { opacity: 1, duration: 0.1 }, 0.3);
      scrollTl.to(statsRef.current[3], { opacity: 1, duration: 0.1 }, 0.4);
      
    }, trackRef);

    return () => ctx.revert();
  }, []);

  const headline = "WELCOME ITZFIZZ".split("");

  return (
    <div className="bg-[#d1d1d1] font-sans text-white overflow-x-hidden min-h-screen">
      <div
        ref={trackRef}
        className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden"
      >
        {/* Top Stats */}
        <div
          ref={(el) => (statsRef.current[0] = el)}
          className="absolute top-[5%] right-[30%] bg-[#def54f] text-[#111] p-6 rounded-xl shadow-lg w-64 transform transition-transform hover:-translate-y-2 z-20 opacity-0"
        >
          <h3 className="text-5xl font-bold mb-2">58%</h3>
          <p className="text-base font-medium leading-tight">
            Increase in pick up point use
          </p>
        </div>
        <div
          ref={(el) => (statsRef.current[1] = el)}
          className="absolute top-[5%] right-[10%] bg-[#333] text-white p-6 rounded-xl shadow-lg w-64 transform transition-transform hover:-translate-y-2 z-20 opacity-0"
        >
          <h3 className="text-5xl font-bold mb-2">27%</h3>
          <p className="text-base font-medium leading-tight">
            Increase in pick up point use
          </p>
        </div>

        {/* Road */}
        <div className="w-full h-[200px] bg-[#1e1e1e] relative overflow-hidden">
          {/* Trail */}
          <div
            ref={trailRef}
            className="absolute left-0 top-0 h-full w-0 bg-[#45db7d] z-0"
          ></div>

          {/* Headline */}
          <div
            ref={headlineRef}
            className="absolute left-[5%] h-full flex items-center z-10 whitespace-nowrap text-7xl md:text-8xl lg:text-[8rem] font-black text-[#111] tracking-[0.1em] pointer-events-none select-none"
          >
            {headline.map((char, index) => (
              <span key={index} className="letter inline-block opacity-0 transition-opacity duration-75">
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </div>

          {/* Car */}
          <img
            ref={carRef}
            src="https://paraschaturvedi.github.io/car-scroll-animation/McLaren%20720S%202022%20top%20view.png"
            alt="Car"
            className="absolute left-0 top-0 h-[200px] z-20 object-contain pointer-events-none"
          />
        </div>

        {/* Bottom Stats */}
        <div
          ref={(el) => (statsRef.current[2] = el)}
          className="absolute bottom-[5%] right-[35%] bg-[#6ac9ff] text-[#111] p-6 rounded-xl shadow-lg w-64 transform transition-transform hover:-translate-y-2 z-20 opacity-0"
        >
          <h3 className="text-5xl font-bold mb-2">23%</h3>
          <p className="text-base font-medium leading-tight">
            Decreased in customer phone calls
          </p>
        </div>
        <div
          ref={(el) => (statsRef.current[3] = el)}
          className="absolute bottom-[5%] right-[12.5%] bg-[#fa7328] text-[#111] p-6 rounded-xl shadow-lg w-64 transform transition-transform hover:-translate-y-2 z-20 opacity-0"
        >
          <h3 className="text-5xl font-bold mb-2">40%</h3>
          <p className="text-base font-medium leading-tight">
            Decreased in customer phone calls
          </p>
        </div>
      </div>
    </div>
  );
}
