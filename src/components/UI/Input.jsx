import { useTranslations } from "next-intl";
import React from "react";

const Input = (props) => {
  const {
    divClass,
    className,
    onFocus,
    alt,
    onChange,
    value,
    placeholder,
    type,
    id,
    name,
  } = props;
  const t = useTranslations("common");
  return (
    <div className={divClass}>
      <input
        className={`${className} w-full border border-[#E2E8F0] p-4 ltr:text-left rtl:text-right`}
        alt={alt}
        onChange={onChange}
        onFocus={onFocus}
        value={value}
        placeholder={t(`${placeholder}`)}
        type={type}
        name={name}
        id={id}
      />
    </div>
  );
};

export default Input;
