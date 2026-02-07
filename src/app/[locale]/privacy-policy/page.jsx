import { getTranslations } from "next-intl/server";
import React from "react";
import { BASE_URL, config } from "@/Helper/Config";
import axios from "axios";
import Image from "next/image";

async function getPrivacyPolicyData({ locale }) {
  const apiUrl = BASE_URL + "contents"; // Path to your API route

  const headers = { ...config, "Accept-Language": locale };
  try {
    // if fetching data
    const response = await axios.get(apiUrl, { headers });
    const data = response.data.data;
    return data;
  } catch (error) {
    // if fetching error
    console.error("Error fetching data:", error);
    return { data: null };
  }
}

export async function generateMetadata({ params: { locale } }) {
  const data = await getPrivacyPolicyData({ locale });
  const res = data.privacy_policy;
  return {
    title: locale === "en" ? "Privacy policy" : "سياسة الخصوصية",
    description: res?.content,
  };
}

const Index = async ({ params: { locale } }) => {
  const data = await getPrivacyPolicyData({ locale });
  const t = await getTranslations("common");
  const res = data.privacy_policy;

  return (
    <div>
      <div
        id="eventsId"
        className="min-h-[50vh] pt-[13.5rem] flex items-start justify-center flex-wrap"
      >
        {res?.image && (
          <div className=" w-full relative overflow-hidden">
            <Image
              src={res?.image}
              width={500}
              height={600}
              alt={t("Privacy policy")}
              // quality={100}
              className="w-auto h-auto mx-auto max-h-[30rem]"
              loading="lazy"
            />
          </div>
        )}
        <div className="container mx-auto">
          <div className="w-full mt-12 row flex-wrap flex items-center justify-center">
            <h3 className="w-full font-bold text-[3rem] text-center">
              {t("Privacy policy")}
            </h3>
            <div
              className="text-[1.7rem] mt-12 leading-[2]"
              dangerouslySetInnerHTML={{ __html: res?.content }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
