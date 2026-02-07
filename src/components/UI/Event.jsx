import Image from "next/image";
import React from "react";
import Link from "next/link";
const Event = (props) => {
  const { title, id, date, src } = props;
  return (
    <Link
      href={`/events/${id}/${title?.replace(/\s+/g, "-").toLowerCase()}`}
      className="event ltr:text-left rtl:text-right relative overflow-hidden cursor-pointer h-[30rem]"
    >
      <Image
        src={src}
        alt={title}
        width="600"
        height="600"
        className="w-full h-[30rem] object-cover"
        //    quality="80"
        loading="lazy"
      />
      <div className="absolute bottom-0 bg-gradient-to-t from-blue via-blue to-transparent  text-white px-4 pt-12 w-full">
        <div className="title font-bold text-[1.5rem] md:text-[2.5rem] pb-4">
          <h3>{title}</h3>
        </div>
        <div className="description relative overflow-hidden h-0 opacity-0 lines three">
          {/* <div className="" dangerouslySetInnerHTML={{ __html: description }} /> */}
          <h3 className="text-[2.5rem] font-bold"> {date?.split(" ")[0]} </h3>
        </div>
      </div>
    </Link>
  );
};

export default Event;
