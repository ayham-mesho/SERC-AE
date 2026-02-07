"use client";

import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import NewsCard from "@/components/UI/NewsCard";

import SampleNextArrowIcon from "@/icons/SampleNextArrow";
import SamplePrevArrowIcon from "@/icons/SamplePrevArrow";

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

const index = ({ locale, data }) => (
  <div className="row flex items-start justify-center">
    <div className="w-full">
      <Slider {...settings}>
        {data?.featured?.data?.map((item) => (
          <div className="" key={item?.id}>
            <NewsCard locale={locale} item={item} />
          </div>
        ))}
      </Slider>
    </div>
  </div>
);

export default index;
