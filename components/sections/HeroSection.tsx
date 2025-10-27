"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Package, Skull } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-bg-dark via-bg-darker to-bg-dark" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-primary/30 rounded-full blur-[100px] animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-bright/20 rounded-full blur-[100px] animate-float" style={{ animationDelay: "1s" }} />
        </div>
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(#4dd4d4 1px, transparent 1px), linear-gradient(90deg, #4dd4d4 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="animate-fade-in-up">
          {/* Logo/Brand */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="relative">
              <Skull className="w-16 h-16 text-cyan-primary animate-float" />
              <div className="absolute inset-0 blur-2xl bg-cyan-primary/40" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
              Ghoustly <span className="gradient-text">3D</span>
            </h1>
          </div>

          {/* Main Headline */}
          <div className="mb-6">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase mb-2">
              <span className="text-white">Stylized</span>{" "}
              <span className="gradient-text">Realism</span>
            </h2>
            <h3 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase gradient-text">
              3D Modeling
            </h3>
          </div>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-text-gray max-w-3xl mx-auto mb-10 leading-relaxed">
            <span className="text-white font-semibold">Characters · Creatures · Weapons</span>{" "}
            — clean topology, hand-painted or PBR, game-ready rigs.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" className="text-lg px-8 py-6 h-auto">
              <Play className="w-5 h-5" />
              View Reel
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 h-auto">
              <Package className="w-5 h-5" />
              Packages
            </Button>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              Low/Mid Poly
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              Hand-Painted / PBR
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              IK Rigging
            </Badge>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cyan-primary rounded-full p-1">
          <div className="w-1.5 h-3 bg-cyan-primary rounded-full mx-auto animate-float" />
        </div>
      </div>
    </section>
  );
}
