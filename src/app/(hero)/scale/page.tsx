import React from "react";

import bg from "@/assets/3.png";
import Hero from "@/components/hero";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "scale",
};

export default function Page() {
  return <Hero imgUrl={bg} context="Professional Cloud Hosting" />;
}
