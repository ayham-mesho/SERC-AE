"use client";

import React, { useRef, useState } from "react";
import Title from "../../UI/Title";
import { useTranslations } from "next-intl";
import Button from "../../UI/Button";
import Input from "../../UI/Input";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import ScrollToPlugin from "gsap/dist/ScrollToPlugin";
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
import { Calendar } from "react-calendar";
import "react-calendar/dist/Calendar.css";

const Index = (props) => {
  const t = useTranslations("common");
  const [openPopup, setOpenPopup] = useState(false);
  const [name, setName] = useState();
  //   const [phone, setPhone] = useState();
  let phone;
  const [date, setDate] = useState();
  const [time, setTime] = useState();

  const [nameError, setNameError] = useState(false);
  const [dateError, setDateError] = useState(false);
  const [timeError, setTimeError] = useState(false);

  const { riding, locale } = props;
  const ridingSection = useRef(null);
  const [selectedDate, setSelectedDate] = useState("");

  const isSunday = (date) => {
    return date.getDay() === 2; // Sunday is represented by 0 in JavaScript's getDay()
  };

  const handleDateChange = (date) => {
    setDateError(false);
    setDate(date.toLocaleDateString());
    setSelectedDate(date);
  };

  useGSAP(() => {
    const ridingElement = ridingSection.current;
    gsap.from(ridingElement, {
      scrollTrigger: {
        trigger: ridingElement,
        scrub: true,
        start: "top bottom",
        end: "top 60%",
      },
      // x: 500,
      // y: 200,
      scale: 0.7,
      opacity: 0.5,
      duration: 3,
      // transformOrigin: "left center",
      ease: "none",
    });
    gsap.to(ridingElement, {
      scrollTrigger: {
        trigger: ridingElement,
        scrub: true,
        start: "top bottom",
        end: "top 60%",
      },
      // x: 0,
      // y: 0,
      scale: 1,
      opacity: 1,
      duration: 3,
      // transformOrigin: "left center",
      ease: "none",
    });
  }, []);

  const tileClassName = ({ date }) => {
    // Add a class for the selected day
    if (selectedDate && date.toString() === selectedDate.toString()) {
      return "selected-day";
    }

    // Add a class for Sundays
    if (isSunday(date)) {
      return "disabled-day";
    }
    return "";
  };

  const sendByWhatsapp = () => {
    if (!name) {
      setNameError(true);
    }
    if (!date) {
      setDateError(true);
    }
    if (!time) {
      setTimeError(true);
    }
    if (!name || !date || !time) {
      return;
    }
    window.location.href = `https://api.whatsapp.com/send?phone=97165311188&text=${`${t(
      "Dear sharjah riding school , My name is"
    )} : ${name ? name : "*** "} ${t("I would like to book a lesson for")} ${
      date ? date : " *** "
    } ${t("From")} `} ${time ? time : " *** "}`;
  };
  return (
    <>
      {openPopup && (
        <>
          <div
            className="fixed top-0 left-0 w-screen h-screen bg-black/80 z-[999999]"
            onClick={() => setOpenPopup(false)}
          />
          <div className="bookingLesson fixed p-6 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white w-full md:w-[40rem] z-[999999999] rounded-2xl">
            <h3 className="font-bold text-[2rem] text-center mt-4">
              {t("Book a lesson")}
            </h3>
            {(nameError || timeError || dateError) && (
              <div className="flex justify-center flex-wrap w-full items-center text-center my-8">
                <p className="text-red-600 mb-3 w-full">
                  {nameError && `${t("Please enter your name")}`}
                </p>
                <p className="text-red-600 mb-3 w-full">
                  {timeError && `${t("Please select a time")}`}
                </p>
                <p className="text-red-600 mb-3 w-full">
                  {dateError && `${t("Please select a date")}`}
                </p>
              </div>
            )}
            <Input
              onFocus={() => setNameError(false)}
              className={`${nameError && "border-red-600"} mb-8`}
              type="text"
              placeholder={t("Your name")}
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
            {/* <Input className={`${dateError && 'border-red-600'} mb-8`} type='tel' placeholder={t('Your phone')} onChange={(e) => setPhone(e.target.value)} value={phone} /> */}
            <select
              onFocus={() => setTimeError(false)}
              className={`${
                timeError && "border-red-600"
              } mb-8  w-full border border-[#E2E8F0] p-4 flex leading-[2]`}
              onChange={(e) => setTime(e.target.value)}
              value={phone}
            >
              <option value=""> {t("Select Time")}</option>
              <option value={`8:00 ${t("am")} ${t("to")} 8:50 {t('am')}`}>
                8:00 {t("am")} {t("to")} 8:50 {t("am")}
              </option>
              <option value={`9:00 ${t("am")} ${t("to")} 9:50  ${t("am")}`}>
                9:00 {t("am")} {t("to")} 9:50 {t("am")}
              </option>
              <option value={`10:00 ${t("am")} ${t("to")} 10:50 ${t("am")}`}>
                10:00 {t("am")} {t("to")} 10:50 {t("am")}
              </option>
              <option value={`11:00 ${t("am")} ${t("to")} 11:50  ${t("am")}`}>
                11:00 {t("am")} {t("to")} 11:50 {t("am")}
              </option>
              <option value={`4:00 ${t("pm")} ${t("to")} 4:50 ${t("pm")}`}>
                {" "}
                4:00 {t("pm")} {t("to")} 4:50 {t("pm")}
              </option>
              <option value={`5:00 ${t("pm")} ${t("to")} 5:50 ${t("pm")}`}>
                {" "}
                5:00 {t("pm")} {t("to")} 5:50 {t("pm")}
              </option>
              <option value={`6:00 ${t("pm")} ${t("to")} 6:50 ${t("pm")}`}>
                {" "}
                6:00 {t("pm")} {t("to")} 6:50 {t("pm")}
              </option>
              <option value={`7:00 ${t("pm")} ${t("to")} 7:50 ${t("pm")}`}>
                {" "}
                7:00 {t("pm")} {t("to")} 7:50 {t("pm")}
              </option>
            </select>
            <div className={`${dateError && "border-red-600 border"}`}>
              <Calendar
                onChange={handleDateChange}
                style={{ height: 500 }}
                locale={locale}
                onClickDay={""}
                value={date}
                tileDisabled={({ date }) => isSunday(date)}
                calendarType="iso8601"
                tileClassName={tileClassName}
              />
            </div>
            <div className="flex items-center justify-center mt-8 mb-12">
              <button
                onClick={sendByWhatsapp}
                className="py-4 px-6 font-medium border-2 text-[1.7rem] border-blue bg-blue text-white"
              >
                {t("Book")}
              </button>
            </div>
          </div>
        </>
      )}
      <section className="mt-12 md:mt-24" ref={ridingSection}>
        <div className="container mx-auto">
          <div className="flex items-center justify-start flex-wrap">
            <div className="w-full flex items-center justify-start flex-wrap relative">
              <Image
                src={riding?.image}
                alt={riding?.title}
                width={400}
                height={400}
                loading="lazy"
                className="w-full flex md:w-1/2 lpx-16 object-cover object-center md:min-h-[60rem] z-10 rtl:-scale-x-100"
              />
              <div className="relative md:absolute w-full ltr:md:left-0 rtl:md:right-0 flex items-center justify-center flex-wrap shadow-2xl bg-white py-8 md:py-24  px-12 ">
                <div className="row w-full flex items-center justify-start flex-wrap">
                  <div className="w-full md:w-1/2">
                    {/* <Image src={riding?.image} alt={riding?.title} width={400} height={400} loading='lazy' className='w-full flex md:w-1/2 md:min-h-[60rem] z-10 rtl:-scale-x-100' /> */}
                  </div>

                  <div className="w-full md:w-1/2 rtl:md:pr-24 ltr:md:pl-24">
                    <Title
                      spanClass="lines"
                      className="justify-start capitalize lines"
                      title={riding?.title}
                    />
                    <div
                      className="lines seven"
                      dangerouslySetInnerHTML={{ __html: riding?.content }}
                    />
                    <div className="flex gap-4 mt-12">
                      <Button
                        className="border-blue text-white"
                        href={`/${locale}/riding-school`}
                        text={t("Read More")}
                      />
                      {/* <a type='line' name='link' className='' href='/riding-school#booking'> {t('Book a lesson')} </a> */}
                      <button
                        onClick={() => setOpenPopup(true)}
                        type="line"
                        name="button"
                        className="py-4 px-6 bg-transparent font-medium border-blue text-blue border-2 text-[1.7rem]"
                      >
                        {" "}
                        {t("Book a lesson")}{" "}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
