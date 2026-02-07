import { useTranslations } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import news from "@/images/news.png";
import riding from "@/images/equestrian.png";
import phone from "@/images/phone-call.png";
import home from "@/images/home.png";

const Index = ({ locale }) => {
  const t = useTranslations("common");
  return (
    <header className="fixed bottom-0 left-0 w-full z-50 overflow-hidden bg-white border-t">
      <div className="container mx-auto">
        <nav className="flex items-center justify-between flex-wrap pt-2 px-1">
          {/* <Link href='/disciplines/show-jumping' className='w-1/5 ltr:border-r py-2 border-gray-200 flex items-center justify-center flex-col'>
            <Image src={jump} alt={t('SHARJAH EQUESTRIAN RACING CLUB')} width='30' height='30' loading='lazy' className='w-[3rem]' quality={100} />
            <p className='mt-1'>Jump</p>
          </Link> */}
          <Link
            href={`/${locale}/news`}
            className="w-1/4 border-r py-2 border-gray-200 flex items-center justify-center flex-col"
          >
            <Image
              src={news}
              alt={t("SHARJAH EQUESTRIAN RACING CLUB")}
              width="30"
              height="30"
              loading="lazy"
              className="w-[3rem]"
              // quality={100}
            />
            <p className="mt-1">{t("News")}</p>
          </Link>
          <Link
            href={`/${locale}`}
            className="w-1/4 border-r py-2 border-gray-200 flex items-center justify-center flex-col"
          >
            <Image
              src={home}
              alt={t("SHARJAH EQUESTRIAN RACING CLUB")}
              width="30"
              height="30"
              loading="lazy"
              className="w-[3rem]"
              // quality={100}
            />
            <p className="mt-1">{t("Home")}</p>
          </Link>
          <Link
            href={`/${locale}/riding-school`}
            className="w-1/4 border-r py-2 border-gray-200 flex items-center justify-center flex-col"
          >
            <Image
              src={riding}
              alt={t("SHARJAH EQUESTRIAN RACING CLUB")}
              width="30"
              height="30"
              loading="lazy"
              className="w-[3rem]"
              // quality={100}
            />
            <p className="mt-1">{t("Riding")}</p>
          </Link>
          <Link
            href={`/${locale}/contact-us`}
            className="w-1/4 rtl:border-r py-2 border-gray-200 flex items-center justify-center flex-col"
          >
            <Image
              src={phone}
              alt={t("SHARJAH EQUESTRIAN RACING CLUB")}
              width="25"
              height="25"
              loading="lazy"
              className="w-[3rem]"
              // quality={100}
            />
            <p className="mt-1">{t("Contact")}</p>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Index;
