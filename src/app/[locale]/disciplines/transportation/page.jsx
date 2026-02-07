import { getTranslations } from "next-intl/server";
import Image from "next/image";
import React from "react";
import Gallery from "@/components/Sections/Gallery";
import EventCalendar from "@/components/Sections/EventCalendar";
import Title from "@/components/UI/Title";
import { BASE_URL, config } from "@/Helper/Config";
import axios from "axios";

async function getTransportationData({ locale }) {
  const apiUrl = BASE_URL + `disciplines/show-jumping`; // Path to your API route
  const headers = { ...config, "Accept-Language": locale };
  try {
    // if fetching data
    const response = await axios.get(apiUrl, { headers });
    const data = response.data.data;
    return data;
  } catch (error) {
    // if fetching error
    console.error("Error fetching data:", error);
    return { data: null };
  }
}

const Transportation = async ({ params: { locale } }) => {
  const data = await getTransportationData({ locale });
  const t = await getTranslations("common");
  return (
    <div id="Transportation" className="pt-[9.5rem] relative">
      <Image
        src={data?.image}
        width={1500}
        height={600}
        alt={t("SERC")}
        className="w-full h-[30rem] md:h-[80rem] object-cover"
        loading="lazy"
        // quality={100}
      />
      <div className="container mx-auto">
        <div className="row w-full flex items-center justify-center flex-wrap">
          <div className="w-full my-12 md:my-24">
            <Title title={data?.title} className="justify-center" />
            <div
              className="text-[1.7rem] mt-12 leading-[2]"
              dangerouslySetInnerHTML={{ __html: data?.text }}
            />
          </div>
        </div>
      </div>
      {data?.calendar && (
        <EventCalendar locale={locale} calendar={data?.calendar} />
      )}
      {data?.gallery && (
        <Gallery
          locale={locale}
          calendar={data?.gallery}
          title={t("Gallery")}
        />
      )}
    </div>
  );
};

export default Transportation;
