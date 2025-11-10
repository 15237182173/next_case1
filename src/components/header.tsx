"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const rightTags = [
    {
      name: "Performance",
      path: "/performance",
    },
    {
      name: "Reliability",
      path: "/reliability",
    },
    {
      name: "Scale",
      path: "/scale",
    },
  ];
  const pathname = usePathname();

  // const accessLink = ["/", "/performance", "/reliability", "/scale"];

  // if (!accessLink.includes(pathname)) null;
  return (
    <>
      <div className="absolute w-full z-10">
        <div className="flex justify-between items-center px-40 mt-7">
          <div className="cursor-pointer">
            <Link href={"/"} className="font-bold text-white">
              首页
            </Link>
          </div>
          <div className="flex justify-between items-center gap-10">
            {rightTags.map((item) => (
              //
              <div className="cursor-pointer" key={item.name}>
                <Link
                  href={item.path}
                  className={
                    pathname == item.path ? "text-purple-500" : "text-white"
                  }
                >
                  {item.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
