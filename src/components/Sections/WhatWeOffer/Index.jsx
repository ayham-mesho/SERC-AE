"use client";

import React, { useRef } from "react";
import Title from "../../UI/Title";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import ScrollToPlugin from "gsap/dist/ScrollToPlugin";
import Link from "next/link";
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const Index = (props) => {
  const offerSection = useRef(null);
  const { offers } = props;

  useGSAP(() => {
    const offerElement = offerSection.current;
    gsap.from(offerElement, {
      scrollTrigger: {
        trigger: offerElement,
        scrub: true,
        start: "top bottom",
        end: "top 50%",
      },
      x: 500,
      y: 200,
      duration: 3,
      transformOrigin: "left center",
      ease: "none",
    });
    gsap.to(offerElement, {
      scrollTrigger: {
        trigger: offerElement,
        scrub: true,
        start: "top bottom",
        end: "top 50%",
      },
      x: 0,
      y: 0,
      duration: 3,
      transformOrigin: "left center",
      ease: "none",
    });
  }, []);
  return (
    <section className="mt-12 md:mt-24" ref={offerSection}>
      <div className="container mx-auto">
        <div className="flex items-center justify-center flex-wrap">
          <div className="w-full mb-12">
            <div className="w-full md:w-2/5 mx-auto text-center">
              <Title
                className="justify-center capitalize pl-7"
                title={offers?.title}
              />
              <div
                className="lines three"
                dangerouslySetInnerHTML={{ __html: offers?.text }}
              />
            </div>
          </div>
          {offers?.slice(0, 2).map((item) => (
            // Check if item?.active is true before rendering
            <>
              {item?.enabled && (
                <Link
                  href={`${
                    item?.type === "DISCIPLINE"
                      ? `/disciplines/${item?.id}`
                      : `/services/${item?.id}`
                  }`}
                  className="w-full md:w-3/12 px-4"
                  key={item?.id}
                >
                  <div className="h-[33rem] relative overflow-hidden mt-8 offerCard">
                    <Image
                      src={item?.image}
                      alt={item?.title}
                      width={400}
                      height={400}
                      loading="lazy"
                      className="min-w-full h-[33rem] object-cover"
                    />
                    <div className="bg-blue absolute bottom-0 left-0 h-[4rem] w-full p-4 text-white text-center font-bold flex items-center justify-center flex-wrap">
                      <h3>{item?.title}</h3>
                    </div>
                  </div>
                </Link>
              )}
            </>
          ))}
          {offers?.slice(2, 3).map((item) => (
            <>
              {item?.enabled && (
                <Link
                  href={`${
                    item?.type === "DISCIPLINE"
                      ? `/disciplines/${item?.id}`
                      : `/services/${item?.id}`
                  }`}
                  className="w-full md:w-6/12 px-4"
                >
                  <div className="h-[33rem] relative overflow-hidden mt-8 offerCard">
                    <Image
                      src={item?.image}
                      alt={item?.title}
                      width={400}
                      height={400}
                      loading="lazy"
                      className="min-w-full h-[33rem] object-cover"
                    />
                    <div className="bg-blue absolute bottom-0 left-0 h-[4rem] w-full p-4 text-white text-center font-bold flex items-center justify-center flex-wrap">
                      <h3>{item?.title}</h3>
                    </div>
                  </div>
                </Link>
              )}
            </>
          ))}
          {offers?.slice(3).map((item) => (
            <>
              {item?.enabled && (
                <Link
                  href={`${
                    item?.type === "DISCIPLINE"
                      ? `/disciplines/${item?.id}`
                      : `/services/${item?.id}`
                  }`}
                  className="w-full md:w-3/12 px-4"
                  key={item?.id}
                >
                  <div className="h-[33rem] relative overflow-hidden mt-8 offerCard">
                    <Image
                      src={item?.image}
                      alt={item?.title}
                      width={400}
                      height={400}
                      loading="lazy"
                      className="min-w-full h-[33rem] object-cover"
                    />
                    <div className="bg-blue absolute bottom-0 left-0 h-[4rem] w-full p-4 text-white text-center font-bold flex items-center justify-center flex-wrap">
                      <h3>{item?.title}</h3>
                    </div>
                  </div>
                </Link>
              )}
            </>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Index;
