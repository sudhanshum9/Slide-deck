/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  User, 
  Briefcase, 
  Code2, 
  Trophy, 
  Target, 
  Lightbulb, 
  MessageSquare,
  GraduationCap,
  Heart,
  Cpu,
  Layers,
  Zap,
  ShieldCheck,
  ArrowRight,
  ArrowRightLeft,
  BarChart3,
  History,
  Settings2,
  Activity,
  AlertCircle,
  CheckCircle2,
  Dumbbell,
  Utensils,
  Car,
  HeartPlus
} from 'lucide-react';
import { cn } from './lib/utils';

interface Slide {
  id: number;
  title: string;
  subtitle?: string;
  type: 'intro' | 'background' | 'project' | 'goals' | 'qa';
  content: React.ReactNode;
}

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const slides: Slide[] = [
    {
      id: 0,
      title: "Sudhanshu Mathur",
      subtitle: "Software Engineer | Candidate Introduction",
      type: 'intro',
      content: (
        <div className="flex flex-col items-center justify-center space-y-8 text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-blue-500/20 blur-3xl rounded-full" />
            <div className="relative bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-2xl">
              <Cpu className="w-16 h-16 text-blue-500 mb-4 mx-auto" />
              <h1 className="text-6xl font-bold tracking-tighter text-white mb-2">
                Sudhanshu Mathur
              </h1>
              <p className="text-xl text-zinc-400 font-mono">
                Full-Stack Engineer
              </p>
            </div>
          </motion.div>
          <div className="flex items-center space-x-4 text-zinc-500 font-mono text-sm">
            <span>5+ Years Experience</span>
            <span className="w-1 h-1 bg-zinc-700 rounded-full" />
            <span>Python / Go / React / JavaScript</span>
          </div>
        </div>
      )
    },
    {
      id: 1,
      title: "Personal Background",
      subtitle: "Education & Journey",
      type: 'background',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <GraduationCap className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">Education</h3>
                <p className="text-zinc-400">B.Tech in Computer Science</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <Briefcase className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">Career Path</h3>
                <ul className="space-y-2 mt-2">
                  <li className="flex items-center text-zinc-400">
                    <ArrowRight className="w-4 h-4 mr-2 text-blue-500" />
                    NeuroDiscovery.ai (1+ Years)
                  </li>
                  <li className="flex items-center text-zinc-400">
                    <ArrowRight className="w-4 h-4 mr-2 text-blue-500" />
                    Qure.ai (4 Years)
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <Heart className="w-6 h-6 text-blue-500" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-white mb-3">Beyond the Code</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2 text-zinc-400 text-sm">
                    <Dumbbell className="w-4 h-4 text-blue-400" />
                    <span>Gym & Fitness</span>
                  </div>
                  <div className="flex items-center space-x-2 text-zinc-400 text-sm">
                    <Trophy className="w-4 h-4 text-blue-400" />
                    <span>Tennis (Newbie!)</span>
                  </div>
                  <div className="flex items-center space-x-2 text-zinc-400 text-sm">
                    <Car className="w-4 h-4 text-blue-400" />
                    <span>Long Drives</span>
                  </div>
                  <div className="flex items-center space-x-2 text-zinc-400 text-sm">
                    <Utensils className="w-4 h-4 text-blue-400" />
                    <span>Cooking</span>
                  </div>
                  <div className="flex items-center space-x-2 text-zinc-400 text-sm">
                    <HeartPlus className="w-4 h-4 text-blue-400" />
                    <span>Bollywood</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "Project Deep Dive",
      subtitle: "Frontend-Based Image Rendering Pipeline",
      type: 'project',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-red-500/5 border border-red-500/20 p-6 rounded-xl">
              <h3 className="text-red-400 font-mono text-sm uppercase tracking-widest mb-3 flex items-center">
                <AlertCircle className="w-4 h-4 mr-2" />
                The Problem
              </h3>
              <ul className="space-y-3 text-zinc-400 text-sm">
                <li>• Backend rendering (Python/PIL/CV2) was a massive bottleneck.</li>
                <li>• Tightly coupled codebase with redundant transformations.</li>
                <li>• Processing latency: <span className="text-red-400 font-bold">6-7 seconds</span> per image.</li>
              </ul>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
              <h3 className="text-zinc-300 font-medium mb-4">Core Challenges</h3>
              <ul className="space-y-3 text-zinc-400 text-sm">
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-zinc-700 rounded-full mt-1.5 mr-3 shrink-0" />
                  Maintaining consistent resolution across varying input sizes.
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-zinc-700 rounded-full mt-1.5 mr-3 shrink-0" />
                  Complex layout rendering (overlays + sidebars) using pixel manipulation.
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-zinc-700 rounded-full mt-1.5 mr-3 shrink-0" />
                  Poor scalability under concurrent load due to CPU-bound tasks.
                </li>
              </ul>
            </div>
          </div>
          <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-2xl flex flex-col justify-center">
            <div className="text-center space-y-4">
              <Activity className="w-16 h-16 text-red-500 mx-auto opacity-50" />
              <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">System Status: Bottlenecked</p>
              <h4 className="text-2xl font-bold text-white">CPU-Bound Latency</h4>
              <p className="text-zinc-400 text-sm">The backend was struggling to handle real-time rendering and layout adjustments simultaneously.</p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: "The Solution",
      subtitle: "Shift to Frontend Rendering",
      type: 'project',
      content: (
        <div className="space-y-8">
          <div className="bg-emerald-500/5 border border-emerald-500/20 p-6 rounded-xl">
            <h3 className="text-emerald-400 font-mono text-sm uppercase tracking-widest mb-2 flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-2" />
              The Approach
            </h3>
            <p className="text-lg text-white leading-relaxed">
              Redesigned the pipeline to move rendering from <span className="text-emerald-400 font-bold">Backend → Frontend</span>. 
              Shifted from static image generation to dynamic, component-driven UI.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Structured Data",
                desc: "Backend sends JSON with image URLs, contour coordinates, and findings data."
              },
              {
                title: "React Layer",
                desc: "Built a rendering layer using Canvas for overlays and modular sidebar components."
              },
              {
                title: "Output Capture",
                desc: "Used a deterministic layout to capture UI as images and convert back to DICOM."
              }
            ].map((item, i) => (
              <div key={i} className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
                <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                <p className="text-zinc-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 5,
      title: "Architecture Evolution",
      subtitle: "Before vs. After",
      type: 'project',
      content: (
        <div className="flex flex-col space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <h4 className="text-zinc-500 font-mono text-xs uppercase tracking-widest">Traditional Flow (Before)</h4>
              <div className="flex items-center space-x-4">
                <div className="flex-1 p-4 bg-zinc-900 border border-zinc-800 rounded-lg text-center text-xs">Model Output</div>
                <ArrowRight className="w-4 h-4 text-zinc-700" />
                <div className="flex-1 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-center text-xs text-red-400 font-bold">Python (PIL/CV2)</div>
                <ArrowRight className="w-4 h-4 text-zinc-700" />
                <div className="flex-1 p-4 bg-zinc-900 border border-zinc-800 rounded-lg text-center text-xs">Final Image</div>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="text-blue-500 font-mono text-xs uppercase tracking-widest">Optimized Flow (After)</h4>
              <div className="flex items-center space-x-4">
                <div className="flex-1 p-4 bg-zinc-900 border border-zinc-800 rounded-lg text-center text-xs">Model Output</div>
                <ArrowRight className="w-4 h-4 text-zinc-700" />
                <div className="flex-1 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg text-center text-xs text-blue-400 font-bold">React UI Layer</div>
                <ArrowRight className="w-4 h-4 text-zinc-700" />
                <div className="flex-1 p-4 bg-zinc-900 border border-zinc-800 rounded-lg text-center text-xs">DICOM Conversion</div>
              </div>
            </div>
          </div>
          <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-white font-semibold">Key Architectural Shift</h4>
              <ArrowRightLeft className="w-6 h-6 text-blue-500" />
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">
              By separating <span className="text-white font-medium">Data (Backend)</span> from <span className="text-white font-medium">Presentation (Frontend)</span>, we achieved a modular system where rendering logic can be extended without touching the core backend pipeline.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 6,
      title: "My Contributions",
      subtitle: "",
      type: 'project',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            {[
              {
                icon: <Target className="w-5 h-5 text-blue-500" />,
                title: "Bottleneck Identification",
                desc: "I identified rendering as the primary bottleneck and proposed the shift to component-driven rendering."
              },
              {
                icon: <Settings2 className="w-5 h-5 text-blue-500" />,
                title: "React Layer Implementation",
                desc: "I built the core rendering system, including containerized layouts for consistent resolution and SVG overlay logic."
              }
            ].map((item, i) => (
              <div key={i} className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl flex items-start space-x-4">
                <div className="mt-1">{item.icon}</div>
                <div>
                  <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-6">
            {[
              {
                icon: <Layers className="w-5 h-5 text-blue-500" />,
                title: "Deterministic Standards",
                desc: "I ensured frontend-rendered images matched strict backend standards for medical imaging (DICOM)."
              },
              {
                icon: <Zap className="w-5 h-5 text-blue-500" />,
                title: "Performance Tuning",
                desc: "I optimized rendering performance by reducing layout recalculations and streamlining coordinate mapping."
              }
            ].map((item, i) => (
              <div key={i} className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl flex items-start space-x-4">
                <div className="mt-1">{item.icon}</div>
                <div>
                  <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 7,
      title: "Impact & Insights",
      subtitle: "Performance & Technical Gains",
      type: 'project',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-white font-semibold">Latency Improvement</h4>
                <BarChart3 className="w-6 h-6 text-emerald-500" />
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-zinc-500 uppercase">
                    <span>Before (Backend)</span>
                    <span>6–7s</span>
                  </div>
                  <div className="w-full bg-zinc-800 h-3 rounded-full overflow-hidden">
                    <div className="bg-red-500 h-full w-full" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-zinc-500 uppercase">
                    <span>After (Frontend)</span>
                    <span>2–3s</span>
                  </div>
                  <div className="w-full bg-zinc-800 h-3 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '40%' }}
                      className="bg-emerald-500 h-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-white flex items-center">
              <Lightbulb className="w-6 h-6 mr-3 text-yellow-500" />
              Technical Insights
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="text-zinc-400 leading-relaxed">
                <span className="text-white font-medium">Pixel vs. Component:</span> Pixel-based rendering is expensive for layout-heavy tasks; DOM/Canvas is far more efficient for structured compositions.
              </li>
              <li className="text-zinc-400 leading-relaxed">
                <span className="text-white font-medium">Scalability:</span> Offloading rendering to the client-side significantly reduces backend resource contention.
              </li>
              <li className="text-zinc-400 leading-relaxed">
                <span className="text-white font-medium">Maintainability:</span> Component-based design made it trivial to extend rendering logic for new abnormality types.
              </li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 9,
      title: "Rollout Strategy",
      subtitle: "Phased Deployment & Risk Mitigation",
      type: 'project',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
              <h3 className="text-emerald-400 font-mono text-sm uppercase tracking-widest mb-4 flex items-center">
                <ArrowRight className="w-4 h-4 mr-2" />
                Controlled Rollout
              </h3>
              <div className="space-y-4">
                {[
                  { step: "01", label: "Internal Testing", desc: "Feature enabled for internal teams." },
                  { step: "02", label: "Trusted Client", desc: "Single client rollout for real-world feedback." },
                  { step: "03", label: "Iterative Improvement", desc: "Refined based on accuracy and usability." },
                  { step: "04", label: "Global Expansion", desc: "Gradual rollout to all clients." }
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <span className="text-zinc-700 font-mono text-xs">{item.step}</span>
                    <div>
                      <p className="text-white text-sm font-medium">{item.label}</p>
                      <p className="text-zinc-500 text-xs">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
              <h3 className="text-red-400 font-mono text-sm uppercase tracking-widest mb-4 flex items-center">
                <ShieldCheck className="w-4 h-4 mr-2" />
                Risk Mitigation
              </h3>
              <ul className="space-y-3 text-zinc-400 text-sm">
                <li>• Maintained backward compatibility with backend outputs.</li>
                <li>• Feature flag-based rollout for instant kill-switch.</li>
                <li>• Fallback mechanism in case frontend rendering failed.</li>
                <li>• Real-time monitoring of performance and errors.</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 12,
      title: "Q&A Session",
      subtitle: "Thank you for your time!",
      type: 'qa',
      content: (
        <div className="flex flex-col items-center justify-center space-y-8 text-center py-12">
          <motion.div 
            animate={{ 
              scale: [1, 1.05, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="p-6 bg-blue-500/10 rounded-full"
          >
            <MessageSquare className="w-20 h-20 text-blue-500" />
          </motion.div>
          <div>
            <h2 className="text-5xl font-bold text-white mb-4">Questions?</h2>
            <p className="text-xl text-zinc-400">I'd love to discuss my experience or the role further.</p>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide, slides.length]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-blue-500/30 overflow-hidden font-sans">
      {/* Background Grid */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-zinc-900 z-50">
        <motion.div 
          className="h-full bg-blue-500"
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Header */}

      {/* Main Content */}
      <main className="relative h-screen flex items-center justify-center p-6 md:p-24">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="w-full max-w-6xl"
          >
            <div className="space-y-12">
              {slides[currentSlide].type !== 'intro' && slides[currentSlide].type !== 'qa' && (
                <div className="space-y-2">
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-blue-500 font-mono text-sm uppercase tracking-[0.2em]"
                  >
                    {slides[currentSlide].subtitle}
                  </motion.p>
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-7xl font-bold text-white tracking-tighter"
                  >
                    {slides[currentSlide].title}
                  </motion.h2>
                </div>
              )}
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {slides[currentSlide].content}
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Controls */}
      <footer className="fixed bottom-0 left-0 w-full p-8 flex justify-between items-center z-40">
        <div className="flex space-x-2">
          <button 
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={cn(
              "p-3 rounded-full border transition-all",
              currentSlide === 0 
                ? "border-zinc-800 text-zinc-800 cursor-not-allowed" 
                : "border-zinc-700 text-zinc-400 hover:bg-zinc-800 hover:text-white"
            )}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className={cn(
              "p-3 rounded-full border transition-all",
              currentSlide === slides.length - 1 
                ? "border-zinc-800 text-zinc-800 cursor-not-allowed" 
                : "border-zinc-700 text-zinc-400 hover:bg-zinc-800 hover:text-white"
            )}
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
        
        <div className="hidden md:flex items-center space-x-4 text-zinc-500 text-xs font-mono">
          <span className="flex items-center">
            <kbd className="px-2 py-1 bg-zinc-900 border border-zinc-800 rounded mr-2">←</kbd>
            Prev
          </span>
          <span className="flex items-center">
            <kbd className="px-2 py-1 bg-zinc-900 border border-zinc-800 rounded mr-2">→</kbd>
            Next
          </span>
          <span className="flex items-center">
            <kbd className="px-2 py-1 bg-zinc-900 border border-zinc-800 rounded mr-2">Space</kbd>
            Next
          </span>
        </div>
      </footer>
    </div>
  );
}
