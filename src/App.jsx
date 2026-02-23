import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X, ArrowRight, Layers, Workflow, Cpu, ShieldCheck, Zap, Activity, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- Component A: Navbar ---
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(navRef.current, {
        scrollTrigger: {
          trigger: "body",
          start: "top -50",
          toggleActions: "play none none reverse",
        },
        backgroundColor: "rgba(240, 241, 235, 0.8)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
        duration: 0.3
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300 py-4 px-6 md:px-12 flex justify-between items-center">
      <div className="text-2xl font-heading font-bold text-brand-primary tracking-tighter">
        Framing Einstein
      </div>
      
      {/* Desktop Nav */}
      <div className="hidden md:flex gap-8 items-center text-brand-primary/80 font-medium">
        <a href="#features" className="hover:text-brand-primary transition-colors">Capabilities</a>
        <a href="#philosophy" className="hover:text-brand-primary transition-colors">Philosophy</a>
        <a href="#pricing" className="hover:text-brand-primary transition-colors">Engagement</a>
        <button className="px-6 py-2 bg-brand-primary text-brand-accent rounded-full hover:bg-brand-secondary transition-colors font-semibold">
          Contact Us
        </button>
      </div>

      {/* Mobile Menu Toggle */}
      <button className="md:hidden text-brand-primary" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-brand-accent p-6 flex flex-col gap-4 shadow-xl md:hidden">
          <a href="#features" onClick={() => setIsOpen(false)} className="text-lg font-medium">Capabilities</a>
          <a href="#philosophy" onClick={() => setIsOpen(false)} className="text-lg font-medium">Philosophy</a>
          <a href="#pricing" onClick={() => setIsOpen(false)} className="text-lg font-medium">Engagement</a>
        </div>
      )}
    </nav>
  );
}

