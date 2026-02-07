import { getTranslations } from "next-intl/server";
import Image from "next/image";
import React from "react";
import Gallery from "@/components/Sections/Gallery";
import PageTitle from "@/components/UI/PageTitle";
import BookLesson from "@/components/Sections/BookLesson";
import axios from "axios";
import { BASE_URL, config } from "@/Helper/Config";

async function getRiddingSchoolData({ locale }) {
  const apiUrl = BASE_URL + `riding-school`; // Path to your API route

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

const Index = async ({ params: { locale } }) => {
  const data = await getRiddingSchoolData({ locale });
  const t = await getTranslations("common");
  return (
    <>
      <div id="RidingSchool" className="pt-[9.5rem] relative">
        <Image
          src={data?.image}
          width={1500}
          height={600}
          alt={t("SERC")}
          className="w-full h-[30rem] md:h-[60rem] object-cover"
          loading="lazy"
          // quality={100}
        />
        <div className="container mx-auto">
          <div className="row w-full flex items-center justify-center flex-wrap">
            <PageTitle title={data?.title} description={data?.content} />
            <div className="w-full sm:w-10/12 lg:w-8/12 xl:w-8/12 2xl:w-8/12">
              <BookLesson item={data} locale={locale} />
            </div>
          </div>
        </div>
        {data?.gallery?.length > 0 && (
          <Gallery
            locale={locale}
            gallery={data.gallery}
            title={t("Gallery")}
          />
        )}
      </div>
    </>
  );
};

export default Index;

//     <Head>
//   <meta charSet="UTF-8" />
//   <title> {data?.title} </title>
//   <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//   <meta name="description" content={data?.text} />
//   <meta name="keywords" content={data?.text} />
//   <meta name="author" content={data?.title} />
//   <meta name="robots" content="index, follow" />
//   <meta property="og:title" content={data?.title} />
//   <meta property="og:description" content={data?.text} />
//   <meta property="og:image" content={data?.image} />
//   <meta property="og:url" content={`${WEBSITE_URL}/riding-school`} />
//   <meta property="og:type" content="website" />
//   {/* property */}
//   <meta property="twitter:card" content="summary_large_image" />
//   <meta property="twitter:url" content={`${WEBSITE_URL}/riding-school`} />
//   <meta property="twitter:title" content={data?.title} />
//   <meta property="twitter:description" content={data?.text} />
//   <meta property="twitter:image" content={data?.image} />
//   {/* Name */}
//   <meta name="twitter:card" content="summary_large_image" />
//   <meta name="twitter:url" content={`${WEBSITE_URL}/riding-school`} />
//   <meta name="twitter:title" content={data?.title} />
//   <meta name="twitter:description" content={data?.text} />
//   <meta name="twitter:image" content={data?.image} />

//   <link rel="canonical" href={`${WEBSITE_URL}/riding-school`} />
//   <link rel="shortcut icon" href={`${WEBSITE_URL}/images/serc.ico`} />
//   <link
//     rel="icon"
//     href={`${WEBSITE_URL}/images/serc.ico`}
//     type="image/x-icon"
//     sizes="any"
//   />
//   <link rel="apple-touch-icon" href={data?.image} />
//   <link rel="apple-touch-icon" sizes="72x72" href={data?.image} />
//   <link rel="apple-touch-icon" sizes="114x114" href={data?.image} />
// </Head>
