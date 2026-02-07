import React from "react";

export async function generateMetadata({ params: { locale } }) {
  return {
    title: locale === "en" ? "Contact Us" : "تواصل معنا",
  };
}

const Index = () => {
  return <></>;
};

export default Index;
