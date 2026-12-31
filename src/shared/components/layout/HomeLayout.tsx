"use client";
import { ReactNode } from "react";
import Navbar from "../navbar/Navbar";
import StarsBackground from "@/shared/components/atoms/StarsBackground";
import ScrollToTop from "@/shared/components/ScrollToTop";
import SocialMedia from "@/shared/components/SocialMedia";
import SplashScreen from "../atoms/SplashScreen";

interface Props {
  children: ReactNode;
}

export default function HomeLayout({ children }: Props) {
  return (
    <>
      <SplashScreen />
      <StarsBackground />
      <Navbar />
      {children}
      <SocialMedia />
      <ScrollToTop />
    </>
  );
}
