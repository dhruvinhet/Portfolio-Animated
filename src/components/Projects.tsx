"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Github, ExternalLink, Sparkles, Activity, AlertTriangle } from "lucide-react";

const FEATURED_PROJECTS = [
  {
    id: 6,
    title: "Explainora",
    category: "AI Engineering Capstone",
    description: "Turns a question or an uploaded document into a narrated, animated explainer. Language models plan the lesson and its visuals; local code checks SVG layouts, times Kokoro narration, and renders the video on a CPU. The first scene can play while the rest render.",
    techstack: ["Python", "React", "SVG", "Kokoro", "FFmpeg", "Supabase"],
    image: "/Projects/explainora.webp",
    link: "https://explainora.dev",
    color: "from-emerald-400 via-teal-400 to-cyan-400",
    icon: Activity,
    installs: "Animated Explainers",
    linkText: "Open Explainora",
    isAIGeneratedImage: false
  },
  {
    id: 0,
    title: "ArchitectIQ",
    category: "Currently Building",
    description: "ArchitectIQ is a VS Code extension that helps teams map architectural impact before coding by generating architecture-aware prompts, highlighting likely files to change, and providing dependency/impact context. It runs locally in VS Code and emphasizes privacy-first analysis.",
    techstack: ["TypeScript", "VS Code Extension API", "AI Analysis", "Local Architecture Mapping"],
    image: "/Projects/architectiq.png",
    link: "https://marketplace.visualstudio.com/items?itemName=RIGCopilotLabs.architectiq",
    github: "https://github.com/dhruvinhet/ArchitectIQ",
    color: "from-blue-400 via-indigo-400 to-purple-500",
    icon: Activity,
    installs: "VS Code Extension",
    linkText: "View Marketplace",
    isAIGeneratedImage: false
  },
  {
    id: 5,
    title: "Personal AI Guardian",
    category: "Currently Building",
    description: "Developing a local-first cognitive desktop assistant that can understand user workflows through app activity, browser context, OCR-based screen understanding, and semantic memory systems. The project focuses on building an event-driven cognition architecture capable of tracking workflows, reconstructing timelines, detecting stalled work, and providing intelligent contextual assistance without intrusive monitoring.",
    techstack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "LangGraph", "PaddleOCR", "OpenCV", "Redis", "Electron", "Whisper"],
    image: "/Projects/personal_ai_guardian.png",
    link: "https://github.com/dhruvinhet/PersonalAI",
    github: "https://github.com/dhruvinhet/PersonalAI",
    color: "from-emerald-400 via-teal-400 to-cyan-400",
    icon: Activity,
    installs: "Desktop Copilot",
    linkText: "View Source",
    isAIGeneratedImage: true
  }
];

const PROJECTS = [
  {
    id: 1,
    title: "DeepFake Detection",
    category: "Python, TensorFlow, Flask",
    description: "DeepFake Detection is a Flask‑based web application that classifies face images as Real or Deepfake and explains why. Preprocesses images by resizing to 224×224 and normalizing them, then runs a pre‑trained deepfake model indicating probability. If classified as Deepfake, it uses MediaPipe Face Mesh, Pose and Hands to analyze landmarks, scanning for colour inconsistencies across regions. Option to draw bounding boxes and create heatmaps to highlight suspicious areas. API returns JSON with label, confidence score, text, and diagnostic images.",
    techstack: ["Python", "TensorFlow", "Keras", "Flask", "MediaPipe", "OpenCV", "NumPy", "Matplotlib", "Seaborn", "Werkzeug"],
    image: "/Projects/deepfake.png",
    link: "https://huggingface.co/spaces/dhruvin-patel/DeepFake-Image-Detector",
    color: "from-emerald-600 to-teal-500",
    icon: ExternalLink
  },
  {
    id: 2,
    title: "AI4Image",
    category: "YOLOv8, SAM, React",
    description: "Full‑stack web application for intelligent object detection and extraction from images. The /detect endpoint uses YOLOv8 to detect objects and returns bounding boxes. The /extract endpoint crops the region, passes it to SAM to generate candidate masks, and returns an extracted object with a transparent background along with AI/ML facts. The /refine endpoint lets users refine the mask (red/green points) and recomputes a smoothed map via Gaussian blur. React frontend integrated with Flask API.",
    techstack: ["Flask", "YOLOv8", "SAM", "OpenCV", "NumPy", "PyTorch", "React", "MUI", "Emotion"],
    image: "/Projects/ai4image.png",
    link: "https://huggingface.co/spaces/dhruvin-patel/aies-object-extractor",
    color: "from-purple-600 to-pink-500",
    icon: Sparkles
  },
  {
    id: 3,
    title: "Synexor AI Suite",
    category: "Python, Flask, Multi-Agent",
    description: "Multi‑agent AI platform that generates complete, production‑ready projects from a single prompt. Simple Mode for smaller scripts, Advanced Mode for enterprise-grade projects. Project Manager routes prompts. Advanced mode uses PlannerAgent, ResearchAgent, DataEngineerAgent, MLEngineerAgent, ReviewerAgent, and DocumentationAgent working collaboratively to design UI, models, logic, testing and outputs. The backend writes projects to generated_projects/ and streams progress to a React + Vite frontend via Socket.IO.",
    techstack: ["Flask", "Socket.IO", "React", "Vite", "Gemini 2.0 Flash", "Pandas", "NumPy", "FAISS", "Tailwind CSS"],
    image: "/Projects/synexor.png",
    link: "https://github.com/dhruvinhet",
    color: "from-blue-600 to-cyan-500",
    icon: Github
  },
  {
    id: 4,
    title: "Enterprise RAG",
    category: "Python, FAISS, LLMs",
    description: "Streamlit‑based Multi‑Document AI Assistant for RAG–style QA. File & image upload parses PDF, DOCX, PPTX, TXT. Images are handled with Tesseract and EasyOCR. Extracted text combines with explicit [SOURCE: filename] tags. It splits text using RecursiveCharacterTextSplitter and stores them via FAISS + HuggingFace embeddings. QA matches users query to chunks, passing them to an Ollama llama3 LLM via LangChain (load_qa_chain). Sidebar displays system resources like GPU availability.",
    techstack: ["Streamlit", "PyPDF2", "python-docx", "pytesseract", "LangChain", "HuggingFace", "FAISS", "Ollama (llama3)"],
    image: "/Projects/rag.png",
    link: "https://dhruvinhet-rag.streamlit.app/",
    color: "from-amber-500 to-orange-500",
    icon: ExternalLink
  },
];

