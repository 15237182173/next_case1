import Image from "next/image";
import Hero from "@/components/hero";
import bg from "@/assets/1.png";

export default function Home() {
  return <Hero imgUrl={bg} context="Welcome to our website" />;
}
