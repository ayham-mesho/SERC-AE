"use client";

import { useEffect, useState } from "react";
import filter from "@/images/setting.png";
import { usePathname } from "next/navigation";
import Title from "@/components/UI/Title";
import Image from "next/image";
import { config } from "@/Helper/Config";
import HorizontalCard from "@/components/UI/HorizontalCard";
import axios from "axios";
import { useTranslations } from "next-intl";

const Index = ({ data, locale }) => {
  const t = useTranslations("common");
  const path = usePathname();
  const [dataFilter, setDataFilter] = useState([]);
  const [isFilter, setIsFilter] = useState(false);
  const [isType, setType] = useState();

  const [query, setQuery] = useState();
  useEffect(() => {
    const type = path?.query?.type || "";
    setType(type);
    setQuery(type);
  }, [path]);
  const headers = { ...config, "Accept-Language": locale };

  useEffect(() => {
    if (query?.length > 3) {
      axios
        .get(BASE_URL + `news?search=${query}`, { headers })
        .then((response) => {
          const data = response.data.data.news.data;
          setDataFilter(data);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  }, [query, isType]);
  return (
    <div className="w-full md:w-9/12">
      <div className="w-full flex items-center justify-between flex-wrap">
        <div className="w-full md:w-1/2">
          <Title title={t("All News")} />
        </div>
        {/* Filtter News Commponet */}
        <div className="w-full md:w-1/2 flex items-center justify-end gap-4 px-4 md:px-0">
          <div
            className={`${
              isFilter ? "w-full md:w-3/4" : "w-0"
            } transition-all duration-1000 relative overflow-hidden`}
          >
            <input
              onChange={(e) => setQuery(e.target.value)}
              type="text"
              placeholder={t("Search by Name, Type or Month")}
              className="border p-2 py-3 w-full"
            />
          </div>
          <button onClick={() => setIsFilter(!isFilter)} className="">
            <Image
              src={filter}
              width="40"
              height={40}
              alt="SERC"
              loading="lazy"
              className="cursor-pointer"
            />
          </button>
        </div>
      </div>
      <div className="w-full mt-8 row flex items-start justify-start flex-wrap">
        {query?.length > 3 ? (
          <>
            {dataFilter?.map((item) => (
              <HorizontalCard locale={locale} key={item?.id} item={item} />
            ))}
          </>
        ) : (
          <>
            {data?.news?.data?.map((item) => (
              <HorizontalCard locale={locale} key={item?.id} item={item} />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default Index;
