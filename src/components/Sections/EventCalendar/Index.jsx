"use client";

import React from "react";
import Title from "../../UI/Title";
import Button from "../../UI/Button";
import ColorCalendar from "../../UI/ColorCalendar";
import { useTranslations } from "next-intl";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import ScrollToPlugin from "gsap/dist/ScrollToPlugin";
import { useRef } from "react";
import { useState } from "react";
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const Index = (props) => {
  const t = useTranslations("common");
  const calendarSection = useRef(null);
  const eventSection = useRef(null);
  const { calendar, locale } = props;
  const [id, setId] = useState();
  const [title, setTitle] = useState();
  const [description, setDescription] = useState();
  const [] = useState();

  useGSAP(() => {
    const calendarElement = calendarSection.current;
    gsap.from(calendarElement, {
      scrollTrigger: {
        trigger: calendarElement,
        scrub: true,
        start: "top bottom",
        end: "top 70%",
      },
      x: -200,
      transformOrigin: "right center",
      ease: "none",
    });
    gsap.to(calendarElement, {
      scrollTrigger: {
        trigger: calendarElement,
        scrub: true,
        start: "top bottom",
        end: "top 70%",
      },
      x: 0,
      transformOrigin: "right center",
      ease: "none",
    });
  }, []);

  useGSAP(() => {
    const eventElement = eventSection.current;
    gsap.from(eventElement, {
      scrollTrigger: {
        trigger: eventElement,
        scrub: true,
        start: "top bottom",
        end: "top 80%",
      },
      x: 200,
      duration: 3,
      transformOrigin: "right center",
      ease: "none",
    });
    gsap.to(eventElement, {
      scrollTrigger: {
        trigger: eventElement,
        scrub: true,
        start: "top bottom",
        end: "top 80%",
      },
      x: 0,
      duration: 3,
      transformOrigin: "right center",
      ease: "none",
    });
  }, []);

  const handleDayClick = ({ _date, title, description, id }) => {
    setTitle(title);
    setDescription(description);
    setId(id);
  };
  return (
    <section className="mt-12 md:mt-24">
      <div className="container mx-auto">
        <div className="flex items-start justify-start flex-wrap">
          <div
            className="w-full md:w-6/12 flex items-center justify-center"
            ref={calendarSection}
          >
            <ColorCalendar
              locale={locale}
              calendar={calendar}
              onClickDay={handleDayClick}
            />
          </div>
          <div
            className="w-full md:w-6/12 px-8 md:px-0 mt-8 md:mt-24 text-center ltr:md:text-left rtl:md:text-right bg-white"
            ref={eventSection}
          >
            <div className="flex items-center justify-center md:justify-start flex-wrap">
              {/* <h3 className='flex text-[2.5rem] md:text-[3.5rem] lg:text-[5rem] text-blue playfair z-0 w-full relative overflow-hidden justify-center md:justify-start capitalize mb-4 md:mb-0 lines'> </h3> */}
              <Title
                className="lines"
                spanClass="left-0"
                title={title ? title : `${t("Explore our events")}`}
              />
              <div
                className="lines four mt-4 text-[1.8rem]"
                dangerouslySetInnerHTML={{
                  __html: description
                    ? description
                    : `${t(
                        "If you wish to explore further details about our events, simply click on a date highlighted with a specific color to discover more about the corresponding event."
                      )}`,
                }}
              />
              {id && (
                <Button
                  className="mt-12 text-white border-blue"
                  href={`/${locale}/events/${id}/${title
                    ?.replace(/\s+/g, "-")
                    .toLowerCase()}`}
                  text={t("Read More")}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Index;
