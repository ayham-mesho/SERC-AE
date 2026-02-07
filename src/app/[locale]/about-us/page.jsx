import React from "react";
import logo from "@/images/logo.png";
import Title from "@/components/UI/Title";
import Image from "next/image";
import Sponsors from "@/components/Sections/Sponsors";
import Error from "@/components/Sections/Error";
import { BASE_URL, WEBSITE_URL, config } from "@/Helper/Config";
import axios from "axios";
// import Head from "next/head";
import { getTranslations } from "next-intl/server";

async function getAboutPageData({ locale }) {
  const apiUrl = BASE_URL + `about-us`; // Path to your API route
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
      data: null,
    };
  }
}

const Index = async ({ params: { locale } }) => {
  const data = await getAboutPageData({ locale });
  const t = await getTranslations("common");

  return (
    <>
      {data ? (
        <div className="pt-[9.5rem] relative min-h-screen">
          {data?.main && (
            <div className="">
              <div className="container mx-auto relative overflow-hidden">
                <div className="row flex items-center justify-center flex-wrap md:min-h-[66rem]">
                  <div className="w-full md:w-1/2 mb-12 md:mb-0">
                    <Image
                      src={logo}
                      width={300}
                      height={500}
                      className="w-[30rem] mb-16"
                      alt={data?.main?.title}
                    />
                    <Title
                      className="justify-center md:justify-start w-full md:w-10/12"
                      title={data?.main?.title}
                    />
                    {/* <div className="w-full md:w-10/12 leading-[2] lines seven text-[1.9rem] text-center ltr:md:text-left rtl:md:text-right" dangerouslySetInnerHTML={{ __html: data?.main?.content }} /> */}
                  </div>
                  <div className="w-full md:w-1/2">
                    <Image
                      src={data?.main?.image}
                      width={384}
                      height={512}
                      priority
                      className="w-full"
                      alt={data?.main?.title}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {data?.main?.content && (
            <div className="bg-blue w-full px-4 md:px-0 py-16">
              <div className="container mx-auto">
                <div
                  className="text-white leading-[2] text-[1.9rem] text-center ltr:md:text-left rtl:md:text-right"
                  dangerouslySetInnerHTML={{ __html: data?.main?.content }}
                />
              </div>
            </div>
          )}
          <div className="container mx-auto">
            {data?.slide_1 && (
              <div className="row flex items-center justify-center flex-wrap px-4 md:px-0 pt-8 md:pt-16">
                <div className="w-full md:w-1/2 text-center ltr:md:text-left rtl:md:text-right">
                  <h3 className="font-bold text-[2rem] md:text-[2.5rem] mb-2 md:mb-6">
                    {data?.slide_1?.title}
                  </h3>
                  <div
                    className="leading-[2] text-[1.9rem]"
                    dangerouslySetInnerHTML={{ __html: data?.slide_1?.content }}
                  />
                </div>
                <div className="w-full md:w-1/2">
                  <Image
                    src={data?.slide_1?.image}
                    className="w-full p-0 md:p-24 mx-auto"
                    width={500}
                    height={500}
                    loading="lazy"
                    alt={data?.slide_1?.title}
                  />
                </div>
              </div>
            )}

            {data?.slide_2 && (
              <div className="row flex items-center justify-center flex-wrap px-4 md:px-0 pt-8 md:pt-16">
                <div className="w-full md:w-1/2">
                  <Image
                    src={data?.slide_2?.image}
                    className="w-full p-0 md:p-24 mx-auto"
                    width={500}
                    height={500}
                    loading="lazy"
                    alt={data?.slide_2?.title}
                  />
                </div>
                <div className="w-full md:w-1/2 mt-12 md:mt-0">
                  <h3 className="font-bold text-[2rem] md:text-[2.5rem] mb-2 md:mb-6">
                    {data?.slide_2?.title}
                  </h3>
                  <div
                    className="leading-[2] text-[1.9rem] px-4 md:px-0 py-12 md:py-0 text-center ltr:md:text-left rtl:md:text-right lines seven"
                    dangerouslySetInnerHTML={{ __html: data?.slide_2?.content }}
                  />
                </div>
              </div>
            )}

            <div className="row flex items-center justify-center flex-wrap pt-8 md:pt-16 text-center ltr:md:text-left rtl:md:text-right">
              {data?.service_1 && (
                <div className="w-full sm:w-1/2 md:w-1/3">
                  <div className="mt-8 md:mt-0 flex items-center justify-center flex-wrap text-center px-2 md:px-4 lg:px-8 2xl:px-12">
                    {/* <Training /> */}
                    <Image
                      src={data?.service_1?.image}
                      className="w-auto h-48 p-0 mx-auto"
                      width={100}
                      height={100}
                      loading="lazy"
                      alt={data?.service_1?.title}
                    />
                    <h3 className="text-[1.5rem] rtl:lg:text-[2rem] rtl:my-8 ltr:text-[2.5rem] ltr:md:text-[3.5rem] ltr:lg:text-[5rem] text-blue playfair z-0 w-full relative overflow-hidden flex justify-center">
                      {data?.service_1?.title}
                    </h3>
                    <div
                      className="lines three leading-[1.7] text-[1.7rem]"
                      dangerouslySetInnerHTML={{
                        __html: data?.service_1?.content,
                      }}
                    />
                  </div>
                </div>
              )}
              {data?.service_2 && (
                <div className="w-full sm:w-1/2 md:w-1/3">
                  <div className="mt-8 md:mt-0 flex items-center justify-center flex-wrap text-center px-2 md:px-4 lg:px-8 2xl:px-12">
                    {/* <Horse /> */}
                    <Image
                      src={data?.service_2?.image}
                      className="w-auto h-48 p-0 mx-auto"
                      width={100}
                      height={100}
                      loading="lazy"
                      alt={data?.service_2?.title}
                    />
                    <h3 className="text-[1.5rem] rtl:lg:text-[2rem] rtl:my-8 ltr:text-[2.5rem] ltr:md:text-[3.5rem] ltr:lg:text-[5rem] text-blue playfair z-0 w-full relative overflow-hidden flex justify-center">
                      {data?.service_2?.title}
                    </h3>
                    <div
                      className="lines three leading-[1.7] text-[1.7rem]"
                      dangerouslySetInnerHTML={{
                        __html: data?.service_2?.content,
                      }}
                    />
                  </div>
                </div>
              )}
              {data?.service_3 && (
                <div className="w-full sm:w-1/2 md:w-1/3">
                  <div className="mt-8 md:mt-0 flex items-center justify-center flex-wrap text-center px-2 md:px-4 lg:px-8 2xl:px-12">
                    {/* <Awards /> */}
                    <Image
                      src={data?.service_3?.image}
                      className="w-auto h-48 p-0 mx-auto"
                      width={100}
                      height={100}
                      loading="lazy"
                      alt={data?.service_3?.title}
                    />
                    <h3 className="text-[1.5rem] rtl:lg:text-[2rem] rtl:my-8 ltr:text-[2.5rem] ltr:md:text-[3.5rem] ltr:lg:text-[5rem] text-blue playfair z-0 w-full relative overflow-hidden flex justify-center">
                      {data?.service_3?.title}
                    </h3>
                    <div
                      className="lines three leading-[1.7] text-[1.7rem]"
                      dangerouslySetInnerHTML={{
                        __html: data?.service_3?.content,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
          {data?.sponsors?.length > 0 && (
            <div className="my-48">
              <Sponsors sponsors={data?.sponsors} title={t("Serc sponsors")} />
            </div>
          )}
        </div>
      ) : (
        <Error />
      )}
    </>
  );
};

export default Index;

//       <Head>
//   <meta charSet="UTF-8" />
//   {locale === "ar" ? <title>من نحن </title> : <title>About us</title>}
//   <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//   <meta name="description" content={data?.main?.text} />
//   <meta name="keywords" content={data?.main?.text} />
//   <meta name="author" content={data?.title} />
//   <meta name="robots" content="index, follow" />
//   <meta property="og:title" content={data?.title} />
//   <meta property="og:description" content={data?.main?.text} />
//   <meta property="og:image" content={data?.main?.image} />
//   <meta property="og:url" content={`${WEBSITE_URL}/about-us`} />
//   <meta property="og:type" content="website" />
//   {/* property */}
//   <meta property="twitter:card" content="summary_large_image" />
//   <meta property="twitter:url" content={`${WEBSITE_URL}/about-us`} />
//   <meta property="twitter:title" content={data?.title} />
//   <meta property="twitter:description" content={data?.main?.text} />
//   <meta property="twitter:image" content={data?.main?.image} />
//   {/* Name */}
//   <meta name="twitter:card" content="summary_large_image" />
//   <meta name="twitter:url" content={`${WEBSITE_URL}/about-us`} />
//   <meta name="twitter:title" content={data?.title} />
//   <meta name="twitter:description" content={data?.main?.text} />
//   <meta name="twitter:image" content={data?.main?.image} />

//   <link rel="canonical" href={`${WEBSITE_URL}/about-us`} />
//   <link rel="shortcut icon" href={`${WEBSITE_URL}/images/serc.ico`} />
//   <link
//     rel="icon"
//     href={`${WEBSITE_URL}/images/serc.ico`}
//     type="image/x-icon"
//     sizes="any"
//   />
//   <link rel="apple-touch-icon" href={data?.main?.image} />
//   <link rel="apple-touch-icon" sizes="72x72" href={data?.main?.image} />
//   <link rel="apple-touch-icon" sizes="114x114" href={data?.main?.image} />
// </Head>
