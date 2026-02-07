"use client";

import { useEffect, useState } from "react";
import YouTube from "react-youtube";

const Index = ({ res }) => {
  const [video, setVideo] = useState();

  const opts = {
    height: "500",
    width: "100%",
    playerVars: {
      // Add any additional parameters as needed
      autoplay: 0,
    },
  };

  useEffect(() => {
    const youtubeUrl = res?.youtube_live;

    // Extract video ID using regular expression
    const match = youtubeUrl?.match(
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );

    // Check if there is a match
    if (match && match[1]) {
      const videoId = match[1];
      setVideo(videoId);
    } else {
      console.error("Invalid YouTube URL");
    }
  }, []);

  return (
    <div className="w-full md:w-9/12">
      {res?.youtube_live && <YouTube videoId={video} opts={opts} />}
      {res?.content && (
        <div
          className="text-[1.7rem] mt-12 leading-[2]"
          dangerouslySetInnerHTML={{ __html: res?.content }}
        />
      )}
    </div>
  );
};

export default Index;
