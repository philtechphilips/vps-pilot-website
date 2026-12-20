import { FeatureCards, Faq, Hero, Install, Numbers, Product, Security, Stack, WhatIs } from "@/components/landing/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stack />
      <WhatIs />
      <FeatureCards />
      <Product />
      <Security />
      <Install />
      <Numbers />
      <Faq />
    </>
  );
}
