import Image from "next/image";
import React from "react";

const GalleryCard = (props) => {
  const { src, blur, alt } = props;
  return (
    <div className="h-[20rem] md:h-[25rem] relative overflow-hidden">
      <Image
        className="h-full w-auto md:w-full object-cover"
        src={src}
        alt={alt}
        width={800}
        height={600}
        loading="lazy" // or "eager"
        //    quality={70}
        formats={["image/webp", "image/jpeg"]}
        unoptimized={false}
        placeholder={"empty"}
        blurDataURL={blur} // Optional blurred image
        onLoad={() => console.log("Image loaded")}
        onError={(e) => console.error("Error loading image", e)}
      />
    </div>
  );
};

export default GalleryCard;
