import { useTranslations } from "next-intl";
import Link from "next/link";
import Lang from "../Lang/Lang";
import Image from "next/image";
import logo from "@/images/logo.svg";
import { usePathname } from "next/navigation";
import react from "react";
import { BASE_URL, config } from "@/Helper/Config";
import axios from "axios";
import { useEffect } from "react";

const Index = ({ locale }) => {
  const t = useTranslations("common");
  const [isOpen, setIsOpen] = react.useState(false);
  const [data, setData] = react.useState();
  const [isServices, setServices] = react.useState(false);
  const path = usePathname();
  const headers = { ...config, "Accept-Language": locale };
  useEffect(() => {
    axios(BASE_URL + "configurations", { headers })
      .then((response) => {
        const data = response.data.data;
        localStorage.setItem("data", JSON.stringify(data));
        setData(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white">
      <div className="container mx-auto">
        <nav className="flex items-center justify-between flex-wrap text-[1.2rem] md:text-[1.5rem] lg:text-[1.7rem] ">
          <div className="flex items-start justify-start flex-wrap gap-2 md:gap-4 lg:gap-8">
            <Link
              href={`/${locale}`}
              className={`py-4 ${
                path === `/${locale}` && "font-bold text-blue"
              }`}
            >
              {t("Home")}
            </Link>
            <Link
              href={`/${locale}/about-us`}
              className={`py-4 ${
                path === "/about-us" && "font-bold text-blue"
              }`}
            >
              {t("About us")}
            </Link>
            <div
              className="py-4 relative bg-white "
              onMouseLeave={() => setIsOpen(false)}
            >
              <button
                onMouseOver={() => setIsOpen(true)}
                className={` ${
                  path?.includes(`/${locale}/disciplines`) &&
                  "font-bold text-blue"
                }`}
              >
                {t("Disciplines")}{" "}
              </button>
              <div
                className={`flex items-center justify-start flex-col bg-white min-w-[18rem] rtl:text-right ltr:text-left pt-6 ${
                  isOpen ? "h-auto" : "h-0"
                } duration-1000 transition-all z-20 absolute overflow-hidden`}
              >
                {data?.disciplines.map((item) => (
                  <Link
                    key={item.id}
                    href={`/${locale}/disciplines/${item.id}/${item.title
                      ?.replace(/\s+/g, "-")
                      .toLowerCase()}`}
                    className={`py-4 w-full px-2 hover:bg-gray-100 duration-1000 transition-all`}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
            <div
              className="py-4 relative bg-white "
              onMouseLeave={() => setServices(false)}
            >
              <button
                onMouseOver={() => setServices(true)}
                className={`  ${
                  path?.includes(`/${locale}/services`) && "font-bold text-blue"
                }`}
              >
                {t("services")}
              </button>
              <div
                className={`flex items-center justify-start flex-col bg-white w-64 rtl:text-right ltr:text-left pt-6 ${
                  isServices ? "h-auto" : "h-0"
                } duration-1000 transition-all z-20 absolute overflow-hidden`}
              >
                {data?.services.map((item) => (
                  <Link
                    key={item.id}
                    href={`/${locale}/services/${item.id}/${item.title
                      ?.replace(/\s+/g, "-")
                      .toLowerCase()}`}
                    className={`py-4 w-full px-2 hover:bg-gray-100 duration-1000 transition-all`}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link
            href={`/${locale}`}
            className={`py-4 ${path === `/${locale}` && "font-bold text-blue"}`}
          >
            <Image
              src={logo}
              alt={t("SHARJAH EQUESTRIAN RACING CLUB")}
              width="150"
              height="150"
              loading="lazy"
              className="mb-2 w-28 md:w-48 lg:w-52"
            />
          </Link>
          <div className="flex items-center justify-start flex-wrap gap-2 md:gap-4 lg:gap-8">
            <Link
              href={`/${locale}/riding-school`}
              className={`py-4 ${
                path?.includes(`/${locale}/riding-school`) &&
                "font-bold text-blue"
              }`}
            >
              {t("Riding school")}
            </Link>
            <Link
              href={`/${locale}/news`}
              className={`py-4 ${
                path === `/${locale}/news` && "font-bold text-blue"
              }`}
            >
              {t("News")}
            </Link>
            <Link
              href={`/${locale}/contact-us`}
              className={`py-4 ${
                path === `/${locale}/contact-us` && "font-bold text-blue"
              }`}
            >
              {t("Contact us")}
            </Link>
            <Lang locale={locale} />
          </div>
        </nav>
      </div>
      <hr className="absolute bottom-0 left-0 h-2 bg-[#E8242A] w-1/4" />
      <hr className="absolute bottom-0 left-1/4 h-2 bg-[#14A652] w-1/4" />
      <hr className="absolute bottom-0 left-2/4 h-2 bg-gray-50 w-1/4" />
      <hr className="absolute bottom-0 left-3/4 h-2 bg-black w-1/4" />
    </header>
  );
};

export default Index;
