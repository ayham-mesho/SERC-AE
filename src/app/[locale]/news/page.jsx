import { getTranslations } from "next-intl/server";
import NewsSlider from "@/components/News/NewsSlider";
import NewsFillter from "@/components/News/NewsFillter";
import TrendingPosts from "@/components/UI/TrendingPosts";
import { BASE_URL, WEBSITE_URL, config } from "@/Helper/Config";
import axios from "axios";

import Head from "next/head";

async function getNewsData({ _query, locale }) {
  const apiUrl = BASE_URL + `news`; // Path to your API route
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

const News = async ({ params: { locale } }) => {
  const data = await getNewsData({ locale });
  const t = await getTranslations("common");

  return (
    <>
      <div
        id="News"
        className="min-h-screen pt-[9.5rem] flex items-start justify-center flex-wrap"
      >
        <div className="container mx-auto">
          {/* NEW SLIDER COMMPONENT */}
          <NewsSlider data={data} locale={locale} />

          <div className="row flex items-start justify-start flex-wrap mt-16">
            <NewsFillter data={data} locale={locale} />

            {/* Trendding news */}
            {data?.trending?.data?.length > 0 && (
              <div className="w-full md:w-3/12">
                <div className="w-full md:w-11/12 rtl:mr-auto ltr:ml-auto px-4 md:pl-6 py-8 bg-[#f8f8f8]">
                  <h3 className="font-bold text-[2rem] text-blue">
                    {t("Trending Posts")}
                  </h3>
                  <div className="w-full mt-8 row flex items-start justify-start flex-wrap">
                    {data?.trending?.data?.map((item) => (
                      <div className="" key={item?.id}>
                        <TrendingPosts locale={locale} item={item} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default News;

//  <Head>
//    <meta charSet="UTF-8" />
//    {locale === "ar" ? <title>أخبارنا</title> : <title>Our News</title>}
//    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//    <meta name="description" content={data?.text} />
//    <meta name="keywords" content={data?.text} />
//    <meta name="author" content={data?.title} />
//    <meta name="robots" content="index, follow" />
//    <meta property="og:title" content={data?.title} />
//    <meta property="og:description" content={data?.text} />
//    <meta property="og:image" content={data?.image} />
//    <meta property="og:url" content={WEBSITE_URL} />
//    <meta property="og:type" content="website" />
//    {/* property */}
//    <meta property="twitter:card" content="summary_large_image" />
//    <meta property="twitter:url" content={WEBSITE_URL} />
//    <meta property="twitter:title" content={data?.title} />
//    <meta property="twitter:description" content={data?.text} />
//    <meta property="twitter:image" content={data?.image} />
//    {/* Name */}
//    <meta name="twitter:card" content="summary_large_image" />
//    <meta name="twitter:url" content={WEBSITE_URL} />
//    <meta name="twitter:title" content={data?.title} />
//    <meta name="twitter:description" content={data?.text} />
//    <meta name="twitter:image" content={data?.image} />

//    <link rel="canonical" href={WEBSITE_URL} />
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
