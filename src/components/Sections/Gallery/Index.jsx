"use client";

import { useRef } from "react";
import Title from "../../UI/Title";
import { useTranslations } from "next-intl";
import GalleryCard from "../../UI/GalleryCard";
import blur from "@/images/logo.png";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SampleNextArrowIcon from "@/icons/SampleNextArrow";
import SamplePrevArrowIcon from "@/icons/SamplePrevArrow";
import Button from "../../UI/Button";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import ScrollToPlugin from "gsap/dist/ScrollToPlugin";
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
import "video-react/dist/video-react.css"; // import css
import { Fragment } from "react";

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
  const { title, gallery, locale } = props;
  const t = useTranslations();
  const gallerySection = useRef(null);
  const settings = {
    className: "center",
    centerMode: true,
    infinite: gallery?.length > 3 ? true : false,
    centerPadding: "60px",
    slidesToShow: 3,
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
  useGSAP(() => {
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
    <section className="mt-12 md:mt-24">
      <div className="container mx-auto">
        {/* <div className="container mx-auto" ref={gallerySection}> */}
        <Title className="justify-center capitalize pl-7 mb-12" title={title} />
        <Slider {...settings}>
          {gallery?.map((item) => (
            <Fragment key={item.id}>
              {/* {item.media_type === 'image' ? */}
              <div className="p-6" key={item.id}>
                <GalleryCard
                  alt={item.name ? item.name : item.description}
                  src={item.media ? item.media : item.url}
                  blur={blur}
                />
              </div>
              {/* :
                                             <div className='p-6' key={item.id}>
                                                  <Player height={'100%'}>
                                                       <source src={item.media ? item.media : item.url} />
                                                  </Player>
                                             </div>
                                        } */}
            </Fragment>
          ))}
        </Slider>
        <div className="flex items-center justify-center mt-12">
          <Button
            href={`/${locale}/gallery`}
            text={t("View more")}
            className="text-white border-blue"
          />
        </div>
      </div>
    </section>
  );
};

export default Index;
