"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    quote: "Delivered high-quality, stylized assets with clean topology. Exactly what our Roblox pipeline needed.",
    author: "tashkentdev",
    role: "Game Developer",
    rating: 5,
    avatar: "T",
  },
  {
    id: 2,
    quote: "Fast, communicative, and consistent. The character kitbash + weapon pass saved our sprint.",
    author: "Mor 1",
    role: "Lead Designer",
    rating: 5,
    avatar: "M",
  },
  {
    id: 3,
    quote: "Outstanding attention to detail and professional workflow. The models were optimized perfectly for our game.",
    author: "GameStudio_Pro",
    role: "Creative Director",
    rating: 5,
    avatar: "G",
  },
  {
    id: 4,
    quote: "Ghoustly exceeded expectations with stylized realism that perfectly matched our art direction. Highly recommended!",
    author: "PixelCraft",
    role: "Art Director",
    rating: 5,
    avatar: "P",
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-24 relative bg-bg-darker/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Title */}
          <h2 className="text-4xl md:text-5xl font-black uppercase text-center mb-12 gradient-text">
            What Clients Say
          </h2>

          {/* Testimonial Card */}
          <div className="relative">
            <Card className="text-center">
              <CardContent className="p-8 md:p-12">
                {/* Stars */}
                <div className="flex items-center justify-center gap-1 mb-6">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-6 h-6 fill-cyan-primary text-cyan-primary"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl md:text-2xl text-text-gray italic mb-8 leading-relaxed animate-fade-in">
                  "{currentTestimonial.quote}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-cyan-primary/20 border-2 border-cyan-primary flex items-center justify-center">
                    <span className="text-cyan-primary font-bold text-lg">
                      {currentTestimonial.avatar}
                    </span>
                  </div>
                  <div className="text-left">
                    <p className="text-white font-semibold">
                      {currentTestimonial.author}
                    </p>
                    <p className="text-text-gray text-sm">
                      {currentTestimonial.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-12 h-12 rounded-full bg-cyan-primary/20 border-2 border-cyan-primary flex items-center justify-center hover:bg-cyan-primary/30 transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6 text-cyan-primary" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-12 h-12 rounded-full bg-cyan-primary/20 border-2 border-cyan-primary flex items-center justify-center hover:bg-cyan-primary/30 transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6 text-cyan-primary" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-cyan-primary w-8"
                    : "bg-cyan-primary/30 hover:bg-cyan-primary/50"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
