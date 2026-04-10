"use client"
import { NAVITEMS, ASKOFFER, BRANDNAME } from "@/common/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
export default function HeroSection() {

const [disPlayName , setDisplayName]=useState("");

useEffect(()=>{
    let i=0;
    const text=BRANDNAME;
    const interval=setInterval(()=>{
        setDisplayName(text.slice(0,i+1))
        i++;
        if(i===text.length){
            clearInterval(interval);
        }
    },100)
},[])
    
  return (
    <section
      id="home"
      className="relative flex h-screen w-full items-center justify-center"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1767298065144-47a5321ef12d?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        }}
      />

      {/* Dark Overlay — ensures text readability */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-white/75 md:text-sm">
          A Reliable Roof Operator
        </p>

        <h1 className="mb-8 text-5xl font-bold uppercase tracking-wider text-white md:text-7xl lg:text-8xl">
          {disPlayName}
        </h1>

        <Link
          href={NAVITEMS[2].href}
          className="rounded-sm bg-primary px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary-dark"
        >
          {ASKOFFER}
        </Link>
      </div>
    </section>
  );
}