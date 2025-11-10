import React from "react";

import bg from "@/assets/2.png";
import Hero from "@/components/hero";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "reliability",
};

export default function Page() {
  return <Hero imgUrl={bg} context="Professional Cloud Hosting" />;
}
