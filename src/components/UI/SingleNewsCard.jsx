import Image from "next/image";
import Link from "next/link";
import React from "react";
import Duration from "@/Helper/duration";

const SingleNewsCard = (props) => {
  const { item } = props;
  return (
    <Link
      href={`/news/${item?.id}/${item?.title
        ?.replace(/\s+/g, "-")
        .toLowerCase()}`}
      className="relative overflow-hidden"
    >
      <div className="h-[30rem] relative overflow-hidden">
        <Image
          src={item?.image}
          width={400}
          height={400}
          loading="lazy"
          alt={item?.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="py-4 px-4 bg-[#f8f8f8] rtl:text-right ltr:text-left">
        <h3 className="font-bold lines">{item?.title}</h3>
        <div
          className="text-[1.4rem] my-2 lines three"
          dangerouslySetInnerHTML={{ __html: item?.text }}
        />
        <div className="flex w-full justify-between text-blue">
          <i>{item?.type}</i>
          <i>
            {/* {item?.created_at} */}
            <Duration locale={locale} time={item?.created_at} />
          </i>
        </div>
      </div>
    </Link>
  );
};

export default SingleNewsCard;
