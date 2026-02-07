"use client";

import Title from "../../UI/Title";
import NewsCard from "../../UI/NewsCard";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SampleNextArrowIcon from "@/icons/SampleNextArrow";
import SamplePrevArrowIcon from "@/icons/SamplePrevArrow";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import ScrollToPlugin from "gsap/dist/ScrollToPlugin";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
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
  infinite: true,
  slidesToShow: 1,
  speed: 500,
  nextArrow: <SampleNextArrow />,
  prevArrow: <SamplePrevArrow />,
};
const Index = (props) => {
  const { locale, news, title } = props;
  console.log(props);
  const newsSection = useRef(null);
  useGSAP(() => {
    const newsElement = newsSection.current;
    gsap.from(newsElement, {
      scrollTrigger: {
        trigger: newsElement,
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
    gsap.to(newsElement, {
      scrollTrigger: {
        trigger: newsElement,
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
    <section className="mt-12 md:mt-24" ref={newsSection}>
      <div className="container mx-auto">
        <Title
          className="justify-center capitalize ltr:pl-7 mb-12"
          title={title}
        />
        <div className="w-full">
          <Slider {...settings}>
            {news?.map((item) => (
              <div className="" key={item.id}>
                <NewsCard locale={locale} item={item} />
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Index;
