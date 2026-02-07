"use client";

import React, { useEffect, useState } from "react";
import Button from "../UI/Button";
import Image from "next/image";
import { useTranslations } from "next-intl";
import Link from "next/link";
import {
  FacebookShareButton,
  FacebookIcon,
  TwitterIcon,
  WhatsappIcon,
  TwitterShareButton,
  WhatsappShareButton,
} from "react-share";
import { usePathname } from "next/navigation";
import Copy from "@/icons/Copy";
import alert from "@/Helper/alert";
import Duration from "@/Helper/duration";
import { WEBSITE_URL } from "@/Helper/Config";

const HorizontalCard = (props) => {
  const { item, locale } = props;
  const t = useTranslations("common");
  const path = usePathname();
  const [url, setUrl] = useState();

  useEffect(() => {
    setUrl(
      `${WEBSITE_URL}/${path?.locale}/news/${item.id}/${item.title
        ?.replace(/\s+/g, "-")
        .toLowerCase()}`
    );
  }, [path]);
  const textToCopy = url;
  const handleCopyClick = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      alert({
        title: `${t("The text has been copied, you can share it.")}`,
        text: `${t("It's Done")}`,
        icon: "success",
        confirmButton: `${t("Ok")}`,
      });
    } catch (err) {
      console.error("Unable to copy text to clipboard", err);
      alert({
        title: `${t("Unable to copy text to clipboard")}`,
        text: `${t("OOPS")}`,
        icon: "info",
        confirmButton: `${t("Ok")}`,
      });
    }
  };
  return (
    <section className="w-1/2 md:w-full p-4 md:p-0 flex items-center justify-center flex-wrap h-[43rem] md:h-[30rem] relative overflow-hidden mb-4">
      <Link
        href={`/${locale}/news/${item.id}/${item.title
          ?.replace(/\s+/g, "-")
          .toLowerCase()}`}
        className="flex h-[20rem] md:h-[25rem] w-full md:w-4/12 "
      >
        <Image
          src={item.image}
          width={200}
          height={200}
          // quality={100}
          loading="lazy"
          alt={item.title}
          className="w-full h-full object-cover"
        />
      </Link>
      <div className="w-full md:w-8/12 ltr:pl-4 rtl:pr-4">
        <div className="w-full flex items-center justify-between flex-wrap mb-4">
          <span className="text-blue italic "> {item.type} </span>
          <div className="flex justify-end flex-wrap w-full md:w-10/12 mx-auto">
            <FacebookShareButton url={url}>
              <FacebookIcon className="w-8 md:w-12 h-8 md:h-12 mx-2 rounded-full " />
            </FacebookShareButton>
            <TwitterShareButton url={url}>
              <TwitterIcon className="w-8 md:w-12 h-8 md:h-12 mx-2 rounded-full " />
            </TwitterShareButton>
            <WhatsappShareButton url={url}>
              <WhatsappIcon className="w-8 md:w-12 h-8 md:h-12 mx-2 rounded-full " />
            </WhatsappShareButton>
            <div
              onClick={handleCopyClick}
              className="w-8 md:w-12 h-8 md:h-12 cursor-pointer rounded-full bg-mainColor flex items-center justify-center"
            >
              <Copy fill="#fff" />
            </div>
          </div>
        </div>
        <Link
          href={`/${locale}/news/${item.id}/${item.title
            ?.replace(/\s+/g, "-")
            .toLowerCase()}`}
          className="flex items-start justify-start flex-wrap"
        >
          <h3 className="font-black text-[1.5rem] md:text-[2rem] my-1 lines">
            {item.title}
          </h3>
          {/* <p className='my-1 text-[1.7rem] leading-[2] lines two'>{item.text}</p>  */}
          <div
            className="lines two text-[1.2rem] md:text-[1.5rem]"
            dangerouslySetInnerHTML={{ __html: item.brief }}
          />
          <p className="text-blue italic my-1 text-[1.2rem] md:text-[1.5rem]">
            {" "}
            <Duration locale={locale} time={item.created_at} />{" "}
          </p>
        </Link>
        <div className="mt-8">
          <Button
            href={`/${locale}/news/${item.id}/${item.title
              ?.replace(/\s+/g, "-")
              .toLowerCase()}`}
            className="text-white mt-8"
            text={t("Read More")}
          ></Button>
        </div>
      </div>
    </section>
  );
};

export default HorizontalCard;
