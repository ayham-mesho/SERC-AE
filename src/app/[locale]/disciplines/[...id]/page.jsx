import { getTranslations } from "next-intl/server";
import Image from "next/image";
import React from "react";
import link from "@/images/link.png";
import Gallery from "@/components/Sections/Gallery";
import Title from "@/components/UI/Title";
import { BASE_URL, WEBSITE_URL, config } from "@/Helper/Config";

import axios from "axios";
// import Head from "next/head";

async function getDisciplinesData({ id, locale }) {
  const apiUrl = BASE_URL + `disciplines/${id}`; // Path to your API route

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
      // pass data
      props: {
        ...translations,
        data: null,
      },
    };
  }
}

const ID = async ({ params: { id, locale } }) => {
  const data = await getDisciplinesData({ id, locale });
  const t = await getTranslations("common");

  return (
    <>
      <div id="ArabianShow" className="pt-[9.5rem] relative">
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
          <div className="row w-full flex items-center justify-start flex-wrap">
            <div className="w-full my-12 md:mt-24">
              <Title title={data?.title} className="justify-center" />
              <div
                className="text-[1.7rem] mt-12 leading-[2]"
                dangerouslySetInnerHTML={{ __html: data?.content }}
              />
            </div>
            {data?.links?.length > 0 && (
              <div className="w-full md:w-1/2">
                <h3 className="w-full mb-4 font-bold text-[1.6rem] mt-12">
                  {t("Related Links")}
                </h3>
                {data?.links?.map((item) => (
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
                      //   quality={100}
                      className="ltr:mr-4 rtl:ml-4 ltr:ml-0 rtl:mr-0 inline-block w-8"
                    />
                    <a
                      href={item?.link}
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
        {data?.gallery.length > 0 && (
          <Gallery
            locale={locale}
            gallery={data?.gallery}
            title={t("Gallery")}
          />
        )}
      </div>
    </>
  );
};

export default ID;

//  <Head>
//    <meta charSet="UTF-8" />
//    <title> {data?.title} </title>
//    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//    <meta name="description" content={data?.text} />
//    <meta name="keywords" content={data?.text} />
//    <meta name="author" content={data?.title} />
//    <meta name="robots" content="index, follow" />
//    <meta property="og:title" content={data?.title} />
//    <meta property="og:description" content={data?.text} />
//    <meta property="og:image" content={data?.image} />
//    <meta property="og:url" content={url} />
//    <meta property="og:type" content="website" />
//    {/* property */}
//    <meta property="twitter:card" content="summary_large_image" />
//    <meta property="twitter:url" content={url} />
//    <meta property="twitter:title" content={data?.title} />
//    <meta property="twitter:description" content={data?.text} />
//    <meta property="twitter:image" content={data?.image} />
//    {/* Name */}
//    <meta name="twitter:card" content="summary_large_image" />
//    <meta name="twitter:url" content={url} />
//    <meta name="twitter:title" content={data?.title} />
//    <meta name="twitter:description" content={data?.text} />
//    <meta name="twitter:image" content={data?.image} />

//    <link rel="canonical" href={url} />
//    <link rel="shortcut icon" href={`${WEBSITE_URL}/images/serc.ico`} />
//    <link
//      rel="icon"
//      href={`${WEBSITE_URL}/images/serc.ico`}
//      type="image/x-icon"
//      sizes="any"
//    />
//    <link rel="apple-touch-icon" href={data?.image} />
//    <link rel="apple-touch-icon" sizes="72x72" href={data?.image} />
//    <link rel="apple-touch-icon" sizes="114x114" href={data?.image} />
//  </Head>;
