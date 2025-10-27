"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type ProjectCategory = "All" | "Weapons" | "Characters";

interface Project {
  id: number;
  title: string;
  description: string;
  category: "Weapons" | "Characters";
  tags: string[];
  image: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "SWORDITO",
    description: "Stylized realism weapon with detailed sculpt and polished PBR materials",
    category: "Weapons",
    tags: ["Sculpt", "PBR", "Rigged"],
    image: "/placeholder-sword.jpg",
  },
  {
    id: 2,
    title: "PRINCE",
    description: "Stylized, hand-painted knight character rigged for animation",
    category: "Characters",
    tags: ["Stylized", "Hand-painted", "Rigged"],
    image: "/placeholder-prince.jpg",
  },
  {
    id: 3,
    title: "REVOLVER",
    description: "Low-poly handcrafted weapon with engraved details and stylized textures",
    category: "Weapons",
    tags: ["UV", "Hand-paint"],
    image: "/placeholder-revolver.jpg",
  },
  {
    id: 4,
    title: "AXE - Combat",
    description: "High-poly baked, PBR-textured weapon built for realistic game use",
    category: "Weapons",
    tags: ["PBR", "High-poly Bake", "Game-ready"],
    image: "/placeholder-axe1.jpg",
  },
  {
    id: 5,
    title: "AXE - Viking",
    description: "Stylized battle axe with hand-painted textures and clean topology",
    category: "Weapons",
    tags: ["Stylized", "Hand-paint", "Low-poly"],
    image: "/placeholder-axe2.jpg",
  },
  {
    id: 6,
    title: "WARRIOR",
    description: "Fully rigged combat character with PBR armor and weapons",
    category: "Characters",
    tags: ["PBR", "Rigged", "Game-ready"],
    image: "/placeholder-warrior.jpg",
  },
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  const filters: ProjectCategory[] = ["All", "Weapons", "Characters"];

  return (
    <section id="work" className="py-24 relative bg-bg-darker/50">
      <div className="container mx-auto px-4">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-black uppercase text-center mb-12 gradient-text">
          Projects
        </h2>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-4 mb-12 flex-wrap">
          {filters.map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? "default" : "outline"}
              size="lg"
              onClick={() => setActiveFilter(filter)}
              className="min-w-[120px]"
            >
              {filter}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="group cursor-pointer overflow-hidden"
            >
              {/* Image Placeholder */}
              <div className="relative h-64 bg-gradient-to-br from-cyan-primary/20 to-bg-dark overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl font-black text-cyan-primary/30 group-hover:text-cyan-primary/50 transition-colors">
                    {project.title.charAt(0)}
                  </div>
                </div>
                {/* Category Badge */}
                <div className="absolute top-4 right-4">
                  <Badge variant={project.category === "Weapons" ? "default" : "secondary"}>
                    {project.category}
                  </Badge>
                </div>
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-cyan-primary/0 group-hover:bg-cyan-primary/10 transition-all duration-300" />
              </div>

              <CardHeader>
                <CardTitle className="text-xl group-hover:text-cyan-primary transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>

              <CardContent>
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            View Full Portfolio
          </Button>
        </div>
      </div>
    </section>
  );
}
