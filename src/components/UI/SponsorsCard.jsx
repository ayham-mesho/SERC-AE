import Image from "next/image";
import React from "react";

const SponsorsCard = (props) => {
  const { src } = props;
  return (
    <div className="h-[14rem] relative md:overflow-hidden md:p-8 flex items-center justify-center flex-wrap">
      <Image
        src={src}
        className="img w-3/4 h-auto"
        loading="lazy"
        alt={"Another image description"}
        width={400}
        height={400}
      />
    </div>
  );
};

export default SponsorsCard;
