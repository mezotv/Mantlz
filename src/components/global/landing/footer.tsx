"use client";
import Image from "next/image";
import { Container } from "./container";
import { Github, Twitter } from "lucide-react";
import { TextHoverEffectDemo } from "../textHoverEffect";
import { StatusButton } from "./status-button";

const Footer = () => {
  return (
    <footer className="relative w-full bg-background border-t border-border">
      <Container className="py-16">
        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand section */}
          <div className="lg:col-span-5">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <Image 
                  src="/logo.png" 
                  alt="Mantlz Logo" 
                  width={32} 
                  height={32}
                  className="rounded-lg"
                />
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400 bg-clip-text text-transparent">
                Mantlz
              </h2>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-md">
              The modern way to create, manage, and analyze forms. Built for teams who value simplicity and power.
            </p>
            
            {/* Social links with modern design */}
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-muted-foreground">Follow us</span>
              <div className="flex space-x-3">
                <a
                  href="https://twitter.com/yvesdalyy"
                  className="group relative p-2 rounded-full bg-background border border-border hover:border-amber-500/50 hover:bg-amber-50 dark:hover:bg-amber-950/20 transition-all duration-200 hover:scale-105"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4 text-muted-foreground group-hover:text-amber-500 transition-colors" />
                </a>
                <a
                  href="https://github.com/artistatbl"
                  className="group relative p-2 rounded-full bg-background border border-border hover:border-amber-500/50 hover:bg-amber-50 dark:hover:bg-amber-950/20 transition-all duration-200 hover:scale-105"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4 text-muted-foreground group-hover:text-amber-500 transition-colors" />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
                  Product
                </h3>
                <nav className="space-y-3">
                   <a href="/pricing" className="block text-muted-foreground hover:text-amber-500 transition-colors text-sm">
                     Pricing
                   </a>
                   <a href="/docs" className="block text-muted-foreground hover:text-amber-500 transition-colors text-sm">
                     Documentation
                   </a>
                   <a href="https://mantlz.featurebase.app/changelog" className="block text-muted-foreground hover:text-amber-500 transition-colors text-sm">
                     Changelog
                   </a>
                   <a href="/blog" className="block text-muted-foreground hover:text-amber-500 transition-colors text-sm">
                     Blog
                   </a>
                   <a href="mailto:contact@mantlz.com" className="block text-muted-foreground hover:text-amber-500 transition-colors text-sm">
                     Contact
                   </a>
                 </nav>
              </div>
              
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
                  Legal
                </h3>
                <nav className="space-y-3">
                  <a href="/privacy-policy" className="block text-muted-foreground hover:text-amber-500 transition-colors text-sm">
                    Privacy Policy
                  </a>
                  <a href="/terms-of-service" className="block text-muted-foreground hover:text-amber-500 transition-colors text-sm">
                    Terms of Service
                  </a>
                  <a href="/gdpr" className="block text-muted-foreground hover:text-amber-500 transition-colors text-sm">
                    GDPR
                  </a>
                </nav>
              </div>
              
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
                  Status
                </h3>
                <div className="space-y-3">
                  <StatusButton />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Text hover effect */}
        <div className="flex justify-center mb-12">
          <TextHoverEffectDemo />
        </div>

        {/* Bottom section */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              &copy; 2024 Mantlz. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-xs text-muted-foreground/70">
              <span>Made with ❤️ for developers</span>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
