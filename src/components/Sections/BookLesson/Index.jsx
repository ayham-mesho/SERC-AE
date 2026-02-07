"use client";

import Image from "next/image";
import React, { useEffect } from "react";
import races from "@/images/about.jpg";
import { useTranslations } from "next-intl";
import { useState } from "react";
import Input from "../../UI/Input";
import { Calendar } from "react-calendar";
import "react-calendar/dist/Calendar.css";

const Index = (props) => {
  const { item, locale } = props;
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

  const [selectedDate, setSelectedDate] = useState("");

  const isSunday = (date) => {
    return date.getDay() === 2; // Sunday is represented by 0 in JavaScript's getDay()
  };

  const handleDateChange = (date) => {
    setDate(date.toLocaleDateString());
    setSelectedDate(date);
    setDateError(false);
  };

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
              className={`${nameError && "border-red-600"} mb-8 px-8`}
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
      <div className="flex items-center justify-center flex-wrap">
        <div className="w-full sm:w-1/2 h-[40rem] mb-4 md:mb-8 p-4 relative overflow-hidden">
          <Image
            src={races}
            width={600}
            height={600}
            alt={t("SERC")}
            className="w-full h-[40rem] max-h-[50rem] object-cover"
          />
        </div>
        <div className="w-full sm:w-1/2 h-[30rem] mb-4 md:mb-8 p-4 relative">
          <div className="bg-white shadow-2xl ltr:md:-ml-12 rtl:md:-mr-12 p-4 pb-8 md:pb-4 lg:p-6 xl:p-8 2xl:p-10 relative z-20">
            <h1 className="lines text-[2rem] md:text-[2.5rem] text-blue playfair z-0 w-full relative overflow-hidden flex justify-center">
              {t("Working Times")}
            </h1>
            <h3 className="lines mt-4 font-black text-[2rem]">
              {t("Morning")} :{" "}
            </h3>
            <p className="text-[1.8rem]">{item?.morning_timing}</p>
            <h3 className="lines mt-4 font-black text-[2rem]">
              {t("Evening")} :{" "}
            </h3>
            <p className="text-[1.8rem]">{item?.evening_timing}</p>
            <h3 className="lines mt-4 font-black text-[2rem]">
              {t("Please note")} :{" "}
            </h3>
            <div
              className=""
              dangerouslySetInnerHTML={{ __html: item?.notes }}
            />
          </div>
        </div>
        <div className="w-full flex items-center justify-center mt-8">
          <button
            onClick={() => setOpenPopup(true)}
            type="line"
            name="button"
            className="py-4 px-6 bg-blue font-medium border-blue text-white border-2 text-[1.7rem]"
          >
            {" "}
            {t("Book a lesson")}{" "}
          </button>
        </div>
      </div>
    </>
  );
};

export default Index;
