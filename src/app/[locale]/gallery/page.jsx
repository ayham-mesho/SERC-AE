import Image from "next/image";
import React from "react";
import { getTranslations } from "next-intl/server";
import Title from "@/components/UI/Title";
import axios from "axios";

import { BASE_URL, WEBSITE_URL, config } from "@/Helper/Config";
import "video-react/dist/video-react.css"; // import css
import Head from "next/head";
import { redirect } from "next/navigation";

async function getGalleryData({ query, locale }) {
  console.log(query);
  const apiUrl = BASE_URL + `gallery?page=${query.page ? query.page : 1}`; // Path to your API route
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
  const arrg = {
    query: { page: null },
    locale,
  };
  const data = await getGalleryData(arrg);
  const t = await getTranslations("common");
  const loadmore = () => {
    if (data.gallery.per_page < data.gallery.total) {
      redirect(`?page=${data.gallery.current_page + 1}`);
    }
  };
  return (
    <>
      <div id="galleryPage" className="pt-[9.5rem] relative">
        <Image
          src={data?.banner?.image}
          width={1500}
          height={600}
          alt={data?.banner?.title}
          className="w-full h-[30rem] md:h-[50rem] object-cover"
          loading="lazy"
          // quality={100}
        />
        <div className="container mx-auto">
          <div className="row w-full flex items-center justify-center flex-wrap">
            <div className="w-full my-12 md:my-24">
              <Title title={data?.banner?.title} className="justify-center" />
              <div
                className="text-black  mx-auto font-medium text-center text-[1.7rem] leading-[2] w-full md:w-10/12 lg:w-8/12"
                dangerouslySetInnerHTML={{ __html: data?.banner?.content }}
              />
            </div>
            {data?.gallery?.data.map((item) => (
              <div key={item.id} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4">
                <div className="w-full h-[30rem] mb-4 md:mb-8 p-4 relative overflow-hidden">
                  {/* {item.media_type === 'image' ? */}
                  <Image
                    src={item.media}
                    width={600}
                    height={600}
                    alt={item.name}
                    className="w-full h-full max-h-[25rem] object-cover"
                  />
                  {/* :
                                                       <Player fluid='false' height='0' aspectRatio="16:9" style={{ height: '50rem' }}>
                                                            <source src={item.media} />
                                                       </Player>
                                                  } */}
                </div>
              </div>
            ))}

            {/* {data?.gallery?.per_page < data?.gallery?.total && (
              <button onClick={loadmore}>{t("load more")}</button>
            )} */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Index;

// <Head>
//   <meta charSet="UTF-8" />
//   <title>{data?.banner?.title}</title>
//   <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//   <meta name="description" content={data?.banner?.text} />
//   <meta name="keywords" content={data?.banner?.text} />
//   <meta name="author" content={data?.banner?.title} />
//   <meta name="robots" content="index, follow" />
//   <meta property="og:title" content={data?.banner?.title} />
//   <meta property="og:description" content={data?.banner?.text} />
//   <meta property="og:image" content={data?.banner?.image} />
//   <meta property="og:url" content={`${WEBSITE_URL}/gallery`} />
//   <meta property="og:type" content="website" />
//   {/* property */}
//   <meta property="twitter:card" content="summary_large_image" />
//   <meta property="twitter:url" content={`${WEBSITE_URL}/gallery`} />
//   <meta property="twitter:title" content={data?.banner?.title} />
//   <meta property="twitter:description" content={data?.banner?.text} />
//   <meta property="twitter:image" content={data?.banner?.image} />
//   {/* Name */}
//   <meta name="twitter:card" content="summary_large_image" />
//   <meta name="twitter:url" content={`${WEBSITE_URL}/gallery`} />
//   <meta name="twitter:title" content={data?.banner?.title} />
//   <meta name="twitter:description" content={data?.banner?.text} />
//   <meta name="twitter:image" content={data?.banner?.image} />

//   <link rel="canonical" href={`${WEBSITE_URL}/gallery`} />
//   <link rel="shortcut icon" href={`${WEBSITE_URL}/images/serc.ico`} />
//   <link
//     rel="icon"
//     href={`${WEBSITE_URL}/images/serc.ico`}
//     type="image/x-icon"
//     sizes="any"
//   />
//   <link rel="apple-touch-icon" href={data?.banner?.image} />
//   <link rel="apple-touch-icon" sizes="72x72" href={data?.banner?.image} />
//   <link rel="apple-touch-icon" sizes="114x114" href={data?.banner?.image} />
// </Head>;
