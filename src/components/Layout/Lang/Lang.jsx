import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import uae from "@/images/uae.png";
import en from "@/images/en.png";
import Image from "next/image";
import { useRouter } from "next/navigation";

const Lang = ({ locale }) => {
  const locales = ["ar", "en"];
  const router = useRouter();
  const handleClick = () => () => {
    router.push(locale === "ar" ? "/en" : "/ar");
  };
  console.log(locale);
  return (
    <>
      {locales?.map((l) => (
        <button key={l} onClick={handleClick()}>
          {l === "ar" ? (
            <p
              className={`tajawal  items-center justify-center gap-2 mr-8 ${
                locale === "ar" ? "hidden" : "flex"
              }`}
            >
              <Image
                className="rounded-lg relative w-16 sm:w-auto"
                src={uae}
                alt="عربي"
                width="30"
                height="15"
              />{" "}
              <span className="hidden md:flex"></span>
            </p>
          ) : (
            <p
              className={`montserrat  items-center justify-center gap-2 ${
                locale === "en" ? "hidden" : "flex"
              }`}
            >
              <span className="hidden md:flex"></span>{" "}
              <Image
                className="rounded-lg relative w-16 sm:w-auto"
                src={en}
                alt="English"
                width="30"
                height="15"
              />
            </p>
          )}
        </button>
      ))}
    </>
  );
};

export default Lang;
