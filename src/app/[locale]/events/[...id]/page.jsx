import { getTranslations } from "next-intl/server";
import React from "react";
import axios from "axios";
import { BASE_URL, WEBSITE_URL, config } from "@/Helper/Config";
import Image from "next/image";
import CopyNews from "@/components/News/CopyNews";
import pdf from "@/images/pdf.jpg";
import link from "@/images/link.png";
import Gallery from "@/components/Sections/Gallery";
import YoutubeCommponent from "@/components/Sections/YoutubeCommponent";

import Sponsors from "@/components/Sections/Sponsors";

async function getEventsData({ id, locale }) {
  const apiUrl = BASE_URL + `events/${id}`; // Path to your API route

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

const EventsId = async ({ params: { id, locale } }) => {
  const data = await getEventsData({ id, locale });
  const t = await getTranslations("common");
  const res = data;

  return (
    <>
      <div
        id="eventsId"
        className="min-h-[50vh] pt-[9.5rem] flex items-start justify-center flex-wrap px-4 md:px-0"
      >
        <div className="md:h-[60rem] w-full relative overflow-hidden">
          <Image
            src={res?.image}
            width={1500}
            height={600}
            alt={res?.title}
            // quality={100}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <section className="mt-12 container mx-auto">
          <div className="flex items-center justify-between flex-wrap mb-24">
            <div className="w-full md:w-9/12">
              <h3 className="font-bold text-[3rem] rtl:text-right ltr:text-left">
                {res?.title}
                <p className="text-[2.5rem] font-bold blue-color">
                  {res?.start_date?.split(" ")[0]}{" "}
                </p>
                {/* <p className="text-[1.7rem] text-gray-500">{t('Start at')} :  <span className="text-blue text-[1.9rem]"><Duration time={res?.start_date} /> </span> </p> */}
                {/* <p className="text-[1.7rem] text-gray-500">{t('End at')} : <span className="text-blue text-[1.9rem]"><Duration time={res?.end_date} /></span> </p> */}
                <p className="text-[1.7rem] text-gray-500">
                  {t("Season")} : {res?.season}{" "}
                </p>
              </h3>
            </div>

            <div className="w-full md:w-3/12">
              <CopyNews id={id} locale={locale} />
            </div>
          </div>

          <div className="row flex items-start justify-center flex-wrap">
            <YoutubeCommponent res={res} />

            <div className="w-full md:w-3/12">
              {res?.documents?.length > 0 && (
                <div className="md:w-10/12 mx-auto">
                  <h3 className="w-full mb-4 font-bold text-[1.6rem]">
                    {t("Related Downloads")}
                  </h3>
                  {res?.documents?.map((item, index) => (
                    <div
                      key={index}
                      className="w-full flex items-center justify-start text-[1.4rem] border-b border-gray-200 py-4"
                    >
                      <Image
                        src={pdf}
                        width={30}
                        height={30}
                        alt={item?.name}
                        loading="lazy"
                        // quality={100}
                        className="ltr:mr-4 rtl:ml-4 ltr:ml-0 rtl:mr-0 inline-block w-10"
                      />
                      <a
                        href={item?.link}
                        target="_blank"
                        className="text-[#14A652]"
                      >
                        {" "}
                        {item?.name}{" "}
                      </a>
                    </div>
                  ))}
                </div>
              )}
              {res?.links?.length > 0 && (
                <div className="md:w-10/12 mx-auto">
                  <h3 className="w-full mb-4 font-bold text-[1.6rem] mt-12">
                    {t("Related Links")}
                  </h3>
                  {res?.links?.map((item) => (
                    <div
                      key={item?.id}
                      className="w-full flex items-center justify-start text-[1.4rem] border-b border-gray-200 py-4"
                    >
                      <Image
                        src={link}
                        width={20}
                        height={20}
                        alt={item?.title}
                        loading="lazy"
                        // quality={100}
                        className="ltr:mr-4 rtl:ml-4 ltr:ml-0 rtl:mr-0 inline-block w-8"
                      />
                      <a
                        href={item?.name}
                        target="_blank"
                        className="text-[#384949]"
                      >
                        {" "}
                        {item?.name}{" "}
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {res?.gallery?.length > 0 && (
            <Gallery
              locale={locale}
              gallery={res?.gallery}
              title={t("Gallery")}
            />
          )}
          {res?.sponsors?.length > 0 && (
            <Sponsors sponsors={res?.sponsors} title={t("Serc sponsors")} />
          )}
        </section>
      </div>
    </>
  );
};

export default EventsId;

// <Head>
//   <meta charSet="UTF-8" />
//   <title> {res?.title} </title>
//   <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//   <meta name="description" content={res?.brief} />
//   <meta name="keywords" content={res?.brief} />
//   <meta name="author" content={res?.title} />
//   <meta name="robots" content="index, follow" />
//   <meta property="og:title" content={res?.title} />
//   <meta property="og:description" content={res?.brief} />
//   <meta property="og:image" content={res?.image} />
//   <meta property="og:url" content={url} />
//   <meta property="og:type" content="website" />
//   {/* property */}
//   <meta property="twitter:card" content="summary_large_image" />
//   <meta property="twitter:url" content={url} />
//   <meta property="twitter:title" content={res?.title} />
//   <meta property="twitter:description" content={res?.brief} />
//   <meta property="twitter:image" content={res?.image} />
//   {/* Name */}
//   <meta name="twitter:card" content="summary_large_image" />
//   <meta name="twitter:url" content={url} />
//   <meta name="twitter:title" content={res?.title} />
//   <meta name="twitter:description" content={res?.brief} />
//   <meta name="twitter:image" content={res?.image} />

//   <link rel="canonical" href={url} />
//   <link rel="shortcut icon" href={`${WEBSITE_URL}/images/serc.ico`} />
//   <link
//     rel="icon"
//     href={`${WEBSITE_URL}/images/serc.ico`}
//     type="image/x-icon"
//     sizes="any"
//   />
//   <link rel="apple-touch-icon" href={res?.image} />
//   <link rel="apple-touch-icon" sizes="72x72" href={res?.image} />
//   <link rel="apple-touch-icon" sizes="114x114" href={res?.image} />
// </Head>;
