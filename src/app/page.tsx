"use client";

import { Hero } from "@/components/sections/hero";
import { Philosophy } from "@/components/sections/philosophy";
import { ProductShowcase } from "@/components/sections/product-showcase";
import { FutureLab } from "@/components/sections/future-lab";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Philosophy />
      <ProductShowcase />
      <FutureLab />
    </div>
  );
}
