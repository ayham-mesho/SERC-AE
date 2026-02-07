"use client";

import React from "react";
import Nav from "./Nav";
import Footer from "./Footer";
import { useEffect } from "react";
import { useState } from "react";
import MobileNav from "./MobileNav";
import Bottomnav from "./BottomNav";
import Sidebar from "./Sidebar";

const Index = (props) => {
  const [width, setWidth] = useState();
  const [sidebar, setSidebar] = useState(false);

  //  Get screen Size
  useEffect(() => {
    if (typeof window !== undefined) {
      setWidth(window.window.innerWidth);
    }
  }, []);
  return (
    <>
      {width > 768 ? (
        <Nav locale={props.locale} />
      ) : (
        <MobileNav locale={props.locale} openSidebar={() => setSidebar(true)} />
      )}
      {width < 768 && (
        <>
          {" "}
          <Bottomnav locale={props.locale} />{" "}
          <div
            className={`fixed z-[999999] transition-all duration-1000 ${
              sidebar
                ? "rtl:right-0 ltr:left-0"
                : "rtl:-right-[80rem] ltr:-left-[80rem]"
            }`}
          >
            <Sidebar
              locale={props.locale}
              closeSidebar={() => setSidebar(false)}
            />
          </div>{" "}
        </>
      )}

      <main>{props.children}</main>
      <Footer locale={props.locale} />
    </>
  );
};

export default Index;
