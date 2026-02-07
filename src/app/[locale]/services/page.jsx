import { getTranslations } from "next-intl/server";
import React from "react";
import { BASE_URL, config } from "@/Helper/Config";
import Image from "next/image";
import axios from "axios";

async function getServicesData({ locale }) {
  const apiUrl = BASE_URL + `services`; // Path to your API route

  const headers = { ...config, "Accept-Language": locale };
  try {
    // if fetching data
    const response = await axios.get(apiUrl, { headers });
    const data = response.data.data;
    return data;
  } catch (error) {
    // if fetching error
    console.error("Error fetching data:", error);
    return {
      data: null,
    };
  }
}

const Services = async ({ params: { locale } }) => {
  const data = await getServicesData({ locale });
  const t = await getTranslations("common");
  return (
    <div
      id="Services"
      className="min-h-[40vh] pt-[13.5rem] flex items-start justify-center flex-wrap"
    >
      <div className="row flex items-start justify-center flex-wrap w-full lg:w-10/12">
        <h3 className="w-full font-bold text-[3rem] text-center mb-12">
          {t("Services")}
        </h3>
        {data?.services?.map((item) => (
          <div className="w-full md:w-1/2 md:p-4" key={item.id}>
            <div className="min-h-[22rem] w-full bg-white border border-gray-100 shadow-sm cursor-pointer hover:brightness-105 duration-1000 py-8 rounded-2xl">
              <Image
                src={item.image}
                width={150}
                height={150}
                alt={item.title}
                loading="lazy"
                className="mx-auto h-40 w-auto"
              />
              <h3 className="font-bold text-[2rem] w-full text-center mt-8">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
