import { useTranslations } from "next-intl";
import Head from "next/head";
import React from "react";
import { serverSideTranslations } from "next-intl/serverSideTranslations";
import nextI18nextConfig from "../../next-intl.config";

const Index = () => {
  const t = useTranslations("common");

  return (
    <>
      <Head>
        <title> {t("Page not found")} </title>
      </Head>
      <div className="flex items-center justify-center flex-wrap h-[50vh] relative overflow-hidden mt-48">
        <h1 className="text-[28rem] ltr:xl:text-[20rem] text-[#E4E4E4] font-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10">
          404
        </h1>
        <div className="lg:mt-96">Not Found</div>
      </div>
    </>
  );
};

export default Index;

export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale, ["common"], nextI18nextConfig)),
  },
});
