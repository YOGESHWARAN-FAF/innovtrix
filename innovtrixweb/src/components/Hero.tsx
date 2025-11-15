import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Spline 3D Animation - Centered */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <iframe
          src="https://my.spline.design/r4xbot-eGbnUI6sl3U0GkBpVFucVqhk/"
          className="w-full h-full border-0 pointer-events-auto"
          title="Innovtrix 3D Animation"
        />
        
        {/* Watermark Cover - Bottom Right */}
        <div className="absolute bottom-4 right-4 bg-white/50 backdrop-blur-md px-20 py-2 rounded-lg border border-white/30 shadow-lg pointer-events-none">
          <span className="text-sm font-semibold text-foreground">Innovtrix</span>
        </div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 w-full">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Top Content - Left and Right Corners - Desktop Only */}
          <div className="hidden lg:grid grid-cols-2 gap-8 mb-20">
            {/* Left Corner */}
            <div className="text-left">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                IoT Innovation
              </h2>
              <p className="text-muted-foreground max-w-sm">
                Transforming ideas into intelligent solutions
              </p>
            </div>

            {/* Right Corner */}
            <div className="text-right">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Smart Technology
              </h2>
              <p className="text-muted-foreground max-w-sm ml-auto">
                Building the future of connected devices
              </p>
            </div>
          </div>

          {/* Bottom - Get Started Button - Desktop */}
          <div className="hidden lg:flex justify-center mt-[65vh]">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSecMCVNx-2KFIN_eRQYpz2uY4NgW__gWGHcCmNTwjN0stcPIQ/viewform?usp=publish-editor"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Content - Below Animation */}
      <div className="lg:hidden absolute bottom-2 left-0 right-0 px-6 pb-4">
        <div className="bg-white/40 backdrop-blur-lg rounded-2xl p-6 space-y-6 shadow-lg border border-white/20">
          <div className="text-center space-y-4">
            <div>
              <h2 className="text-lg font-bold text-foreground mb-2 leading-tight">
                IoT Innovation
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Transforming ideas into intelligent solutions
              </p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground mb-2 leading-tight">
                Smart Technology
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Building the future of connected devices
              </p>
            </div>
          </div>
          
          {/* Get Started Button - Mobile */}
          <div className="flex justify-center pt-2">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSecMCVNx-2KFIN_eRQYpz2uY4NgW__gWGHcCmNTwjN0stcPIQ/viewform?usp=publish-editor"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
            >
              <Button
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
