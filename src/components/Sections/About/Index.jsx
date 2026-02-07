"use client";

import React, { useRef } from "react";
import Title from "../../UI/Title";
import { useTranslations } from "next-intl";
import Button from "../../UI/Button";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import ScrollToPlugin from "gsap/dist/ScrollToPlugin";
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
const Index = (props) => {
  const t = useTranslations("common");
  const leftSection = useRef(null);
  const rightSection = useRef(null);
  const { locale, about } = props;

  useGSAP(() => {
    const leftElement = leftSection.current;
    gsap.from(leftElement, {
      scrollTrigger: {
        trigger: leftElement,
        scrub: true,
        start: "top bottom",
        end: "top 50%",
      },
      x: -500,
      duration: 3,
      transformOrigin: "right center",
      ease: "none",
    });
    gsap.to(leftElement, {
      scrollTrigger: {
        trigger: leftElement,
        scrub: true,
        start: "top bottom",
        end: "top 50%",
      },
      x: 0,
      duration: 3,
      transformOrigin: "right center",
      ease: "none",
    });
  }, []);

  useGSAP(() => {
    const rightElement = rightSection.current;
    gsap.from(rightElement, {
      scrollTrigger: {
        trigger: rightElement,
        scrub: true,
        start: "top bottom",
        end: "top 50%",
      },
      x: 500,
      duration: 3,
      transformOrigin: "right center",
      ease: "none",
    });
    gsap.to(rightElement, {
      scrollTrigger: {
        trigger: rightElement,
        scrub: true,
        start: "top bottom",
        end: "top 50%",
      },
      x: 0,
      duration: 3,
      transformOrigin: "right center",
      ease: "none",
    });
  }, []);
  return (
    <section className="mt-12 md:mt-24">
      <div className="container mx-auto">
        <div className="flex items-center justify-start flex-wrap">
          <div className="w-full md:w-7/12" ref={leftSection}>
            <Image
              src={about?.image}
              width={400}
              height={400}
              loading="lazy"
              alt={about?.title}
              className="min-w-full max-h-[65rem] object-cover"
            />
          </div>
          <div className="w-full md:w-4/12" ref={rightSection}>
            <div className="flex items-center justify-start flex-wrap shadow-2xl bg-white py-8 md:py-24 px-12 rtl:md:-mr-48 ltr:md:-ml-48">
              <Title
                className="justify-start capitalize"
                title={about?.title}
              />
              <div
                className="text-[1.7rem] leading-[2]"
                dangerouslySetInnerHTML={{ __html: about?.content }}
              />
              <Button
                className="mt-12 text-white border-blue"
                href={`/${locale}/about-us`}
                text={t("Read More")}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Index;
