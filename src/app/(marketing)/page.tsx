import type { Metadata } from "next";
import HomeHero from "@/components/sections/home/home-hero";
import HomeJobsTicker from "@/components/sections/home/home-jobs-ticker";
import HomeRecruiterMarquee from "@/components/sections/home/home-recruiter-marquee";
import HomeIfesm from "@/components/sections/home/home-ifesm";
import HomeTrained from "@/components/sections/home/home-trained";
import HomeCourses from "@/components/sections/home/home-courses";
import HomeFacilities from "@/components/sections/home/home-facilities";
import HomeOutcomes from "@/components/sections/home/home-outcomes";
import HomePlacements from "@/components/sections/home/home-placements";
import HomeProcess from "@/components/sections/home/home-process";
import HomeCentersMap from "@/components/sections/home/home-centers-map";
import HomeFeaturedNews from "@/components/sections/home/home-featured-news";
import HomeUpdatesTabs from "@/components/sections/home/home-updates-tabs";
import HomeBlogMarquee from "@/components/sections/home/home-blog-marquee";
import HomeTestimonials from "@/components/sections/home/home-testimonials";
import HomeFaq from "@/components/sections/home/home-faq";
import HomePopularSearches from "@/components/sections/home/home-popular-searches";
import HomeApplyCta from "@/components/sections/home/home-apply-cta";
import HomeAnimations from "@/components/sections/home/home-animations";
import { SITE } from "@/lib/data/site-constants";
import { EnquirySection } from "@/components/sections/enquiry-section";

export const metadata: Metadata = {
  title: "National Institute of Fire and Safety (NIFS) — India",
  description:
    `NIFS India — NSDC approved, ISO certified fire & industrial safety institute. 65+ centres across 20 states & UTs, ${SITE.studentsPlaced} alumni.`,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeJobsTicker />
      <HomeRecruiterMarquee />
      <HomeIfesm />
      <HomeTrained />
      <HomeCourses />
      <HomeFacilities />
      <HomeOutcomes />
      <HomePlacements />
      <HomeProcess />
      <HomeCentersMap />
      <HomeFeaturedNews />
      <HomeUpdatesTabs />
      <HomeBlogMarquee />
      <HomeTestimonials />
      <HomeFaq />
      <HomePopularSearches />
      <EnquirySection />
      <HomeApplyCta />
      <HomeAnimations />
    </>
  );
}
