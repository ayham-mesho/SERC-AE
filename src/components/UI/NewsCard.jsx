import Button from "../UI/Button";
import Image from "next/image";
import { useTranslations } from "next-intl";
import Duration from "@/Helper/duration";
import Link from "next/link";

const NewsCard = (props) => {
  const t = useTranslations("common");
  const { locale, item } = props;
  return (
    <div className="w-full flex items-center justify-center flex-wrap px-8 md:px-0">
      <div className="w-full md:w-7/12 relative -z-10">
        <div className="h-[30rem] md:h-[60rem] relative overflow-hidden md:px-8">
          <Image
            src={item?.image}
            width={400}
            height={400}
            loading="lazy"
            alt={item?.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="w-full md:w-4/12 relative z-10">
        <div className="flex ltr:text-left rtl:text-right items-center justify-start flex-wrap shadow bg-white mb-12 md:mb-0 md:py-24 px-12  rtl:md:-ml-48 ltr:md:-ml-48 ">
          <Link
            className="text-blue w-full my-3"
            href={`/news?type=${item?.type}`}
          >
            {item?.type}
          </Link>
          <h3 className="font-bold mb-3 w-full">{item?.title}</h3>
          {/* <p className='mb-3 lines seven'>{item?.text}</p> */}
          <div
            className="mb-3 lines seven"
            dangerouslySetInnerHTML={{ __html: item?.brief }}
          />
          <p className="text-blue w-full mb-3">
            <Duration locale={locale} time={item?.created_at} />
          </p>
          <div className="flex rtl:justify-end ltr:justify-start w-full mb-4">
            <Button
              className="text-white border-blue"
              href={`/${locale}/news/${item?.id}/${item?.title
                ?.replace(/\s+/g, "-")
                .toLowerCase()}`}
              text={t("Read More")}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