// --- Component B: Hero ---
function Hero() {
  const headingRef = useRef(null);
  const subheadingRef = useRef(null);
  const ctaRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.from(headingRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out"
      })
      .from(subheadingRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      }, "-=0.8")
      .from(ctaRef.current, {
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.7)"
      }, "-=0.6");

      // Parallax Background Effect
      gsap.to(containerRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        },
        backgroundPosition: "50% 100%", 
        ease: "none"
      });

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden bg-gradient-to-br from-[#f0f1eb] via-[#e2e4dc] to-[#d1d4c9]">
      {/* Abstract Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-secondary/20 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand-primary/10 rounded-full blur-3xl -z-10 delay-1000 animate-pulse" />

      <h1 ref={headingRef} className="text-6xl md:text-8xl lg:text-9xl font-heading font-bold text-brand-primary leading-[0.9] tracking-tight mb-6">
        Framing<br/>Einstein
      </h1>
      
      <p ref={subheadingRef} className="text-xl md:text-2xl text-brand-primary/80 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
        Weaving artificial intelligence into the fabric of your business workflows.
      </p>
      
      <div ref={ctaRef}>
        <button className="group relative px-8 py-4 bg-brand-primary text-brand-accent rounded-full text-lg font-semibold overflow-hidden hover:shadow-lg transition-all duration-300">
          <span className="relative z-10 flex items-center gap-2">
            Start the Transformation <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-brand-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 ease-out" />
        </button>
      </div>
    </section>
  );
}

// --- Component C: Features ---
function Features() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.batch(cardsRef.current, {
        onEnter: batch => gsap.to(batch, {
          opacity: 1,
          y: 0,
          stagger: 0.2,
          duration: 0.8,
          ease: "power2.out"
        }),
        start: "top 80%"
      });
    });
    return () => ctx.revert();
  }, []);

  const features = [
    {
      title: "Seamless Integration",
      desc: "We don't just bolt on AI; we weave it directly into your existing operational fabric.",
      icon: <Layers className="w-8 h-8 text-brand-secondary" />
    },
    {
      title: "Strategic Automation",
      desc: "Purpose-built workflows designed to amplify human potential, not replace it.",
      icon: <Workflow className="w-8 h-8 text-brand-secondary" />
    },
    {
      title: "Future-Proof Architecture",
      desc: "Modular systems built to evolve with the rapid pace of intelligent technologies.",
      icon: <Cpu className="w-8 h-8 text-brand-secondary" />
    }
  ];

  return (
    <section id="features" className="py-24 px-6 md:px-12 bg-white/50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div 
            key={i}
            ref={el => cardsRef.current[i] = el}
            className="group p-8 bg-white rounded-2xl shadow-sm border border-brand-primary/5 hover:border-brand-secondary/50 hover:shadow-xl transition-all duration-300 opacity-0 translate-y-12"
          >
            <div className="mb-6 p-4 bg-brand-primary/5 rounded-full w-fit group-hover:bg-brand-primary/10 transition-colors">
              {f.icon}
            </div>
            <h3 className="text-2xl font-bold mb-4 group-hover:text-brand-secondary transition-colors">{f.title}</h3>
            <p className="text-brand-primary/70 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// --- Component D: Philosophy ---
function Philosophy() {
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 75%"
        },
        opacity: 0,
        y: 30,
        duration: 1,
        ease: "power2.out"
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" className="py-32 px-6 bg-brand-primary text-brand-accent text-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
         <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
           <path d="M0 100 C 20 0 50 0 100 100 Z" fill="currentColor" />
         </svg>
      </div>
      
      <div ref={textRef} className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-6xl font-heading font-bold mb-8 text-white">The Human-AI Synthesis</h2>
        <p className="text-xl md:text-2xl leading-relaxed opacity-90 font-light">
          We believe that the most powerful organizations of the future won't be those that replace humans with machines, but those that create a seamless symbiosis between the two. Our mission is to engineer that connection with precision, ethics, and foresight.
        </p>
      </div>
    </section>
  );
}

// --- Component E: Protocol (Sticky Scroll) ---
function Protocol() {
  const containerRef = useRef(null);
  const stepsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stepsRef.current.forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top center",
          end: "bottom center",
          onEnter: () => gsap.to(step, { opacity: 1, x: 0, duration: 0.5 }),
          onLeaveBack: () => gsap.to(step, { opacity: 0.3, x: -20, duration: 0.5 }),
          toggleClass: { targets: step, className: "active" }
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const steps = [
    { title: "Audit & Discovery", desc: "We map your current data flows and identify high-impact automation zones.", icon: <Activity /> },
    { title: "Architectural Design", desc: "Crafting a bespoke AI layer that respects your security and scalability needs.", icon: <Cpu /> },
    { title: "Secure Integration", desc: "Deploying models and agents with enterprise-grade governance.", icon: <ShieldCheck /> },
    { title: "Iterative Optimization", desc: "Continuous refinement based on real-world performance metrics.", icon: <Zap /> }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-[#e8eae4]" ref={containerRef}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16">
        <div className="md:w-1/3 sticky top-32 h-fit">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-brand-primary">Our Protocol</h2>
          <p className="text-lg text-brand-primary/70">A disciplined approach to intelligent transformation.</p>
        </div>
        
        <div className="md:w-2/3 flex flex-col gap-24 pb-24">
          {steps.map((step, i) => (
            <div 
              key={i} 
              ref={el => stepsRef.current[i] = el}
              className="flex gap-6 items-start opacity-30 -translate-x-5 transition-all duration-500"
            >
              <div className="p-4 bg-brand-primary text-brand-accent rounded-xl shadow-lg shrink-0">
                {step.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-lg text-brand-primary/80 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Component F: Pricing ---
function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 md:px-12 bg-white relative">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-16 text-brand-primary">Engagement Models</h2>
        
        <div className="grid md:grid-cols-2 gap-8 text-left">
          {/* Card 1 */}
          <div className="p-8 rounded-3xl bg-[#f8f9f5] border border-brand-primary/10 hover:border-brand-secondary transition-colors">
            <h3 className="text-2xl font-bold mb-2">Strategic Audit</h3>
            <p className="text-brand-primary/60 mb-6">For teams starting their journey.</p>
            <ul className="space-y-4 mb-8">
              {['Workflow Analysis', 'Opportunity Mapping', 'Risk Assessment', 'Roadmap Development'].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-brand-secondary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="w-full py-3 border-2 border-brand-primary text-brand-primary font-semibold rounded-xl hover:bg-brand-primary hover:text-white transition-all">
              Request Audit
            </button>
          </div>

          {/* Card 2 */}
          <div className="p-8 rounded-3xl bg-brand-primary text-brand-accent shadow-2xl transform scale-105">
            <h3 className="text-2xl font-bold mb-2">Full Integration</h3>
            <p className="text-brand-accent/60 mb-6">End-to-end implementation.</p>
            <ul className="space-y-4 mb-8">
              {['Custom Agent Development', 'Secure API Integration', 'Employee Training', '90-Day Support Window'].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-brand-secondary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="w-full py-3 bg-brand-secondary text-brand-primary font-bold rounded-xl hover:bg-white transition-all">
              Partner With Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Component G: Footer ---
function Footer() {
  return (
    <footer className="bg-brand-primary text-brand-accent py-12 px-6 border-t border-brand-accent/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <div className="text-2xl font-heading font-bold mb-2">Framing Einstein</div>
          <p className="opacity-60 text-sm">Weaving intelligence into reality.</p>
        </div>
        
        <div className="flex gap-8 text-sm opacity-80">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
        
        <div className="opacity-40 text-xs">
          © {new Date().getFullYear()} Framing Einstein. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="overflow-x-hidden selection:bg-brand-secondary selection:text-brand-primary">
      <Navbar />
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <Pricing />
      <Footer />
    </main>
  );
}