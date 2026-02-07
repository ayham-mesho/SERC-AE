"use client";

import React from "react";
import Title from "../../UI/Title";
import tour from "@/images/tour.jpg";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import ScrollToPlugin from "gsap/dist/ScrollToPlugin";
import { useRef, useEffect } from "react";
import { useState } from "react";
import blur from "@/images/logo.png";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const Index = (props) => {
  const { title, map } = props;
  const interactiveSection = useRef(null);
  const [active, setActive] = useState();

  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      if (screen < 768) {
        const keysArray = Object.keys(map);

        // Access the first key and its corresponding value
        const firstKey = keysArray[0];
        const firstValue = map[firstKey];
        setActive(firstValue);
      }
    }
  }, []);

  useGSAP(() => {
    const interactiveElement = interactiveSection.current;
    gsap.from(interactiveElement, {
      scrollTrigger: {
        trigger: interactiveElement,
        scrub: true,
        start: "top bottom",
        end: "top 50%",
      },
      // x: 500,
      y: 200,
      scale: 0.9,
      duration: 3,
      // opacity: 0.5,
      transformOrigin: "center center",
      ease: "none",
    });
    gsap.to(interactiveElement, {
      scrollTrigger: {
        trigger: interactiveElement,
        scrub: true,
        start: "top bottom",
        end: "top 50%",
      },
      // x: 0,
      y: 0,
      scale: 1,
      duration: 3,
      // opacity: 1,
      transformOrigin: "center center",
      ease: "none",
    });
  }, []);
  return (
    <section className="mt-12 md:mt-24" ref={interactiveSection}>
      <div className="container mx-auto relative overflow-hidden">
        <Title className="justify-center capitalize pl-7 mb-12" title={title} />
        <div className="relative overflow-hidden">
          {/* 1 */}
          <div
            className="markerTour flex cursor-pointer absolute left-[54vw] top-[10vw] lg:left-[45vw] lg:top-[12vw]"
            title={map?.sharjah_longines_race_course?.title}
            onClick={() => setActive(map?.sharjah_longines_race_course)}
          >
            <Image
              src={map?.sharjah_longines_race_course?.icon}
              className="w-12 map-image"
              //    quality={100}
              alt={map?.sharjah_longines_race_course?.title}
              width={100}
              height={100}
            />
          </div>
          {/* 2 */}
          <div
            className="markerTour flex cursor-pointer absolute left-[40vw] top-[18vw] lg:left-[35vw] lg:top-[19vw]"
            title={map?.sharjah_riding_school?.title}
            onClick={() => setActive(map?.sharjah_riding_school)}
          >
            <Image
              src={map?.sharjah_riding_school?.icon}
              className="w-12 map-image"
              //     quality={100}
              alt={map?.sharjah_riding_school?.title}
              width={100}
              height={100}
            />
          </div>
          {/* 3 */}
          <div
            className="markerTour flex cursor-pointer absolute left-[32vw] top-[13vw] lg:left-[31vw] lg:top-[15vw]"
            title={map?.crass_arena?.title}
            onClick={() => setActive(map?.crass_arena)}
          >
            <Image
              src={map?.crass_arena?.icon}
              className="w-12 map-image"
              //     quality={100}
              alt={map?.crass_arena?.title}
              width={100}
              height={100}
            />
          </div>
          {/* 4 */}
          <div
            className="markerTour flex cursor-pointer absolute left-[15vw] top-[5vw] lg:left-[15vw] lg:top-[7vw]"
            title={map?.sharjah_quarantine?.title}
            onClick={() => {
              setActive(map?.sharjah_quarantine);
            }}
          >
            <Image
              src={map?.sharjah_quarantine?.icon}
              className="w-12 map-image"
              //     quality={100}
              alt={map?.Sharjah_quarantine?.title}
              width={100}
              height={100}
            />
          </div>
          {/* 5 */}
          <div
            className="markerTour flex cursor-pointer absolute left-[16vw] top-[12vw] lg:left-[15vw] lg:top-[12vw]"
            title={map?.sharjah_equine_hospital?.title}
            onClick={() => setActive(map?.sharjah_equine_hospital)}
          >
            <Image
              src={map?.sharjah_equine_hospital?.icon}
              className="w-12 map-image"
              //     quality={100}
              alt={map?.sharjah_equine_hospital?.title}
              width={100}
              height={100}
            />
          </div>
          {/* 6*/}
          <div
            className="markerTour flex cursor-pointer absolute left-[30vw] top-[22vw] lg:left-[29vw] lg:top-[21vw]"
            title={map?.souq_al_khail?.title}
            onClick={() => setActive(map?.souq_al_khail)}
          >
            <Image
              src={map?.souq_al_khail?.icon}
              className="w-12 map-image"
              //     quality={100}
              alt={map?.souq_al_khail?.title}
              width={100}
              height={100}
            />
          </div>
          {/* 7 */}
          <div
            className="markerTour flex cursor-pointer absolute left-[25vw] top-[5vw] lg:left-[20vw] lg:top-[8vw]"
            title={map?.sharjah_indoor?.title}
            onClick={() => setActive(map?.sharjah_indoor)}
          >
            <Image
              src={map?.sharjah_indoor?.icon}
              className="w-12 map-image"
              //     quality={100}
              alt={map?.sharjah_indoor?.title}
              width={100}
              height={100}
            />
          </div>

          <Image
            src={tour}
            alt="Another image description"
            width={1200}
            height={600}
            loading="lazy"
            //   quality={100}
            formats={["image/webp", "image/jpeg"]}
            unoptimized={false}
            onLoad={() => console.log("Image loaded")}
            onError={(e) => console.error("Error loading image", e)}
            className="w-full"
          />
        </div>
        {active && (
          <div className="relative overflow-hidden  h-[50rem] flex md:hidden">
            <div
              className={`${
                active ? "right-0" : "-right-[100rem]"
              } absolute top-0 left-0 p-4 duration-1000 transition-all bg-white w-full shadow-xl rounded-lg overflow-hidden flex items-center justify-center flex-wrap lg:hidden`}
            >
              <div className="h-[25rem] w-full">
                <Image
                  blurDataURL={blur}
                  placeholder={"empty"}
                  src={active?.image}
                  width={500}
                  height={300}
                  alt="SERC"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 ">
                <h3 className="flex text-[1.5rem]  text-blue playfair z-0 w-full relative overflow-hidden mt-4 lines">
                  {active?.title}
                </h3>
                <div
                  className="text-[1.7rem] mt-3 leading-[2] lines five"
                  dangerouslySetInnerHTML={{ __html: active?.description }}
                />
              </div>
            </div>
          </div>
        )}
        <div
          className={`${
            active ? "right-[5%]" : "-right-[300%]"
          } duration-1000 transition-all bg-white absolute md:top-1/2 md:-translate-y-1/2  w-[35rem] shadow-xl rounded-lg overflow-hidden hidden lg:flex items-center justify-center flex-wrap`}
        >
          <div className="h-[25rem]">
            <Image
              blurDataURL={blur}
              placeholder={"empty"}
              src={active?.image}
              width={400}
              height={300}
              alt={active?.title}
              //     priority
              //     quality={70}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-4">
            <h3 className="flex text-[1.5rem]  text-blue playfair z-0 w-full relative overflow-hidden mt-4 lines">
              {active?.title}
            </h3>
            <div
              className="text-[1.7rem] mt-3 leading-[2] lines five"
              dangerouslySetInnerHTML={{ __html: active?.content }}
            />
            {/* <div className="flex items-center justify-start my-8">
                                   <Button href='/gallery' text={t('Read more')} className='text-white border-blue' />
                              </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Index;
