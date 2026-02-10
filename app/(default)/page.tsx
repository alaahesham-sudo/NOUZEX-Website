export const metadata = {
  title: "Home - NOUZEX | Where Minds Meet Opportunity",
  description: "Pure talent acquisition powered by AI. We connect the right minds with the right opportunities—fast, intelligent, and globally.",
};

import Hero from "@/components/hero-home";
import Statistics from "@/components/statistics";
import TeamGallery from "@/components/team-gallery";
import Clients from "@/components/clients";
import Cta from "@/components/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Statistics />
      <TeamGallery />
      <Clients />
      <Cta />
    </>
  );
}