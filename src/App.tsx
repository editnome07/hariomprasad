import { useState, useEffect, useRef } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import ReactLenis from "@studio-freight/react-lenis";
import anime from "animejs";
import { ThemeProvider } from "@/components/ThemeProvider";
import CookieBanner from "@/components/CookieBanner";
import { initAnalytics, trackPageView } from "@/lib/analytics";
import Index from "./pages/Index";
import Portfolio from "./pages/Portfolio";
import About from "./pages/About";
import ThankYou from "./pages/ThankYou";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

const RouteTracker = () => {
  const location = useLocation();
  useEffect(() => {
    trackPageView(location.pathname + location.search);
  }, [location.pathname, location.search]);
  return null;
};

const queryClient = new QueryClient();

// --- HIGHLY INTERACTIVE & ALIGNED BACKGROUND ANIMATION ---
const EditingBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Smoothly scroll the timeline tracks continuously (Simulating Playback)
    anime({
      targets: '.timeline-scroll-group',
      translateX: ['0%', '-50%'], // Move half the width to allow seamless loop
      duration: 20000,
      easing: 'linear',
      loop: true,
    });

    // 2. Buttery Smooth Hardware-Accelerated Parallax on Mouse Move
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const { innerWidth, innerHeight } = window;
      const xOffset = ((e.clientX / innerWidth) - 0.5) * 30; // Max 15px shift
      const yOffset = ((e.clientY / innerHeight) - 0.5) * 30;
      
      // Update CSS Variables for Spotlight & Parallax
      containerRef.current.style.setProperty('--mouse-x', `${e.clientX}px`);
      containerRef.current.style.setProperty('--mouse-y', `${e.clientY}px`);
      containerRef.current.style.setProperty('--parallax-x', `${xOffset}px`);
      containerRef.current.style.setProperty('--parallax-y', `${yOffset}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-background transition-colors duration-500"
    >
      {/* Dynamic Cursor Spotlight */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: `radial-gradient(circle 800px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(0, 85, 254, 0.12), transparent 70%)`
        }}
      />
      
      {/* Editing Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-30 bg-[linear-gradient(to_right,#80808033_1px,transparent_1px),linear-gradient(to_bottom,#80808033_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_90%_60%_at_50%_50%,#000_40%,transparent_100%)]" />

      {/* Smooth Parallax Wrapper */}
      <div 
        className="absolute inset-0 w-full h-full z-10 will-change-transform"
        style={{
          transform: 'translate(var(--parallax-x, 0px), var(--parallax-y, 0px))',
          transition: 'transform 0.2s ease-out'
        }}
      >
        
        {/* --- SCROLLING TIMELINE TRACKS --- */}
        <div className="absolute top-[25%] left-0 w-[200vw] flex flex-col gap-4 timeline-scroll-group opacity-80">
          
          {/* V2 (Video Track 2) */}
          <div className="h-8 w-full flex items-center gap-2 pl-[10vw]">
            {[...Array(2)].map((_, i) => (
              <div key={`v2-${i}`} className="flex items-center gap-2 w-[100vw] shrink-0">
                <div className="h-6 w-[15%] bg-primary/30 rounded border border-primary/50 backdrop-blur-md shadow-[0_0_15px_rgba(0,85,254,0.3)] relative">
                  <div className="absolute -bottom-1 right-4 w-2 h-2 rotate-45 bg-background border border-primary/50" />
                </div>
                <div className="h-6 w-[10%] bg-foreground/10 rounded border border-foreground/20" />
                <div className="h-6 w-[20%] bg-primary/20 rounded border border-primary/40 backdrop-blur-md" />
                <div className="h-6 w-[5%] bg-transparent" />
                <div className="h-6 w-[25%] bg-foreground/10 rounded border border-foreground/20 relative">
                  <div className="absolute -bottom-1 left-8 w-2 h-2 rotate-45 bg-background border border-foreground/50" />
                  <div className="absolute -bottom-1 right-8 w-2 h-2 rotate-45 bg-background border border-foreground/50" />
                </div>
              </div>
            ))}
          </div>

          {/* V1 (Video Track 1) */}
          <div className="h-10 w-full flex items-center gap-2 pl-[5vw]">
            {[...Array(2)].map((_, i) => (
              <div key={`v1-${i}`} className="flex items-center gap-2 w-[100vw] shrink-0">
                <div className="h-8 w-[25%] bg-foreground/15 rounded border border-foreground/30 backdrop-blur-md" />
                <div className="h-8 w-[15%] bg-primary/25 rounded border border-primary/40 shadow-[0_0_10px_rgba(0,85,254,0.2)]" />
                <div className="h-8 w-[20%] bg-foreground/15 rounded border border-foreground/30" />
                <div className="h-8 w-[10%] bg-transparent" />
                <div className="h-8 w-[15%] bg-primary/20 rounded border border-primary/40" />
              </div>
            ))}
          </div>

          <div className="w-full h-px bg-foreground/10 my-2" /> 

          {/* A1 (Audio Track) */}
          <div className="h-12 w-full flex items-center gap-2 pl-[5vw]">
            {[...Array(2)].map((_, i) => (
              <div key={`a1-${i}`} className="flex items-center gap-2 w-[100vw] shrink-0">
                <div className="h-10 w-[25%] bg-emerald-500/10 rounded border border-emerald-500/30 flex items-center px-2 overflow-hidden">
                   <div className="w-full h-4 opacity-50 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMTAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgNWwxLTJMMiA3bDEtNWwxIDdsMS02bDEgOGwxLTNsMSAzIiBzdHJva2U9IiMzNGQzOTkiIGZpbGw9Im5vbmUiLz48L3N2Zz4=')] bg-repeat-x" />
                </div>
                <div className="h-10 w-[15%] bg-emerald-500/10 rounded border border-emerald-500/30" />
                <div className="h-10 w-[20%] bg-emerald-500/10 rounded border border-emerald-500/30" />
                <div className="h-10 w-[10%] bg-transparent" />
                <div className="h-10 w-[15%] bg-emerald-500/10 rounded border border-emerald-500/30" />
              </div>
            ))}
          </div>
        </div>

        {/* --- FIXED CENTER PLAYHEAD --- */}
        <div className="absolute top-[20%] bottom-[40%] left-1/2 w-[2px] bg-red-500 z-20 shadow-[0_0_15px_rgba(255,0,0,0.8)] -translate-x-1/2">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-red-500" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} />
        </div>
        
      </div>
    </div>
  );
};

// --- APP COMPONENT ---
const App = () => {
  const [showLoader, setShowLoader] = useState(true);
  const timecodeRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    initAnalytics();
    const formatTimecode = (val: number) => {
      const frames = Math.floor(val % 24).toString().padStart(2, '0');
      const seconds = Math.floor((val / 24) % 60).toString().padStart(2, '0');
      const minutes = Math.floor((val / (24 * 60)) % 60).toString().padStart(2, '0');
      return `00:${minutes}:${seconds}:${frames}`;
    };

    const tl = anime.timeline({ easing: 'easeOutExpo' });
    const dummyObj = { frames: 0 };
    const totalFrames = 312;

    tl.add({
      targets: '.intro-loader-content',
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 800,
    })
    .add({
      targets: dummyObj,
      frames: [0, totalFrames], 
      duration: 2500,
      easing: 'easeInOutCubic',
      update: () => {
        if (timecodeRef.current) timecodeRef.current.innerHTML = formatTimecode(dummyObj.frames);
        if (progressRef.current) progressRef.current.style.width = `${(dummyObj.frames / totalFrames) * 100}%`;
      }
    }, '+=200')
    .add({
      targets: '.intro-loading-text',
      opacity: 0,
      duration: 200,
    })
    .add({
      targets: '.intro-complete-text',
      opacity: [0, 1],
      scale: [0.95, 1],
      duration: 400,
    }, '-=100')
    .add({
      targets: '.intro-complete-text, .intro-timecode-wrapper',
      opacity: 0,
      duration: 300,
      delay: 500
    })
    .add({
      targets: '.intro-curtain-top',
      translateY: '-100%',
      duration: 900,
      easing: 'easeInOutCubic'
    })
    .add({
      targets: '.intro-curtain-bottom',
      translateY: '100%',
      duration: 900,
      easing: 'easeInOutCubic',
      complete: () => setShowLoader(false)
    }, '-=900');

  }, []);

  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
            <Toaster />
            <Sonner />
            
            <EditingBackground />

            {showLoader && (
              <div className="fixed inset-0 z-[9999] flex flex-col pointer-events-none">
                
                <div className="intro-curtain-top w-full h-1/2 bg-background border-b border-border flex items-end justify-center overflow-hidden relative shadow-2xl">
                  <div className="intro-loader-content absolute bottom-8 flex flex-col items-center w-full">
                    <div className="intro-loading-text text-sm font-display tracking-[0.3em] uppercase text-foreground/50 mb-6">
                      Rendering Sequence...
                    </div>
                    <div className="intro-complete-text absolute top-0 text-primary font-display font-bold tracking-[0.4em] text-xl md:text-2xl opacity-0">
                      RENDER COMPLETE
                    </div>
                    <div className="intro-timecode-wrapper">
                      <div ref={timecodeRef} className="font-mono text-5xl md:text-7xl font-light text-foreground">
                        00:00:00:00
                      </div>
                    </div>
                  </div>
                </div>

                <div className="intro-curtain-bottom w-full h-1/2 bg-background border-t border-border flex items-start justify-center shadow-2xl">
                  <div className="intro-loader-content w-64 md:w-96 h-[2px] bg-foreground/10 mt-8 relative overflow-hidden rounded-full">
                    <div ref={progressRef} className="absolute top-0 left-0 h-full bg-primary w-0 shadow-[0_0_15px_rgba(0,85,254,0.9)]" />
                  </div>
                </div>
              </div>
            )}
            
            <div className="relative z-10">
              <BrowserRouter>
                <RouteTracker />
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/portfolio" element={<Portfolio />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/thank-you" element={<ThankYou />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/terms" element={<Terms />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
                <CookieBanner />
              </BrowserRouter>
            </div>
            
          </ReactLenis>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
};

export default App;