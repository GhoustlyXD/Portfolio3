import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MessageCircle, Twitter } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Title */}
          <h2 className="text-4xl md:text-5xl font-black uppercase text-center mb-12 gradient-text">
            About Me
          </h2>

          {/* Content Card */}
          <Card className="text-center">
            <CardContent className="p-8 md:p-12">
              <div className="space-y-6 text-text-gray text-lg leading-relaxed">
                <p>
                  I'm <span className="text-cyan-primary font-semibold">Arthur</span> (aka <span className="text-white font-semibold">Ghoustly</span>),
                  a 3D artist with over <span className="text-white font-semibold">1500+ hours</span> of experience in Blender.
                  I specialize in creating <span className="text-white font-semibold">characters, monsters, and stylized weapons</span> for
                  Roblox and other game platforms.
                </p>

                <p>
                  My focus is on delivering assets with <span className="text-white font-semibold">clean topology</span>,
                  {" "}<span className="text-white font-semibold">optimized meshes</span>, and
                  {" "}<span className="text-white font-semibold">visually strong designs</span> that balance
                  {" "}<span className="text-cyan-primary font-semibold">stylized realism</span>. Whether it's hand-painted
                  textures or PBR materials, I ensure every asset is game-ready and performance-friendly.
                </p>

                <p>
                  I've contributed to Roblox projects with over{" "}
                  <span className="text-cyan-primary font-semibold text-xl">50 million plays</span>,
                  bringing creative visions to life through detailed modeling and efficient workflows.
                </p>
              </div>

              {/* Contact Buttons */}
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="w-full sm:w-auto">
                  <MessageCircle className="w-5 h-5" />
                  Discord: ghoustly3d
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  <Twitter className="w-5 h-5" />
                  @Ghoustly3D
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  <Mail className="w-5 h-5" />
                  Email Me
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
