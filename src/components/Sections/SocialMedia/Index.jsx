"use client";

import React from "react";
import Title from "../../UI/Title";
import { InstagramEmbed, TwitterEmbed } from "react-social-media-embed";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import ScrollToPlugin from "gsap/dist/ScrollToPlugin";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const Index = (props) => {
  const { title } = props;
  const socialSection = useRef(null);
  useGSAP(() => {
    const socialElement = socialSection.current;
    gsap.from(socialElement, {
      scrollTrigger: {
        trigger: socialElement,
        scrub: true,
        start: "top bottom",
        end: "top 50%",
      },
      // x: 500,
      y: 100,
      scale: 0.9,
      duration: 3,
      // opacity: 0.5,
      transformOrigin: "center center",
      ease: "none",
    });
    gsap.to(socialElement, {
      scrollTrigger: {
        trigger: socialElement,
        scrub: true,
        start: "top bottom",
        end: "top 50%",
      },
      // x: 0,
      y: 0,
      scale: 1,
      duration: 3,
      // opacity: 1,
      transformOrigin: "center center",
      ease: "none",
    });
  }, []);
  return (
    <section className="mt-12 md:mt-24" ref={socialSection}>
      <div className="container mx-auto">
        <Title className="justify-center capitalize pl-7 mb-12" title={title} />
        <div className="flex flex-wrap jus-center items-center">
          <div className="w-full md:w-1/2 lg:w-1/3 p-4 relative overflow-hidden">
            <TwitterEmbed
              url="https://twitter.com/serc_uae/status/1388247449970507777"
              width={"100%"}
            />
          </div>
          <div className="w-full md:w-1/2 lg:w-1/3 p-4 relative overflow-hidden">
            <iframe
              style={{ borderRadius: "15px", border: " 1px solid #ccc" }}
              src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fserc.uae%2Fposts%2Fpfbid0xvmHR4uM5kMZhk4ueDLjujAnBhW9bMaQHE9kxMiiUw1Ra9C2CUhY3YEJvprzvf98l&show_text=true&width=500"
              width="500"
              height="580"
              frameBorder="0"
              allowFullScreen={true}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            ></iframe>
            {/* <iframe src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Falshaqabofficial%2F&amp;tabs=timeline&amp;width=360&amp;height=500&amp;small_header=false&amp;adapt_container_width=true&amp;width=440&amp;hide_cover=false&amp;show_facepile=true&amp;appId" width="440" height="500" style="border:none;overflow:hidden" scrolling="no" frameBorder="0" allowFullScreen={true} allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe> */}
          </div>
          <div className="w-full md:w-1/2 lg:w-1/3 p-4 relative overflow-hidden">
            <InstagramEmbed
              style={{ borderRadius: "15px", border: " 1px solid #ccc" }}
              url="https://www.instagram.com/p/CxQyLfGyHfq/?hl=ar"
              width={"100%"}
              height={580}
              className="rounded-xl relative overflow-hidden"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Index;
