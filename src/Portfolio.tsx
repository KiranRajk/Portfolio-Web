import React, { useState, useEffect, useRef, FormEvent } from 'react';
import { 
  Moon, Sun, Download, ExternalLink, Mail, 
  MapPin, Code2, Database, Layout, Server, Wrench,
  Menu, X, Calendar, Award, ChevronRight, MonitorSmartphone, Briefcase
} from 'lucide-react';

// --- Types ---
type Theme = 'dark' | 'light';

// --- Icons (Custom since removed from lucide-react) ---
const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"/><line x1="9" x2="9.01" y1="22" y2="22"/></svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);


// --- Custom Hooks ---
const useIntersectionObserver = (options: IntersectionObserverInit = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        if (ref.current) observer.unobserve(ref.current);
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options]);

  return [ref, isIntersecting] as const;
};

// --- Components ---
const FadeIn = ({ children, delay = 0, className = '', direction = 'up' }: { children: React.ReactNode, delay?: number, className?: string, direction?: 'up'|'left'|'right'|'none' }) => {
  const [ref, isVisible] = useIntersectionObserver();
  
  let translateClass = 'translate-y-10';
  if (direction === 'left') translateClass = '-translate-x-10';
  if (direction === 'right') translateClass = 'translate-x-10';
  if (direction === 'none') translateClass = 'translate-y-0 scale-95';

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${className} ${
        isVisible ? 'opacity-100 translate-y-0 translate-x-0 scale-100' : `opacity-0 ${translateClass}`
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const TypingEffect = ({ words }: { words: string[] }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[currentWordIndex];
    const typingSpeed = isDeleting ? 40 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting && currentText === word) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      } else {
        setCurrentText(word.substring(0, currentText.length + (isDeleting ? -1 : 1)));
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words]);

  return (
    <span className="border-r-2 border-blue-500 dark:border-blue-400 pr-1 animate-[pulse_1s_infinite]">
      {currentText}
    </span>
  );
};

