import React from "react";

import bg from "@/assets/1.png";
import Hero from "@/components/hero";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "performance",
};

export default function Page() {
  return <Hero imgUrl={bg} context="Professional Cloud Hosting" />;
}
