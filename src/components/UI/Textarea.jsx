import { useTranslations } from "next-intl";
import React from "react";

const Textarea = (props) => {
  const {
    divClass,
    className,
    alt,
    onChange,
    value,
    placeholder,
    name,
    id,
    onFocus,
  } = props;
  const t = useTranslations("common");
  return (
    <div className={divClass}>
      <textarea
        className={`${className} w-full border border-[#E2E8F0] p-4`}
        alt={alt}
        onChange={onChange}
        onFocus={onFocus}
        value={value}
        name={name}
        id={id}
        placeholder={t(`${placeholder}`)}
        cols="30"
        rows="6"
      ></textarea>
    </div>
  );
};

export default Textarea;
