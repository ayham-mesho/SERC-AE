"use client";

import { useRef, useEffect } from "react";
import Title from "../../UI/Title";
import blur from "@/images/logo.png";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SampleNextArrowIcon from "@/icons/SampleNextArrow";
import SamplePrevArrowIcon from "@/icons/SamplePrevArrow";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import ScrollToPlugin from "gsap/dist/ScrollToPlugin";
import SingleNewsCard from "../../UI/SingleNewsCard";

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
const settings = {
  infinite: false,
  slidesToShow: 4,
  speed: 500,
  nextArrow: <SampleNextArrow />,
  prevArrow: <SamplePrevArrow />,
  // 640px, 768px, 1024px, 1280px, 1536px, 1600px
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 640,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};
const Index = (props) => {
  const { locale, items, title } = props;
  const gallerySection = useRef(null);

  useEffect(() => {
    const galleryElement = gallerySection.current;
    gsap.from(galleryElement, {
      scrollTrigger: {
        trigger: galleryElement,
        scrub: true,
        start: "top bottom",
        end: "top 50%",
      },
      x: -300,
      y: 200,
      duration: 3,
      transformOrigin: "left center",
      ease: "none",
    });
    gsap.to(galleryElement, {
      scrollTrigger: {
        trigger: galleryElement,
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
    <section className="mt-12 md:mt-24 px-4 md:px-0">
      <div className="container mx-auto" ref={gallerySection}>
        <Title className="justify-center capitalize pl-7 mb-12" title={title} />
        <Slider {...settings}>
          {items?.map((item) => (
            <div className="p-6" key={item?.id}>
              <SingleNewsCard locale={locale} item={item} blur={blur} />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Index;
