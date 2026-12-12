import type { Metadata } from "next";
import "@/styles/support-page.css";
import GradientDivider from "@/components/GradientDivider";
import WhySupport from "@/components/support/WhySupport";
import HowToSupport from "@/components/support/HowToSupport";
import SupportTiers from "@/components/support/SupportTiers";

export const metadata: Metadata = {
  title: "Support Us — SoCal Alliance Robotics",
};

const Support = () => (
  <main>
    <WhySupport />
    <div className="gradient-bar separator" />
    <GradientDivider />
    <HowToSupport />
    <GradientDivider />
    <SupportTiers />
  </main>
);

export default Support;
