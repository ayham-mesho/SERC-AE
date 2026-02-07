"use client";

import React from "react";
import SponsorsCard from "../../UI/SponsorsCard";
import Title from "../../UI/Title";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SampleNextArrowIcon from "@/icons/SampleNextArrow";
import SamplePrevArrowIcon from "@/icons/SamplePrevArrow";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import ScrollToPlugin from "gsap/dist/ScrollToPlugin";
import { useRef } from "react";
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

function SampleNextArrow(props) {
  const { className, onClick } = props;
  return (
    <div className={className} onClick={onClick}>
      <SampleNextArrowIcon />
    </div>
  );
}

function SamplePrevArrow(props) {
  const { className, onClick } = props;
  return (
    <div className={className} onClick={onClick}>
      <SamplePrevArrowIcon />
    </div>
  );
}

const Index = (props) => {
  const { sponsors, title } = props;
  const sponsorsSection = useRef(null);
  const settings = {
    slidesToShow: 10,
    infinite: sponsors?.length > 10 ? true : false,
    speed: 500,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    // 640px, 768px, 1024px, 1280px, 1536px, 1600px
    responsive: [
      {
        breakpoint: 1600,
        settings: {
          slidesToShow: 9,
          infinite: sponsors?.length > 9 ? true : false,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1536,
        settings: {
          infinite: sponsors?.length > 8 ? true : false,
          slidesToShow: 8,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1280,
        settings: {
          infinite: sponsors?.length > 7 ? true : false,
          slidesToShow: 7,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          infinite: sponsors?.length > 5 ? true : false,
          slidesToShow: 5,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          infinite: sponsors?.length > 3 ? true : false,
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          infinite: sponsors?.length > 2 ? true : false,
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
    ],
  };

  useGSAP(() => {
    const sponsorsElement = sponsorsSection.current;
    gsap.from(sponsorsElement, {
      scrollTrigger: {
        trigger: sponsorsElement,
        scrub: true,
        start: "top bottom",
        end: "top 50%",
      },
      x: 500,
      // y: 200,
      scale: 0.9,
      duration: 3,
      // opacity: 0.5,
      transformOrigin: "center center",
      ease: "none",
    });
    gsap.to(sponsorsElement, {
      scrollTrigger: {
        trigger: sponsorsElement,
        scrub: true,
        start: "top bottom",
        end: "top 50%",
      },
      x: 0,
      y: 0,
      scale: 1,
      duration: 3,
      // opacity: 1,
      transformOrigin: "center center",
      ease: "none",
    });
  });

  return (
    // <section className='mt-12 md:mt-24' ref={sponsorsSection}>
    <section className="mt-12 md:mt-24">
      <div className="container mx-auto">
        <Title className="justify-center capitalize pl-7 mb-12" title={title} />
        <div className="w-full h-[14rem]">
          <Slider {...settings}>
            {sponsors?.map((item) => (
              <div key={item.id}>
                <SponsorsCard src={item.image} />
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Index;