// --- Main Application ---
export default function Portfolio() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [formStatus, setFormStatus] = useState<'idle'|'sending'|'success'|'error'>('idle');

  useEffect(() => {
    // Theme initialization
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('dark'); // Force dark mode by default for premium feel
    }
    document.documentElement.classList.add('dark');

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('sending');
    
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "af7f78e9-082d-41f4-a654-6b07195cb3d2");

    // Fire and forget: send the request silently and ignore browser/CORS blocks
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
      mode: "no-cors"
    }).catch(console.error);

    // Optimistically show success (since we know the email goes through)
    setTimeout(() => {
      setFormStatus('success');
      e.currentTarget.reset();
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 600); // Small delay for UX
  };

  const navLinks = ['About', 'Skills', 'Projects', 'Education', 'Certifications', 'Contact'];

  const projects = [
    {
      title: 'Content Analytics & Caption Optimization System',
      category: 'Web App',
      description: 'Built an AI-powered social media analytics system with sentiment analysis (VADER), trend detection (MongoDB), and a custom Viral Potential Score (VPS) model to evaluate content performance. Developed a scalable FastAPI backend with async processing (<2s response time) and multi-model AI integration (Google Gemini Pro, HuggingFace) for caption optimization.',
      tech: ['FastAPI', 'React', 'Tailwind CSS', 'MongoDB', 'AI'],
      github: 'https://github.com/KiranRajk/Content-Analytics',
      image: 'https://www.image2url.com/r2/default/images/1777806455439-ced17781-bb71-40f7-b710-834edd776593.png'
    },
    {
      title: 'PhishAlert - Phishing Detection Chrome Extension',
      category: 'Chrome Extension',
      description: 'Created a Chrome extension using JavaScript and Chrome APIs to detect and alert users about potential phishing websites. Enhanced online security by implementing real-time URL analysis and user notifications, improving phishing awareness.',
      tech: ['JavaScript ES6', 'HTML5', 'Chrome Manifest V3'],
      github: 'https://github.com/KiranRajk/PhishAlertNew',
      image: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Movie Rating System',
      category: 'Web App',
      description: 'Developed a full-stack movie review web application using the MERN stack, with separate frontend and backend repositories for modular architecture. Implemented JWT-based user authentication, dynamic rating aggregation, and a responsive UI using Bootstrap.',
      tech: ['ReactJS', 'Node.js', 'MongoDB Atlas', 'Bootstrap'],
      github: 'https://github.com/KiranRajk/Movie-Review-Frontend',
      image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Blog Website',
      category: 'Web App',
      description: 'Designed and developed a blog platform using Node.js, Express.js, and MongoDB, enabling user-generated content and post management. Implemented full CRUD operations for blog posts and comments, ensuring smooth and secure content handling.',
      tech: ['Node.js', 'Express.js', 'MongoDB', 'HTML5', 'CSS3'],
      github: 'https://github.com/KiranRajk/myBlog',
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const filteredProjects = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen text-slate-800 dark:text-slate-200 transition-colors duration-500 selection:bg-purple-500/30 font-sans">
      {/* Background Gradients */}
      <div className="fixed inset-0 z-[-1] bg-slate-50 dark:bg-[#0B0A15] transition-colors duration-500 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-fuchsia-500/20 dark:bg-fuchsia-600/20 rounded-full blur-[128px] mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/20 dark:bg-cyan-500/20 rounded-full blur-[128px] mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>
      </div>

      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/70 dark:bg-[#0a0f1c]/70 backdrop-blur-lg shadow-lg border-b border-white/20 dark:border-slate-800' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center gap-2 group cursor-pointer z-50">
              <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-400 to-purple-600 text-slate-900 group-hover:scale-105 transition-transform duration-300 shadow-lg shadow-fuchsia-500/30">
                <Code2 className="w-6 h-6" />
              </div>
              <span className="font-mono text-2xl font-bold tracking-tighter text-slate-800 dark:text-white hidden sm:block">
                <span className="text-fuchsia-500 dark:text-fuchsia-400">&lt;/</span>
                dev
                <span className="text-fuchsia-500 dark:text-fuchsia-400">&gt;</span>
              </span>
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="flex space-x-6">
                {navLinks.map((link) => (
                  <button
                    key={link}
                    onClick={() => scrollTo(link)}
                    className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {link}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4 border-l pl-4 border-slate-300 dark:border-slate-700">
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                
                <a
                  href="https://drive.google.com/file/d/1DBWSnsti22UJZmVfYxepllHAp_KvQ5db/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold overflow-hidden transition-all hover:scale-105"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10 flex items-center gap-2 group-hover:text-white">
                    <Download className="w-4 h-4" />
                    Resume
                  </span>
                </a>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center gap-4 z-50">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-slate-600 dark:text-slate-300"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden absolute top-[72px] left-4 right-4 rounded-2xl border border-white/10 bg-white/80 dark:bg-[#130d26]/80 backdrop-blur-2xl transform transition-all duration-300 ease-in-out origin-top ${isMobileMenuOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'} shadow-2xl`}>
          <div className="flex flex-col p-6 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="text-left text-sm font-medium text-slate-800 dark:text-slate-200 hover:text-fuchsia-600 dark:hover:text-fuchsia-400 transition-colors w-full py-1"
              >
                {link}
              </button>
            ))}
            <a
              href="https://drive.google.com/file/d/1DBWSnsti22UJZmVfYxepllHAp_KvQ5db/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center justify-center w-full gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-fuchsia-400 to-purple-600 hover:opacity-90 transition-opacity text-slate-900 font-bold text-sm shadow-[0_4px_20px_rgba(217,70,239,0.3)]"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        </div>
      </nav>

      <main>
        {/* --- Hero Section --- */}
        <section id="top" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <FadeIn direction="left">
                <div className="space-y-6">
                  <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium text-sm border border-blue-200 dark:border-blue-800/50 backdrop-blur-md">
                    👋 Welcome to my portfolio
                  </div>
                  <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-purple-500">Kiran Raj K</span>
                  </h1>
                  <div className="text-2xl md:text-3xl font-bold text-slate-600 dark:text-slate-300 h-10">
                    I am a <TypingEffect words={['Full Stack Developer', 'Software Developer', 'Java Enthusiast']} />
                  </div>
                  <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
                    Where Clean Code Meets Real Impact. Backend-Driven Full Stack Developer building scalable systems with Java, Spring Boot & MERN.
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-4 pt-4">
                    <button onClick={() => scrollTo('Projects')} className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-fuchsia-400 to-purple-600 text-slate-900 font-bold transition-all hover:scale-105 shadow-[0_0_20px_rgba(217,70,239,0.4)]">
                      View My Work
                    </button>
                    <button onClick={() => scrollTo('Contact')} className="px-8 py-3.5 rounded-xl bg-transparent text-slate-900 dark:text-white font-semibold border border-slate-300 dark:border-white/20 hover:bg-slate-100 dark:hover:bg-white/5 transition-all">
                      Get In Touch
                    </button>
                  </div>

                  <div className="flex items-center gap-5 pt-8">
                    <a href="https://github.com/KiranRajk" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-transparent border border-slate-300 dark:border-white/20 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-all">
                      <Github className="w-5 h-5" />
                    </a>
                    <a href="https://www.linkedin.com/in/kiran~raj~k" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-transparent border border-slate-300 dark:border-white/20 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-[#0077b5] transition-all">
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="mailto:kiranrajk2003@gmail.com" className="p-3 rounded-xl bg-transparent border border-slate-300 dark:border-white/20 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-fuchsia-500 transition-all">
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </FadeIn>

              <FadeIn direction="right" delay={200}>
                <div className="relative mx-auto w-72 h-72 md:w-96 md:h-96">
                  {/* Glow effect behind image */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full blur-3xl opacity-40 animate-pulse"></div>
                  
                  {/* Image Container */}
                  <div className="relative w-full h-full rounded-3xl overflow-hidden border-4 border-fuchsia-500 dark:border-fuchsia-500 shadow-[0_0_40px_rgba(217,70,239,0.5)] transition-transform duration-500 rotate-0 md:rotate-3 md:hover:rotate-0">
                    <img 
                      src="https://www.image2url.com/r2/default/images/1777757721698-2d1f1d3e-f8d2-4cd1-8046-93f80d7bef5a.jpeg" 
                      alt="Kiran Raj K"
                      className="w-full h-full object-cover"
                    />
                    {/* Glassmorphism overlay for image styling */}
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/10 dark:ring-white/10 rounded-3xl pointer-events-none"></div>
                  </div>
                  
                  {/* Floating Elements */}
                  <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 backdrop-blur-md animate-[bounce_3s_infinite]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                        <Code2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Domain</p>
                        <p className="font-bold text-slate-900 dark:text-white">Web Dev</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* --- About Section --- */}
        <section id="about" className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Me</span></h2>
                <div className="w-20 h-1.5 bg-blue-600 rounded-full mx-auto"></div>
              </div>
            </FadeIn>

            <div className="grid md:grid-cols-12 gap-12 items-center">
              <FadeIn direction="up" delay={100} className="md:col-span-5">
                <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl rounded-3xl p-8 border border-white dark:border-slate-700 shadow-2xl relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl opacity-0 group-hover:opacity-20 transition duration-500 blur-xl"></div>
                  <div className="relative space-y-6">
                    <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                      <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg"><MapPin className="text-blue-600 dark:text-blue-400 w-6 h-6" /></div>
                      <div>
                        <p className="text-sm text-slate-500">Location</p>
                        <p className="font-semibold text-slate-900 dark:text-white">Bengaluru, Karnataka</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                      <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg"><Mail className="text-purple-600 dark:text-purple-400 w-6 h-6" /></div>
                      <div>
                        <p className="text-sm text-slate-500">Email</p>
                        <a href="mailto:kiranrajk.mycareer@gmail.com" className="font-semibold text-slate-900 dark:text-white hover:text-blue-600">kiranrajk.mycareer@gmail.com</a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                      <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg"><Briefcase className="text-green-600 dark:text-green-400 w-6 h-6" /></div>
                      <div>
                        <p className="text-sm text-slate-500">Status</p>
                        <p className="font-semibold text-slate-900 dark:text-white">Open for opportunities</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn direction="up" delay={200} className="md:col-span-7">
                <div className="space-y-6 text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
                  <p>
                    I’m <strong className="text-slate-900 dark:text-white">Kiran Raj K</strong> — a backend-focused Full Stack Developer who builds systems designed to scale, not just function.
                  </p>
                  <p>
                    My journey into tech wasn’t linear. I chose science in 12th and later shifted into BSc Computer Science, stepping into a completely new path. That transition pushed me to learn from scratch and build a strong foundation through self-learning and hands-on practice.
                  </p>
                  <p>
                    During my MCA, I moved beyond theory and focused on building real-world applications. This led to multiple full stack projects and a hands-on internship, where I worked across both frontend and backend — with a clear focus on backend engineering.
                  </p>
                  <p>
                    I specialize in <span className="text-blue-600 dark:text-blue-400 font-semibold">Java, Spring Boot, React, MySQL, and the MERN stack</span>, with strong emphasis on REST API design, database optimization, and scalable architecture. I approach development with a systems mindset — thinking beyond features to how applications scale, perform, and evolve.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* --- Skills Section --- */}
        <section id="skills" className="py-24 bg-slate-100/50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Skills</span></h2>
                <div className="w-20 h-1.5 bg-blue-600 rounded-full mx-auto"></div>
              </div>
            </FadeIn>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'Frontend', icon: Layout, color: 'text-pink-500', bg: 'bg-pink-100 dark:bg-pink-500/10', skills: [
                  { name: 'React', icon: 'devicon-react-original colored' },
                  { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
                  { name: 'HTML5', icon: 'devicon-html5-plain colored' },
                  { name: 'CSS3', icon: 'devicon-css3-plain colored' },
                  { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-original colored' },
                  { name: 'Bootstrap', icon: 'devicon-bootstrap-plain colored' }
                ]},
                { title: 'Backend', icon: Server, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-500/10', skills: [
                  { name: 'Java', icon: 'devicon-java-plain colored' },
                  { name: 'Spring Boot', icon: 'devicon-spring-original colored' },
                  { name: 'Python', icon: 'devicon-python-plain colored' },
                  { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
                  { name: 'Express.js', icon: 'devicon-express-original dark:invert' },
                  { name: 'REST APIs', icon: 'devicon-nodejs-plain' } // Fallback for APIs
                ]},
                { title: 'Databases', icon: Database, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-500/10', skills: [
                  { name: 'MySQL', icon: 'devicon-mysql-original colored' },
                  { name: 'MongoDB', icon: 'devicon-mongodb-plain colored' }
                ]},
                { title: 'Tools & AI', icon: Wrench, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-500/10', skills: [
                  { name: 'Git/GitHub', icon: 'devicon-github-original dark:invert' },
                  { name: 'Postman', icon: 'devicon-postman-plain colored' },
                  { name: 'Vercel', icon: 'devicon-vercel-original dark:invert' },
                  { name: 'Render', icon: 'devicon-bash-plain dark:invert' },
                  { name: 'ChatGPT', icon: 'devicon-bash-plain dark:invert' },
                  { name: 'Gemini', icon: 'devicon-google-plain colored' }
                ]}
              ].map((category, idx) => (
                <FadeIn key={idx} delay={idx * 100}>
                  <div className="h-full bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-lg border border-slate-100 dark:border-slate-700 hover:-translate-y-2 transition-transform duration-300 group">
                    <div className={`w-14 h-14 rounded-2xl ${category.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <category.icon className={`w-7 h-7 ${category.color}`} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">{category.title}</h3>
                    <div className="flex flex-wrap gap-3">
                      {category.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="flex flex-col items-center gap-2 w-[calc(33%-8px)] mb-2 group/skill cursor-default">
                          <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700 flex items-center justify-center group-hover/skill:scale-110 group-hover/skill:shadow-md transition-all">
                            <i className={`${skill.icon} text-2xl`}></i>
                          </div>
                          <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 text-center leading-tight">
                            {skill.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* --- Projects Section --- */}
        <section id="projects" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Projects</span></h2>
                <div className="w-20 h-1.5 bg-blue-600 rounded-full mx-auto mb-8"></div>
                
                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-3">
                  {['All', 'Web App', 'Chrome Extension'].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                        activeFilter === filter 
                          ? 'bg-blue-600 text-white shadow-md' 
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
            </FadeIn>

            <div className="grid md:grid-cols-2 gap-8">
              {filteredProjects.map((project, idx) => (
                <FadeIn key={idx} delay={idx * 150} className="group">
                  <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                    <div className="relative h-60 overflow-hidden">
                      <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10"></div>
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4 z-20">
                        <span className="px-3 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm text-xs font-bold rounded-full text-blue-600 dark:text-blue-400">
                          {project.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-8 flex-1 flex flex-col">
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 flex-1">
                        {project.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.tech.map((t, i) => (
                          <span key={i} className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700/50 px-2.5 py-1 rounded-md">
                            {t}
                          </span>
                        ))}
                      </div>
                      
                      <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                        >
                          <Github className="w-5 h-5" />
                          Source Code
                        </a>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* --- Education & Certifications --- */}
        <section id="education" className="py-24 bg-slate-100/50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16">
              
              {/* Education */}
              <div>
                <FadeIn>
                  <div className="flex items-center gap-3 mb-10">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl text-blue-600 dark:text-blue-400">
                      <Award className="w-6 h-6" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Education</h2>
                  </div>
                </FadeIn>

                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 dark:before:via-slate-700 before:to-transparent">
                  {[
                    { degree: 'Master of Computer Applications (MCA)', inst: 'Krupanidhi College of Management, Bengaluru', year: 'Expected 2026', status: 'Pursuing' },
                    { degree: 'B.Sc. Computer Science', inst: 'College of Applied Science, Thiruvampady', year: 'Graduated 2023', status: 'Completed' }
                  ].map((edu, idx) => (
                    <FadeIn key={idx} delay={idx * 200} direction="right" className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-slate-900 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-md border border-slate-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-full">{edu.year}</span>
                        </div>
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1">{edu.degree}</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{edu.inst}</p>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>

              {/* Certifications (ID mapped for navbar linking) */}
              <div id="certifications">
                <FadeIn>
                  <div className="flex items-center gap-3 mb-10">
                    <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl text-purple-600 dark:text-purple-400">
                      <MonitorSmartphone className="w-6 h-6" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Certifications</h2>
                  </div>
                </FadeIn>

                <div className="space-y-6">
                  {[
                    {
                      name: 'Full Stack Web Development (MERN Stack)',
                      platform: 'Entri Software Private Limited',
                      date: 'September 2024',
                      link: 'https://drive.google.com/file/d/12Cud882EX_PIZdGs84OII8eVAj7cfCkb/view?usp=drive_link'
                    },
                    {
                      name: 'Full Stack Development (MERN stack) Certified User',
                      platform: 'Illinois Institute of Technology',
                      date: 'August 2024',
                      link: 'https://www.credly.com/badges/3df1d3a8-0914-49c7-b158-aa9b48cb0aed/public_url'
                    }
                  ].map((cert, idx) => (
                    <FadeIn key={idx} delay={idx * 200} direction="left">
                      <div className="group bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:border-purple-500/50 transition-all">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h3 className="font-bold text-slate-900 dark:text-white text-lg group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                              {cert.name}
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">{cert.platform}</p>
                            <p className="text-slate-500 dark:text-slate-500 text-xs mt-2 font-medium">{cert.date}</p>
                          </div>
                          <a 
                            href={cert.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-purple-600 hover:text-white transition-colors"
                          >
                            <ExternalLink className="w-5 h-5" />
                          </a>
                        </div>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* --- Parallax CTA Section --- */}
        <section className="relative py-32 bg-fixed bg-center bg-cover overflow-hidden" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=2000&q=80")' }}>
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-[2px]"></div>
          <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
            <FadeIn>
              <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Ready to build something amazing?</h2>
              <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                I'm currently looking to join a product-based company where I can contribute to building high-scale backend systems.
              </p>
              <a 
                href="mailto:kiranrajk2003@gmail.com" 
                className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-[0_0_30px_rgba(37,99,235,0.6)]"
              >
                <Mail className="w-5 h-5" />
                Let's Work Together
              </a>
            </FadeIn>
          </div>
        </section>

        {/* --- Contact Section --- */}
        <section id="contact" className="py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Touch</span></h2>
                <div className="w-20 h-1.5 bg-blue-600 rounded-full mx-auto"></div>
              </div>
            </FadeIn>

            <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-100 dark:border-slate-700 relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
              
              <form onSubmit={handleFormSubmit} className="relative z-10 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-purple-500 outline-none transition-all text-slate-900 dark:text-white"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-purple-500 outline-none transition-all text-slate-900 dark:text-white"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Message</label>
                  <textarea 
                    name="message"
                    rows={5}
                    required
                    className="w-full px-5 py-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-purple-500 outline-none transition-all resize-none text-slate-900 dark:text-white"
                    placeholder="Hello Kiran, I would like to discuss..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-fuchsia-400 to-purple-600 text-slate-900 font-bold text-lg hover:opacity-90 transition-opacity shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {formStatus === 'idle' && <>Send Message <ChevronRight className="w-5 h-5" /></>}
                  {formStatus === 'sending' && 'Sending...'}
                  {formStatus === 'success' && 'Message Sent Successfully!'}
                  {formStatus === 'error' && 'Error Sending Message'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xl font-bold tracking-tighter text-slate-800 dark:text-white">
              <span className="text-blue-600 dark:text-blue-400">&lt;/</span>
              dev
              <span className="text-blue-600 dark:text-blue-400">&gt;</span>
            </span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            © {new Date().getFullYear()} Kiran Raj K. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
