import Image from "next/image";
import Link from "next/link";
import React from "react";
import Duration from "@/Helper/duration";

const TrendingPosts = (props) => {
  const { locale, item } = props;
  return (
    <Link
      href={`/${locale}/news/${item?.id}/${item?.title
        ?.replace(/\s+/g, "-")
        .toLowerCase()}}`}
      className="relative overflow-hidden border-b border-white mt-6"
    >
      <div className="h-[20rem] relative overflow-hidden">
        <Image
          src={item?.image}
          width={400}
          height={400}
          loading="lazy"
          alt={item?.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="py-4 px-4 bg-[#f8f8f8]">
        <h3 className="font-bold lines two text-[1.8rem] mb-4">
          {item?.title}
        </h3>
        <div className="flex w-full justify-between text-blue">
          <i>
            <Duration locale={locale} time={item?.created_at} />{" "}
          </i>
        </div>
      </div>
    </Link>
  );
};

export default TrendingPosts;
