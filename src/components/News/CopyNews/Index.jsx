"use client";

import { useEffect, useState } from "react";
import { WEBSITE_URL } from "@/Helper/Config";
import {
  FacebookShareButton,
  FacebookIcon,
  TwitterIcon,
  WhatsappIcon,
  TwitterShareButton,
  WhatsappShareButton,
} from "react-share";
import alert from "@/Helper/alert";
import Copy from "@/icons/Copy";
import { useTranslations } from "next-intl";

const Index = ({ id, locale }) => {
  const t = useTranslations("common");

  const [url, setUrl] = useState();

  const currentUrl = id;

  useEffect(() => {
    setUrl(`${WEBSITE_URL}/${locale}/news/${currentUrl[0]}/${currentUrl[1]}`);
  }, [id]);
  const textToCopy = url;
  const handleCopyClick = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      alert({
        title: `${t("The text has been copied, you can share it.")}`,
        text: `${t("It's Done")}`,
        icon: "success",
        confirmButton: `${t("OK")}`,
      });
    } catch (err) {
      console.error("Unable to copy text to clipboard", err);
      alert({
        title: `${t("Unable to copy text to clipboard")}`,
        text: `${t("OOPS")}`,
        icon: "info",
        confirmButton: `${t("OK")}`,
      });
    }
  };
  return (
    <div className="flex items-center justify-start flex-wrap md:w-10/12 mx-auto">
      <b className="text-gray-500 mr-3">{t("Share with")} </b>
      <FacebookShareButton url={url}>
        <FacebookIcon className="w-12 h-12 mx-2 rounded-full " />
      </FacebookShareButton>
      <TwitterShareButton url={url}>
        <TwitterIcon className="w-12 h-12 mx-2 rounded-full " />
      </TwitterShareButton>
      <WhatsappShareButton url={url}>
        <WhatsappIcon className="w-12 h-12 mx-2 rounded-full " />
      </WhatsappShareButton>
      <div
        onClick={handleCopyClick}
        className="w-12 h-12 cursor-pointer rounded-full bg-mainColor flex items-center justify-center"
      >
        <Copy fill="#fff" />
      </div>
    </div>
  );
};

export default Index;
