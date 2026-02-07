import React from "react";
import Image from "next/image";
import Link from "next/link";

const index = (props) => {
  const { banner } = props;
  return (
    <section className="relative overflow-hidden banner mt-[9.7rem] md:mt-0 ">
      <Image
        src={banner?.image}
        alt={"SERC"}
        className="relative md:absolute md:left-0 md:top-[9.7rem] md:min-w-screen object-cover md:min-h-[90vh] md:max-h-full md:w-full"
        width={1117}
        height={731}
        priority
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      <div className="container mx-auto">
        <div
          className={`row flex items-center justify-center flex-wrap mt-12 md:mt-0 md:min-h-[100vh] relative z-10 rtl:flex-row-reverse`}
        >
          <div className="w-full md:w-2/3 2xl:w-2/5">
            {/* <div className="flex items-center justify-center md:justify-start flex-wrap gap-4 ltr:md:pr-24 rtl:md:pl-24">
                                   {
                                        banner?.slides?.slice(0, 3).map(item => (
                                             <Image src={item.image} alt={banner?.title} className='w-40 md:w-52 2xl:w-64' width={150} height={150} loading='lazy' quality={'80'} />

                                        ))
                                   }
                              </div> */}
            <h3 className="playfair px-6 mb-10 md:px-0 text-[3rem] md:text-[6rem] text-center ltr:md:text-left rtl:md:text-right font-black mt-12">
              {banner?.title}
            </h3>

            {banner.button_text && (
              <Link
                href={banner.button_link}
                name="link"
                className={`py-2 md:py-4 px-4 md:px-6 border-2 bg-blue text-[1.5rem] md:text-[1.7rem] text-white border-blue`}
              >
                {banner.button_text}
              </Link>
            )}
          </div>
          <div className="w-full md:w-1/3 2xl:w-3/5"></div>
        </div>
      </div>
    </section>
  );
};

export default index;
