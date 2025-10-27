"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Send, Mail, Clock, Globe, CheckCircle, RefreshCw, Users } from "lucide-react";
import { useEffect, useState } from "react";

export function ContactSection() {
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const time = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Bangkok",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      setCurrentTime(time);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-4">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-black uppercase text-center mb-16 gradient-text">
          Get In Touch
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl gradient-text">CONTACT</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Contact Methods */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-6 h-6 text-cyan-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-semibold">Discord</p>
                    <p className="text-text-gray">ghoustly3d</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Send className="w-6 h-6 text-cyan-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-semibold">Telegram</p>
                    <p className="text-text-gray">@Ghoustly3D</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-6 h-6 text-cyan-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-semibold">Email</p>
                    <p className="text-text-gray">Ghoustly3D@gmail.com</p>
                  </div>
                </div>
              </div>

              {/* Languages */}
              <div className="pt-4 border-t border-cyan-primary/20">
                <p className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-cyan-primary" />
                  Languages
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🇬🇧</span>
                    <span className="text-text-gray">English</span>
                    <Badge variant="secondary" className="ml-auto">Fluent</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🇷🇺</span>
                    <span className="text-text-gray">Russian</span>
                    <Badge variant="secondary" className="ml-auto">Advanced</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🇪🇸</span>
                    <span className="text-text-gray">Spanish</span>
                    <Badge variant="secondary" className="ml-auto">Native</Badge>
                  </div>
                </div>
              </div>

              {/* Time Zone */}
              <div className="pt-4 border-t border-cyan-primary/20">
                <p className="text-white font-semibold mb-2 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-cyan-primary" />
                  Time Zone
                </p>
                <p className="text-text-gray mb-1">GMT+7 (Bangkok)</p>
                <p className="text-text-gray mb-2">Working hours: 9:00 - 23:00</p>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-primary/10 border border-cyan-primary/30 rounded-lg">
                  <div className="w-2 h-2 bg-cyan-primary rounded-full animate-pulse" />
                  <span className="text-cyan-primary font-mono font-semibold">
                    {currentTime || "Loading..."}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms of Service */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl gradient-text">TERMS OF SERVICE</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {/* Collaboration Process */}
                <div>
                  <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-cyan-primary" />
                    Collaboration Process
                  </h4>
                  <ul className="space-y-1 text-text-gray text-sm ml-7">
                    <li>• Initial consultation to discuss your needs</li>
                    <li>• Quote and timeline provided</li>
                    <li>• 50% non-refundable upfront payment required</li>
                    <li>• Regular progress updates</li>
                    <li>• Final delivery upon completion</li>
                  </ul>
                </div>

                {/* Revisions & Changes */}
                <div>
                  <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                    <RefreshCw className="w-5 h-5 text-cyan-primary" />
                    Revisions & Changes
                  </h4>
                  <ul className="space-y-1 text-text-gray text-sm ml-7">
                    <li>• Limited revisions per package</li>
                    <li>• Minor tweaks included at no extra cost</li>
                    <li>• Significant changes treated as new commission</li>
                    <li>• Scope changes may affect timeline</li>
                  </ul>
                </div>

                {/* Client Conduct */}
                <div>
                  <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
                    <Users className="w-5 h-5 text-cyan-primary" />
                    Client Conduct
                  </h4>
                  <ul className="space-y-1 text-text-gray text-sm ml-7">
                    <li>• Respectful communication required</li>
                    <li>• Clear feedback helps deliver better results</li>
                    <li>• Partial refund policy for cancellations</li>
                    <li>• No refunds after final delivery</li>
                  </ul>
                </div>
              </div>

              {/* Agreement */}
              <div className="pt-4 border-t border-cyan-primary/20">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="mt-1 w-5 h-5 rounded border-2 border-cyan-primary bg-transparent checked:bg-cyan-primary focus:ring-2 focus:ring-cyan-primary/50"
                  />
                  <span className="text-sm text-text-gray group-hover:text-white transition-colors">
                    I have read and agree to the terms of service
                  </span>
                </label>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
