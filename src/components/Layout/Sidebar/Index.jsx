import { useTranslations } from "next-intl";
import Link from "next/link";
import Lang from "../Lang/Lang";
import Image from "next/image";
import logo from "@/images/logo.svg";
import { usePathname } from "next/navigation";
import Facebook from "@/icons/Facebook";
import Twitter from "@/icons/Twitter";
import Instagram from "@/icons/Instagram";
import Whatsapp from "@/icons/Whatsapp";
import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL, config } from "@/Helper/Config";

const Index = (props) => {
  const { closeSidebar, locale } = props;
  const t = useTranslations("common");
  const path = usePathname();
  const [data, setData] = useState();
  const headers = { ...config, "Accept-Language": locale };

  useEffect(() => {
    axios(BASE_URL + "configurations", { headers })
      .then((response) => {
        const data = response.data.data;
        setData(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <>
      <div
        onClick={closeSidebar}
        className="fixed top-0  bg-black/40 h-screen w-screen z-[9999] overflow-hidden"
      />
      <div
        onClick={closeSidebar}
        className="fixed top-0  bg-white h-screen w-[85%] z-[99999] overflow-x-hidden overflow-y-auto"
      >
        <nav className="flex items-center justify-between flex-wrap text-[1.2rem] md:text-[1.5rem] lg:text-[1.7rem] ">
          <Link
            href={`/${locale}`}
            className={`py-4 ${path === `/${locale}` && "font-bold text-blue"}`}
          >
            <Image
              src={logo}
              alt={t("SHARJAH EQUESTRIAN RACING CLUB")}
              width="500"
              height="500"
              loading="lazy"
              className="mb-2 w-auto p-12"
            />
          </Link>

          <div className="flex items-center justify-start flex-wrap text-[2rem] px-4">
            <Link
              href={`/${locale}`}
              className={`py-4 w-full ${
                path === `/${locale}` && "font-bold text-blue"
              }`}
            >
              {t("Home")}
            </Link>
            <Link
              href={`/${locale}/about-us`}
              className={`py-4 w-full ${
                path === "/about-us" && "font-bold text-blue"
              }`}
            >
              {t("About us")}
            </Link>
            {data?.disciplines.map((item) => (
              <Link
                key={item.id}
                href={`/${locale}/disciplines/${item.id}/${item.title
                  ?.replace(/\s+/g, "-")
                  .toLowerCase()}`}
                className={`py-4 w-full`}
              >
                {item.title}
              </Link>
            ))}
            {data?.services.map((item) => (
              <Link
                key={item.id}
                href={`/${locale}/services/${item.id}/${item.title
                  ?.replace(/\s+/g, "-")
                  .toLowerCase()}`}
                className={`py-4 w-full  hover:bg-gray-100 duration-1000 transition-all`}
              >
                {item.title}
              </Link>
            ))}
            <Link
              href={`/${locale}/services`}
              className={`py-4 w-full ${
                path === `/${locale}/services` && "font-bold text-blue"
              }`}
            >
              {t("Services")}
            </Link>
            <Link
              href={`/${locale}/riding-school`}
              className={`py-4 w-full ${
                path === `/${locale}/riding-school` && "font-bold text-blue"
              }`}
            >
              {t("Riding school")}
            </Link>
            <Link
              href={`/${locale}/news`}
              className={`py-4 w-full ${
                path === `/${locale}/news` && "font-bold text-blue"
              }`}
            >
              {t("News")}
            </Link>
            <Link
              href={`/${locale}/contact-us`}
              className={`py-4 w-full ${
                path === `/${locale}/contact-us` && "font-bold text-blue"
              }`}
            >
              {t("Contact us")}
            </Link>
          </div>
          <div className="flex items-center justify-center text-center mt-24 flex-wrap gap-3 px-4">
            <h3 className="w-full text-[2rem] font-bold">
              {t("Social media")}
            </h3>
            <a href={data?.facebook_link} target="_blank">
              <Facebook />
            </a>
            <a href={data?.twitter_link} target="_blank">
              <Twitter />
            </a>
            <a href={data?.instagram_link} target="_blank">
              <Instagram />
            </a>
            <a
              href={`https://api.whatsapp.com/send?phone=${data?.contact_phone}`}
              target="_blank"
            >
              <Whatsapp />
            </a>
            <div className="w-full mt-4 ltr:-mr-6">
              <Lang locale={locale} />
            </div>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Index;
