"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import Image from "next/image";
import { use, useEffect, useRef } from "react";

const HeroSection = () => {
 const imageRef = useRef();

 useEffect(() => {
    const imageElement = imageRef.current;

    const handleScroll = () => {
        const scrollPosition = window.scrollY;
        const scrollThreshold = 100; 

        if (scrollPosition > scrollThreshold) {
            imageElement.classList.add("scrolled");

        } else {
            imageElement.classList.remove("scrolled");
        }
    };

    window.addEventListener("scroll", handleScroll);
    return () =>
        window.removeEventListener("scroll", handleScroll);
    
 },[]);
  
 return ( 
  <div className="pb-20 px-4">
<div className="container mx-auto text-center">
   <h1
  className="text-5xl md:text-8xl lg:text-[105px] pb-6 font-extrabold tracking-tighter
             bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600
             bg-clip-text text-transparent drop-shadow-lg
             animate-gradient-x bg-[length:200%_200%]"
>
  Manage Your Finances with Intelligence
</h1>



    <p className="text-xl text-gray-800 mb-8 max-w-2xl mx-auto">
        An AI-powered platform that simplifies your financial journey,
         providing personalized insights and recommendations to help you achieve your financial goals.
    </p>
<div>
    <Link href="/dashboard">
    <Button size="lg" className="px-8">Get Started</Button>
    </Link>
    </div>
    <div className="hero-image-wrapper">
        <div ref={imageRef} className="hero-image">
            <Image src="/banner.jpeg" 
            width={1200} 
            height={720} 
            alt="Dashboard priview" 
            className="rounded-lg shadow-2xl border mx-auto"
            priority/>
        </div>
    </div>
     </div>
  </div>
  )
};

export default HeroSection;