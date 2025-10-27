"use client";

import { Skull, Twitter, Mail, MessageCircle, ArrowUp } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-bg-darker border-t border-cyan-primary/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Skull className="w-8 h-8 text-cyan-primary" />
              <span className="text-2xl font-bold text-white">
                Ghoustly <span className="gradient-text">3D</span>
              </span>
            </div>
            <p className="text-text-gray">
              Professional 3D artist specializing in stylized realism for game projects.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4 uppercase">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#work" className="text-text-gray hover:text-cyan-primary transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-text-gray hover:text-cyan-primary transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#about" className="text-text-gray hover:text-cyan-primary transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="text-text-gray hover:text-cyan-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-white font-bold mb-4 uppercase">Connect</h3>
            <div className="flex gap-4">
              <a
                href="https://twitter.com/Ghoustly3D"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cyan-primary/10 border border-cyan-primary/30 flex items-center justify-center hover:bg-cyan-primary/20 transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-cyan-primary" />
              </a>
              <a
                href="https://discord.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-cyan-primary/10 border border-cyan-primary/30 flex items-center justify-center hover:bg-cyan-primary/20 transition-all"
                aria-label="Discord"
              >
                <MessageCircle className="w-5 h-5 text-cyan-primary" />
              </a>
              <a
                href="mailto:Ghoustly3D@gmail.com"
                className="w-10 h-10 rounded-full bg-cyan-primary/10 border border-cyan-primary/30 flex items-center justify-center hover:bg-cyan-primary/20 transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-cyan-primary" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cyan-primary/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-gray text-sm">
            © {new Date().getFullYear()} Ghoustly 3D. All rights reserved.
          </p>
          <p className="text-text-gray text-sm">
            Built with passion for 3D artistry
          </p>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-cyan-primary text-bg-dark flex items-center justify-center shadow-lg hover:shadow-cyan-primary/50 transition-all animate-float z-40"
        aria-label="Back to top"
      >
        <ArrowUp className="w-6 h-6" />
      </button>
    </footer>
  );
}
