import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Crown, Box, Check } from "lucide-react";

const packages = [
  {
    name: "Basic Package",
    price: "20€",
    icon: User,
    description: "Ideal for prototypes or characters that don't require complex textures or rigging",
    features: [
      "Low poly character modeling",
      "Clean topology",
    ],
    note: "Basic Model, No textures, no rig, no sculpt",
    popular: false,
  },
  {
    name: "Standard Package",
    price: "50€",
    icon: Box,
    description: "Our most popular option. Complete, textured, and rig-ready model",
    features: [
      "Low poly character modeling",
      "UV unwrapping",
      "Hand-painted texturing",
      "Basic rigging (IK)",
    ],
    note: "Normal model, Textures, Basic Rig IK",
    popular: true,
  },
  {
    name: "Premium Package",
    price: "100€",
    icon: Crown,
    description: "Perfect for main characters requiring high detail & complex animations",
    features: [
      "HP Optimized Model",
      "Sculpted details",
      "Professional textures",
      "Advanced Rigging (FK/IK)",
    ],
    note: "HP Optimized Model, Sculpted, Textures, Advanced Rigging",
    popular: false,
    premium: true,
  },
];

export function ServicesSection() {
  return (
    <section id="pricing" className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-4 gradient-text">
            Services & Packages
          </h2>
          <p className="text-xl text-text-gray max-w-3xl mx-auto">
            <span className="text-white font-semibold">Character Creation</span> — Prices in EUR or Robux with tax.
            Choose the package that best fits your project
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {packages.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <Card
                key={pkg.name}
                className={`relative ${
                  pkg.popular
                    ? "ring-2 ring-cyan-primary shadow-2xl shadow-cyan-primary/30 scale-105"
                    : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="px-4 py-1 text-sm font-bold">
                      Most Popular
                    </Badge>
                  </div>
                )}
                {pkg.premium && (
                  <div className="absolute -top-4 right-4">
                    <Badge variant="secondary" className="px-3 py-1 text-xs">
                      Premium
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-8">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-cyan-primary/10 border-2 border-cyan-primary flex items-center justify-center">
                    <Icon className="w-10 h-10 text-cyan-primary" />
                  </div>
                  <CardTitle className="text-2xl mb-2">{pkg.name}</CardTitle>
                  <div className="text-5xl font-black text-cyan-primary mb-4">
                    {pkg.price}
                  </div>
                  <CardDescription className="text-base">
                    {pkg.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  {/* Features */}
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-cyan-primary flex-shrink-0 mt-0.5" />
                        <span className="text-text-gray">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Note */}
                  <div className="p-3 bg-bg-dark/50 rounded-lg border border-cyan-primary/20 mb-6">
                    <p className="text-xs text-text-gray italic">{pkg.note}</p>
                  </div>

                  {/* CTA Button */}
                  <Button
                    className="w-full"
                    size="lg"
                    variant={pkg.popular ? "default" : "outline"}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-text-gray">
            Custom packages available for larger projects.{" "}
            <a href="#contact" className="text-cyan-primary hover:text-cyan-bright underline">
              Contact me
            </a>{" "}
            for a quote.
          </p>
        </div>
      </div>
    </section>
  );
}
