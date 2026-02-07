"use client";

// Import necessary modules from 'next'
import { useState } from "react";
import { useEffect } from "react";
import { formatDistanceToNow, parseISO } from "date-fns";
// import {} from "next/navigation ";
import { ar, enUS } from "date-fns/locale"; // Import Arabic locale

const Duration = (props) => {
  const { locale, time } = props;
  console.log(locale);
  const [date, setDate] = useState();
  // const path = usePathname();
  useEffect(() => {
    // Provided timestamp
    const timestamp = time;

    // Convert the timestamp to a Date object
    const targetDate = parseISO(timestamp);

    // Get the formatted time difference
    const timeAgo = formatDistanceToNow(targetDate, {
      addSuffix: true,
      locale: locale === "ar" ? ar : enUS,
    });
    setDate(timeAgo);
  }, []); // Empty dependency array ensures this effect runs only once

  return <>{date}</>;
};

export default Duration;