export default function Projects() {
  return (
    <section className="relative z-20 bg-[#0a0a0a] py-20 md:py-24 px-6 md:px-12 lg:px-24">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent left-0" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-12 md:mb-16 flex flex-col items-center"
        >
          <span className="px-4 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 text-zinc-400 text-sm tracking-wide uppercase font-semibold mb-6 flex items-center gap-2 backdrop-blur-md">
            Showcase
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter text-center">
            Selected Works
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Featured Active Projects */}
          <div className="md:col-span-2 flex flex-col gap-8 md:gap-12">
            {FEATURED_PROJECTS.map((project) => (
              <FeaturedProjectCard key={project.id} project={project} />
            ))}
          </div>

          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{
        __html: `
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </section>
  );
}

function FeaturedProjectCard({ project }: { project: any }) {
  const Icon = project.icon;
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) / -25);
    y.set((e.clientY - centerY) / -25);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const xSpring = useSpring(x, { stiffness: 100, damping: 25 });
  const ySpring = useSpring(y, { stiffness: 100, damping: 25 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative rounded-[2.5rem] bg-zinc-900/40 border border-zinc-800 flex flex-col md:flex-row backdrop-blur-md overflow-hidden hover:border-blue-500/50 transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-900/20 min-h-[450px] md:min-h-[480px]"
    >
      {/* Animated Glowing Gradient Overlay on Hover */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-blue-500/0 via-indigo-500/10 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 animate-pulse pointer-events-none" />

      {/* Image Section - Half width on Desktop */}
      <div className="relative w-full md:w-[45%] h-64 md:h-auto overflow-hidden bg-zinc-950">

        {project.isAIGeneratedImage && (
          <div className="absolute top-6 left-6 z-20 px-3 py-1.5 rounded-md bg-black/80 border border-yellow-500/50 backdrop-blur-xl flex items-center gap-2 shadow-2xl">
            <AlertTriangle className="w-4 h-4 text-yellow-400" />
            <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-wider">Concept Image • AI Generated</span>
          </div>
        )}

        <motion.img
          src={project.image}
          alt={project.title}
          style={{ x: xSpring, y: ySpring, scale: 1.15 }}
          className="w-full h-full object-cover object-top transition-all duration-[1000ms] pointer-events-none opacity-60 group-hover:opacity-90 group-hover:scale-105"
          // Fallback image in case the user hasn't added it yet
          onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=2088&auto=format&fit=crop"; }}
        />
        {/* Gradient fades image into the dark content area seamlessly */}
        <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-transparent via-zinc-900/40 to-zinc-900/95 md:to-zinc-900/90 pointer-events-none z-10" />
      </div>

      {/* Content Section */}
      <div className="relative z-20 flex-1 p-8 md:p-12 flex flex-col justify-center bg-zinc-900/90 md:bg-zinc-900/40 md:backdrop-blur-none backdrop-blur-xl">

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="inline-flex px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-bold uppercase tracking-widest text-blue-400 items-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.15)] animate-pulse">
            <Icon className="w-4 h-4" />
            {project.category}
          </span>
          <span className="inline-flex px-3 py-2 rounded-full bg-zinc-800/80 border border-zinc-700 text-xs font-bold text-zinc-300">
            {project.installs}
          </span>
        </div>

        <h3 className={`text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r ${project.color} tracking-tight mb-5 group-hover:scale-[1.02] origin-left transition-transform duration-500 drop-shadow-lg`}>
          {project.title}
        </h3>

        <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-8 max-w-2xl font-medium">
          {project.description}
        </p>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 mb-3 block pointer-events-none">Core Tech</h4>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.techstack.map((tech: string) => (
              <span key={tech} className="px-3 py-1.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-xs font-semibold text-zinc-300 pointer-events-none shadow-inner">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-auto flex flex-wrap items-center gap-4 relative z-30">
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold uppercase tracking-wider text-xs md:text-sm transition-all duration-300 shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)] hover:-translate-y-0.5">
            {project.linkText} <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
          {project.github && <a aria-label={`${project.title} on GitHub`} href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center p-3.5 rounded-full bg-zinc-800 border border-zinc-700 hover:bg-white hover:text-black hover:border-white transition-all duration-300 text-zinc-300 hover:-translate-y-0.5">
            <Github className="w-5 h-5" aria-hidden="true" />
          </a>}
        </div>

      </div>
    </motion.div>
  );
}

function ProjectCard({ project, index }: { project: any, index: number }) {
  const Icon = project.icon;
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Reverse movement for parallax push
    x.set((e.clientX - centerX) / -15);
    y.set((e.clientY - centerY) / -15);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const xSpring = useSpring(x, { stiffness: 100, damping: 25 });
  const ySpring = useSpring(y, { stiffness: 100, damping: 25 });

  return (
    <motion.a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative rounded-[2.5rem] bg-zinc-900/40 border border-zinc-800 flex flex-col backdrop-blur-md overflow-hidden hover:border-zinc-700 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-zinc-900/50 min-h-[450px]"
    >
      <div className="absolute inset-0 overflow-hidden rounded-[2.5rem]">
        <motion.img
          src={project.image}
          alt={project.title}
          style={{ x: xSpring, y: ySpring, scale: 1.15 }}
          className="w-full h-full object-cover transition-transform duration-[800ms] pointer-events-none"
        />
      </div>

      {/* Dark gradient base on top of image to make bottom text readable initially */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none z-10" />

      <div className="absolute top-6 right-6 h-14 w-14 rounded-full bg-black/60 border border-white/20 backdrop-blur-xl flex items-center justify-center text-white z-20 group-hover:bg-white group-hover:text-black transition-all duration-500 group-hover:-rotate-12">
        <ArrowUpRight className="w-6 h-6" />
      </div>

      <div className="p-10 relative z-20 mt-auto flex flex-col pointer-events-none">
        {/* These labels are visible normally */}
        <div className="flex items-center justify-between mb-4 group-hover:opacity-0 transition-opacity duration-300">
          <p className="inline-flex px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-700 text-xs font-bold uppercase tracking-widest text-zinc-300 items-center gap-2 backdrop-blur-sm">
            <Icon className="w-4 h-4 text-zinc-400" />
            {project.category}
          </p>
        </div>
        <h3 className="text-3xl font-black text-white tracking-tight drop-shadow-xl group-hover:-translate-y-4 group-hover:opacity-0 transition-all duration-500">
          {project.title}
        </h3>
      </div>

      {/* Highly detailed hover state sliding panel */}
      <div className="absolute inset-0 z-30 bg-zinc-950/95 backdrop-blur-2xl p-8 md:p-10 flex flex-col transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]">
        <div className="relative h-full flex flex-col">
          <h3 className="text-3xl font-bold text-white mb-6 tracking-tight flex-shrink-0">
            <span className={`text-transparent bg-clip-text bg-gradient-to-r ${project.color}`}>
              {project.title}
            </span>
          </h3>

          {/* Scrollable details wrapper */}
          <div className="flex-1 overflow-y-auto mb-4 pr-4 scrollbar-hide space-y-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 mb-3 block pointer-events-none">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.techstack.map((tech: string) => (
                  <span key={tech} className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300 pointer-events-none">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500 mb-3 block pointer-events-none">Architecture & Details</h4>
              <p className="text-zinc-400 text-sm leading-relaxed pointer-events-none">
                {project.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-zinc-300 font-bold uppercase tracking-wider text-xs border-t border-zinc-900/50 pt-6 mt-auto pointer-events-none">
            View Project <ArrowUpRight className="w-4 h-4 ml-1" />
          </div>
        </div>
      </div>
    </motion.a>
  );
}
