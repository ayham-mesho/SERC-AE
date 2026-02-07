"use client";
import { useRef } from "react";
import Title from "../../UI/Title";
import Event from "../../UI/Event";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useTranslations } from "next-intl";
import SampleNextArrowIcon from "@/icons/SampleNextArrow";
import SamplePrevArrowIcon from "@/icons/SamplePrevArrow";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import ScrollToPlugin from "gsap/dist/ScrollToPlugin";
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
  centerPadding: "60px",
  slidesToShow: 2,
  speed: 500,
  slidesToScroll: 1,
  nextArrow: <SampleNextArrow />,
  prevArrow: <SamplePrevArrow />,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

const Index = (props) => {
  const t = useTranslations("common");
  console.log(t);
  const divRef = useRef(null);
  const { events } = props;

  settings.infinite = events.length > 1;

  useGSAP(() => {
    const divElement = divRef.current;
    gsap.from(divElement, {
      scrollTrigger: {
        trigger: divElement,
        scrub: true,
        start: "top bottom",
        end: "top 50%",
      },
      scale: 0.5,
      opacity: 0.5,
      transformOrigin: "center center",
      ease: "none",
    });
    gsap.to(divElement, {
      scrollTrigger: {
        trigger: divElement,
        scrub: true,
        start: "top bottom",
        end: "top 50%",
      },
      scale: 1,
      opacity: 1,
      transformOrigin: "center center",
      ease: "none",
    });
  }, []);

  return (
    <section className="eventSlider mt-12 md:mt-24" ref={divRef}>
      <div className="container mx-auto relative overflow-hidden">
        <Title className="justify-center mb-12" title={t("Events")} />
        <Slider {...settings}>
          {events?.map((item) => (
            <div className="md:pl-4" key={item.id}>
              <Event
                id={item.id}
                src={item.image}
                title={item.title}
                date={item.start_date}
              />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Index;
