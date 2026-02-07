import { useTranslations } from "next-intl";
import Title from "../../UI/Title";
import Input from "../../UI/Input";
import Textarea from "../../UI/Textarea";
import { useState } from "react";
import Facebook from "@/icons/Facebook";
import Twitter from "@/icons/Twitter";
import Instagram from "@/icons/Instagram";
import Whatsapp from "@/icons/Whatsapp";
import Link from "next/link";
import Image from "next/image";
import logo from "@/images/white-logo.png";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import ScrollToPlugin from "gsap/dist/ScrollToPlugin";
import { useRef, useEffect } from "react";
import Button from "../../UI/Button";
import { usePathname } from "next/navigation";
import { BASE_URL, config } from "../../../Helper/Config";
import alert from "../../../Helper/alert";

import axios from "axios";
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const Index = ({ locale }) => {
  const t = useTranslations("common");

  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const footerSection = useRef(null);
  const [isData, setData] = useState();
  const path = usePathname();
  const [nameFError, setFNameError] = useState(false);
  const [nameLError, setLNameError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [messageError, setMessageError] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      const res = localStorage.getItem("data");
      if (res) {
        const data = JSON.parse(res);
        setData(data);
      }
    }
  }, []);

  const handleContact = () => {
    if (!fname && !fname.length < 2) {
      setFNameError(true);
      return;
    }
    if (!lname && !lname.length < 2) {
      setLNameError(true);
      return;
    }
    if (!phone && !phone.length < 5) {
      setPhoneError(true);
      return;
    }
    if (!email || !email.includes("@")) {
      setEmailError(true);
      return;
    }
    if (!message) {
      setMessageError(true);
      return;
    }
    setIsLoading(true);
    axios
      .post(
        BASE_URL + "contact-messages",
        {
          first_name: fname,
          last_name: lname,
          phone: phone,
          email: email,
          message: message,
        },
        config
      )
      .then(({ _response }) => {
        setFname("");
        setLname("");
        setPhone("");
        setEmail("");
        setMessage("");
        setIsLoading(false);
        alert({
          title: `${t("Message is sent")}`,
          confirmButton: `${t("Ok")}`,
          icon: "success",
          width: 600,
        });
      })
      .catch(({ _error }) => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    const footerElement = footerSection.current;
    gsap.from(footerElement, {
      scrollTrigger: {
        trigger: footerElement,
        scrub: true,
        start: "top bottom",
        end: "top 70%",
      },
      x: -100,
      // y: 200,
      duration: 3,
      // opacity: 0.5,
      transformOrigin: "right center",
      ease: "none",
    });
    gsap.to(footerElement, {
      scrollTrigger: {
        trigger: footerElement,
        scrub: true,
        start: "top bottom",
        end: "top 70%",
      },
      x: 0,
      // y: 0,
      duration: 3,
      // opacity: 1,
      transformOrigin: "right center",
      ease: "none",
    });
  }, []);

  return (
    <footer className="mt-24 pb-[7rem] md:pb-0 relative z-10 overflow-hidden">
      <div className="container mx-auto">
        {/* Contact Forem and Map and Social media */}
        <div className="w-full lg:w-10/12 mx-auto shadow-xl bg-white p-4 xl:p-8 mt-12">
          <div className="row flex items-center justify-center flex-wrap">
            <div className="w-full md:w-7/12 py-12">
              <Title title={t("Contact us")} className="pl-8" />
              <div className="flex items-center justify-center flex-wrap ltr:border-r rtl:border-l ltr:md:pr-32 rtl:md:pl-32">
                <Input
                  onFocus={() => setFNameError(false)}
                  className={`${nameFError && "border-red-600"}`}
                  divClass="w-full md:w-1/2 p-2"
                  alt=""
                  value={fname}
                  onChange={(e) => setFname(e.target.value)}
                  name={t("First Name")}
                  placeholder={t("First Name")}
                  type="text"
                  id=""
                />
                <Input
                  onFocus={() => setLNameError(false)}
                  className={`${nameLError && "border-red-600"}`}
                  divClass="w-full md:w-1/2 p-2"
                  alt=""
                  value={lname}
                  onChange={(e) => setLname(e.target.value)}
                  name={t("Last Name")}
                  placeholder={t("Last Name")}
                  type="text"
                  id=""
                />
                <Input
                  onFocus={() => setPhoneError(false)}
                  className={`${phoneError && "border-red-600"}`}
                  divClass="w-full md:w-1/2 p-2"
                  alt=""
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  name={t("Phone")}
                  placeholder={t("Phone")}
                  type="tel"
                  id=""
                />
                <Input
                  onFocus={() => setEmailError(false)}
                  className={`${emailError && "border-red-600"}`}
                  divClass="w-full md:w-1/2 p-2"
                  alt=""
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  name={t("Email")}
                  placeholder={t("Email")}
                  type="email"
                  id=""
                />
                <Textarea
                  onFocus={() => setMessageError(false)}
                  className={`${messageError && "border-red-600"}`}
                  divClass="w-full p-2"
                  alt=""
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  name={t("Message")}
                  placeholder={t("Message")}
                  type="text"
                  id=""
                />
                <div className="flex justify-end items-center flex-wrap w-full mx-2">
                  <Button
                    onClick={handleContact}
                    type="button"
                    className={`text-white ${isLoading && "cursor-pointer"}`}
                    disabled={isLoading}
                    text={
                      isLoading ? <>{t("Loading . . .")}</> : <>{t("Send")}</>
                    }
                  />
                </div>
              </div>
            </div>
            <div className="w-full md:w-5/12">
              <ul className="flex items-center justify-between flex-wrap md:text-[1.6rem] lg:text-[1.8rem]  rtl:md:pr-16 ltr:md:pl-16  rtl:lg:pr-32 ltr:lg:pl-32 xl:w-10/12 ltr:ml-0 rtl:mr-0">
                <li className="w-full flex items-center justify-between mb-8">
                  {" "}
                  <span>{t("Administration")}</span>{" "}
                  <a
                    className="text-blue font-medium"
                    href={isData?.adminstration_phone}
                  >
                    {isData?.adminstration_phone}
                  </a>{" "}
                </li>
                <li className="w-full flex items-center justify-between mb-8">
                  {" "}
                  <span>{t("Riding school")}</span>{" "}
                  <a
                    className="text-blue font-medium"
                    href={isData?.riding_school_phone}
                  >
                    {isData?.riding_school_phone}
                  </a>{" "}
                </li>
                <li className="w-full flex items-center justify-between mb-8">
                  {" "}
                  <span>{t("Email")}</span>{" "}
                  <a
                    className="text-blue font-medium"
                    href={`mailto:${isData?.email}`}
                  >
                    {isData?.email}
                  </a>{" "}
                </li>
                <li className="w-full flex items-center justify-between mb-8">
                  {" "}
                  <span>{t("Social media")}</span>
                  <div className="flex items-center justify-center flex-wrap gap-3">
                    <a href={isData?.facebook} target="_blank">
                      <Facebook />
                    </a>
                    <a href={isData?.twitter} target="_blank">
                      <Twitter />
                    </a>
                    <a href={isData?.instagram} target="_blank">
                      <Instagram />
                    </a>
                    <a
                      href={`https://api.whatsapp.com/send?phone=97165311188`}
                      target="_blank"
                    >
                      <Whatsapp />
                    </a>
                  </div>
                </li>
              </ul>
            </div>
            <div className="w-full">
              <iframe
                width="100%"
                height="250"
                frameBorder="0"
                scrolling="no"
                margineight="0"
                marginWidth="0"
                src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=SHARJAH%20EQUESTRIAN%20RACING%20CLUB+(SHARJAH%20EQUESTRIAN%20RACING%20CLUB)&amp;t=&amp;z=13&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
              >
                {" "}
              </iframe>
            </div>
          </div>
        </div>

        {/* Logo */}
        <div className="w-full">
          <Link href={`/${locale}`}>
            <Image
              src={logo}
              width={200}
              height={200}
              alt="SERC"
              loading="lazy"
              className="mx-auto my-8"
            />
          </Link>
        </div>

        {/* Links */}
        <nav className="w-full text-white flex items-center justify-center md:justify-between flex-wrap gap-8 md:gap-2 px-8 md:px-2 py-8 pb-12 text-[1.7rem]">
          <Link
            href={`/${locale}`}
            name="link"
            className={`py-4 ${path === `/${locale}` && "font-bold"}`}
          >
            {t("Home")}{" "}
          </Link>
          <Link
            href={`/${locale}/about-us`}
            name="link"
            className={`py-4 ${path === `/${locale}/about-us` && "font-bold"}`}
          >
            {t("About Us")}{" "}
          </Link>
          {/* <Link href="/disciplines/flat-race" className={`${path.includes('/flat-race') && 'font-bold'}`}>{t('Flat race')}</Link> */}
          {/* <Link href="/disciplines/arabian-show" className={`${path.includes('/arabian-show') && 'font-bold'}`}>{t('Arabian show')}</Link> */}
          {/* <Link href="/disciplines/show-jumping" className={`${path.includes('/show-jumping') && 'font-bold'}`}>{t('Show Jumping')}</Link> */}
          {/* <Link href='/services' name='link' className={`py-4 ${path === '/services' && 'font-bold'}`}>{t('Services')} </Link> */}
          <Link
            href={`/${locale}/riding-school`}
            name="link"
            className={`py-4 ${
              path?.includes(`/${locale}/riding-school`) && "font-bold"
            }`}
          >
            {t("Riding School")}{" "}
          </Link>
          <Link
            href={`/${locale}/gallery`}
            name="link"
            className={`py-4 ${path === `/${locale}/gallery` && "font-bold"}`}
          >
            {t("Gallery")}{" "}
          </Link>
          <Link
            href={`/${locale}/contact-us`}
            name="link"
            className={`py-4 ${
              path === `/${locale}/contact-us` && "font-bold"
            }`}
          >
            {t("Contact Us")}{" "}
          </Link>
          <Link
            href={`/${locale}/privacy-policy`}
            name="link"
            className={`py-4 ${
              path === `/${locale}/privacy-policy` && "font-bold"
            }`}
          >
            {t("Privacy Policy")}{" "}
          </Link>
          <Link
            href={`/${locale}/terms-and-conditions`}
            name="link"
            className={`py-4 ${
              path === `/${locale}/terms-and-conditions` && "font-bold"
            }`}
          >
            {t("Terms and Conditions")}{" "}
          </Link>
        </nav>
      </div>
      <div className="copyright bg-white w-full flex items-center justify-center py-8">
        <p className="text-center px-4">
          {t("All copyrights reserved by SERC")} {new Date().getFullYear()}{" "}
          {t("Powered by")}{" "}
          <a
            href="https://brainclickads.com"
            target="_blank"
            className="font-bold"
          >
            {t("Brainclick")}
          </a>{" "}
        </p>
      </div>
      {/* blue background */}
      <div className="absolute bg-blue -z-10 w-full h-1/2 bottom-12 left-1/2 -translate-x-1/2" />
    </footer>
  );
};

export default Index;
