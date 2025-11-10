import React from "react";
import Image, { StaticImageData } from "next/image";

interface PropsData {
  imgUrl: StaticImageData;
  context: string;
}

export default function Hero(props: PropsData) {
  return (
    // style={{ backgroundImage: `url(${bg})` }}
    <>
      <div className="w-screen h-screen flex justify-center items-center relative">
        <div className="absolute inset-0 -z-10">
          <Image
            src={props.imgUrl}
            alt="背景"
            fill
            style={{ objectFit: "cover" }}
          />
          <div className="absolute  inset-0 bg-linear-to-r from-gray-950"></div>
        </div>
        <div className="flex">
          <h1 className="text-white text-4xl">{props.context}</h1>
        </div>
      </div>
    </>
  );
}
