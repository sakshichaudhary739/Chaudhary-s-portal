import { HeroSection } from "@/components/landing/hero-section";
import { FeatureSection } from "@/components/landing/feature-section";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <FeatureSection />
      
      {/* Footer minimal version for landing page */}
      <footer className="py-8 text-center text-muted-foreground border-t border-white/5 mt-auto glass">
        <p className="text-sm">
          © {new Date().getFullYear()} Chaudhary Family. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
