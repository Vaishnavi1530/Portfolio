import React, { useState, useEffect } from 'react';
import Section from './components/Section';
import { 
  Mail, Linkedin, MapPin, 
  Cpu, Code, Zap, BookOpen, Award, Trophy,
  Menu, X, Briefcase, ExternalLink, ArrowRight
} from './components/Icons';

// --- Data Definitions ---

const educationData = [
  {
    institution: "Adichunchanagiri Institute of Technology",
    degree: "B.E. Electronics & Communication",
    duration: "2022 – 2026",
    description: "Specializing in embedded systems and digital communication."
  },
  {
    institution: "St. Mary’s PU College",
    degree: "Pre-University (Science)",
    duration: "Completed",
    location: "Chikkamagaluru",
    description: "Focus on Physics, Chemistry, Mathematics."
  },
  {
    institution: "St. Mary’s High School",
    degree: "Secondary School",
    duration: "Completed",
    location: "Chikkamagaluru",
    description: "Foundation in academics and leadership."
  }
];

// Removed duplicates, kept distinct experiences
const internshipsData = [
  {
    role: "Data Analytics Virtual Intern",
    company: "Edunet Foundation",
    tag: "AI & Data",
    duration: "04/2025 – 05/2025",
    points: [
      "Analyzed sustainability datasets using Python and AI methodologies.",
      "Developed insights for green energy applications.",
      "Completed intensive 4-week training on data pipelines."
    ]
  },
  {
    role: "Embedded Systems Intern",
    company: "Loginware Softtec Pvt.Ltd.",
    tag: "IoT & Hardware",
    duration: "11/2024 – 11/2024",
    points: [
      "Engineered IoT connectivity between hardware endpoints and cloud services.",
      "Programmed microcontrollers for real-time data transmission.",
      "Optimized firmware for low-power communication protocols."
    ]
  }
];

const projectsData = [
  {
    title: "Wireless EV Charging System",
    category: "Sustainable Tech",
    summary: "A next-gen charging solution for Electric Vehicles using magnetic resonance coupling.",
    points: [
      "Optimized inductive coil geometry for maximum power transfer.",
      "Simulated dynamic in-motion charging scenarios.",
      "Integrated load management with smart grid prototypes."
    ]
  },
  {
    title: "FPGA Hardware Trojan Detection",
    category: "Cybersecurity",
    status: "R&D",
    summary: "Security framework analyzing power signatures to detect malicious hardware modifications.",
    points: [
      "Utilized side-channel analysis to identify power anomalies.",
      "Developed Verilog testbenches for Trojan simulation.",
      "Creating automated detection algorithms for FPGA integrity."
    ]
  }
];

const allSkills = [
  { name: "Digital Circuits", type: "core" },
  { name: "Verilog / FPGA", type: "core" },
  { name: "Embedded Systems", type: "core" },
  { name: "C / C++", type: "code" },
  { name: "Python", type: "code" },
  { name: "Hardware Security", type: "tech" },
  { name: "IoT Protocols", type: "tech" },
  { name: "Data Analytics", type: "tech" },
  { name: "MATLAB", type: "code" }
];

const achievements = [
  "Captained University Handball Team",
  "3rd Place - State Handball Championship",
  "Cloud Computing Certification",
  "Python Programming Certification"
];

// --- Components ---

const ProjectCard = ({ project }: { project: any }) => (
  <div className="group bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-teal-500 hover:shadow-2xl hover:shadow-teal-900/10 transition-all duration-500">
    <div className="p-8">
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-bold tracking-widest text-teal-600 uppercase bg-teal-50 px-3 py-1 rounded-full">
          {project.category}
        </span>
        {project.status && (
          <span className="flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase bg-amber-50 px-3 py-1 rounded-full border border-amber-100">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
            {project.status}
          </span>
        )}
      </div>
      
      <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors">
        {project.title}
      </h3>
      <p className="text-slate-600 mb-6 leading-relaxed">
        {project.summary}
      </p>
      
      <div className="space-y-3">
        {project.points.map((pt: string, i: number) => (
            <div key={i} className="flex gap-3 text-sm text-slate-500 group-hover:text-slate-700 transition-colors">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-2 shrink-0"></div>
              <span>{pt}</span>
            </div>
        ))}
      </div>
    </div>
  </div>
);

const TimelineItem = ({ data, last }: { data: any, last: boolean }) => (
  <div className="relative pl-8 md:pl-0">
    {/* Desktop Timeline Line */}
    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 -ml-px"></div>
    
    <div className={`md:flex items-center justify-between ${last ? '' : 'mb-12'}`}>
       {/* Left Side (Date/Inst for odd, Content for even) */}
       <div className="md:w-1/2 md:pr-12 md:text-right mb-4 md:mb-0">
          <h3 className="text-xl font-bold text-slate-900">{data.role || data.degree}</h3>
          <p className="text-teal-600 font-medium">{data.company || data.institution}</p>
          <span className="inline-block mt-2 px-3 py-1 bg-slate-100 text-slate-500 text-xs font-mono rounded-md border border-slate-200">
             {data.duration}
          </span>
       </div>

       {/* Center Dot */}
       <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-white border-4 border-teal-500 -ml-[5px] md:-ml-2 z-10"></div>

       {/* Right Side */}
       <div className="md:w-1/2 md:pl-12">
          {data.description && <p className="text-slate-600">{data.description}</p>}
          {data.points && (
            <ul className="space-y-2 mt-2">
              {data.points.map((p: string, i: number) => (
                <li key={i} className="text-sm text-slate-600 leading-relaxed flex gap-2">
                  <span className="text-teal-400">›</span> {p}
                </li>
              ))}
            </ul>
          )}
       </div>
    </div>
  </div>
);

// --- Main App ---

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans text-slate-900 overflow-x-hidden bg-white">
      
      {/* Dynamic Background Pattern */}
      <div className="fixed inset-0 z-0 bg-white bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_100%_200px,#ccfbf1,transparent)] opacity-40"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_0%_800px,#e0f2fe,transparent)] opacity-40"></div>
      </div>

      {/* Floating Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'pt-4' : 'pt-6'}`}>
        <div className={`max-w-5xl mx-auto px-6 transition-all duration-300 ${scrolled ? '' : ''}`}>
          <div className={`flex justify-between items-center rounded-full px-6 py-3 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-xl shadow-slate-200/50 border border-white/50' : 'bg-transparent'}`}>
            
            <a href="#" className="text-xl font-bold tracking-tight z-50">
              vaishnavi<span className="text-teal-500">.ms</span>
            </a>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1">
              {['About', 'Experience', 'Projects', 'Skills'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors relative group"
                >
                  {item}
                  <span className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-teal-500 transition-all duration-300 group-hover:w-1/2 group-hover:-translate-x-1/2"></span>
                </a>
              ))}
              <div className="w-px h-4 bg-slate-200 mx-2"></div>
              <a href="#contact" className="px-5 py-2 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-teal-600 transition-colors shadow-lg shadow-teal-900/10">
                Contact
              </a>
            </div>

            {/* Mobile Toggle */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="md:hidden p-2 text-slate-900 z-50"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-white/95 backdrop-blur-xl transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden flex items-center justify-center`}>
          <div className="flex flex-col space-y-8 text-center">
            {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsMenuOpen(false)}
                className="text-3xl font-light text-slate-900 hover:text-teal-600 tracking-tight"
              >
                {item}
              </a>
            ))}
          </div>
      </div>

      {/* Hero Section */}
      <header className="relative pt-40 pb-20 md:pt-52 md:pb-32 px-6 flex flex-col items-center justify-center text-center z-10">
        <div className="animate-slide-up">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold tracking-wider uppercase mb-8 border border-teal-100">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
              Available for Hire
           </div>
           
           <h1 className="text-6xl md:text-8xl font-extrabold text-slate-900 tracking-tighter mb-6 leading-[0.9]">
             Vaishnavi <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-emerald-600">M S</span>
           </h1>
           
           <p className="max-w-xl mx-auto text-xl text-slate-500 font-light mb-10 leading-relaxed">
             Electronics & Communication Engineer fusing <strong className="text-slate-900 font-semibold">hardware security</strong> with <strong className="text-slate-900 font-semibold">data intelligence</strong>.
           </p>

           <div className="flex items-center justify-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                 <MapPin className="w-4 h-4 text-teal-500" />
                 <span>Chikkamagaluru, India</span>
              </div>
           </div>
        </div>
      </header>

      {/* About Section */}
      <Section id="about" className="py-24">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_0_50px_-12px_rgba(0,0,0,0.1)] border border-slate-100 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-teal-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50"></div>
             
             <div className="relative z-10">
               <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                 <span className="w-8 h-1 bg-teal-500 rounded-full"></span>
                 The Narrative
               </h2>
               <div className="prose prose-lg text-slate-600 leading-relaxed mb-12">
                 <p>
                   I stand at the intersection of bits and atoms. My journey in Electronics and Communication Engineering has been driven by a singular curiosity: <span className="text-slate-900 font-medium italic">how can we make hardware smarter and more secure?</span>
                 </p>
                 <p className="mt-4">
                   From optimizing embedded systems to analyzing data patterns for sustainability, I enjoy tackling complex problems that require a deep understanding of both the physical and digital worlds.
                 </p>
               </div>

               <div className="grid md:grid-cols-3 gap-6 pt-8 border-t border-slate-100">
                  {educationData.map((edu, i) => (
                    <div key={i} className="group">
                       <div className="text-sm font-bold text-slate-900 mb-1">{edu.degree}</div>
                       <div className="text-xs text-teal-600 mb-2">{edu.institution}</div>
                       <div className="text-xs text-slate-400">{edu.duration}</div>
                    </div>
                  ))}
               </div>
             </div>
          </div>
        </div>
      </Section>

      {/* Experience Timeline */}
      <Section id="experience">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-slate-900">Experience</h2>
             <p className="text-slate-500 mt-2">Professional Journey & Internships</p>
          </div>
          
          <div className="relative">
             {internshipsData.map((job, idx) => (
                <TimelineItem key={idx} data={job} last={idx === internshipsData.length - 1} />
             ))}
          </div>
        </div>
      </Section>

      {/* Projects Grid */}
      <Section id="projects" className="bg-slate-50">
         <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
              <div>
                <h2 className="text-3xl font-bold text-slate-900">Featured Projects</h2>
                <p className="text-slate-500 mt-2">Technical breakthroughs and experiments.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
               {projectsData.map((project, idx) => (
                 <ProjectCard key={idx} project={project} />
               ))}
            </div>
         </div>
      </Section>

      {/* Skills & Achievements */}
      <Section id="skills">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16">
           
           {/* Skills Cloud */}
           <div>
              <h2 className="text-2xl font-bold mb-8">Technical Arsenal</h2>
              <div className="flex flex-wrap gap-3">
                 {allSkills.map((skill, i) => (
                    <span 
                      key={i} 
                      className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all hover:scale-105 cursor-default
                        ${skill.type === 'core' ? 'bg-slate-900 text-white border-slate-900' : 
                          skill.type === 'code' ? 'bg-teal-50 text-teal-700 border-teal-100' : 
                          'bg-white text-slate-600 border-slate-200'}`}
                    >
                      {skill.name}
                    </span>
                 ))}
              </div>
              
              <div className="mt-8 flex gap-4 text-xs font-medium text-slate-400">
                 <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-slate-900"></span> Core</span>
                 <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-teal-100"></span> Code</span>
                 <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-slate-200"></span> Tools</span>
              </div>
           </div>

           {/* Achievements List */}
           <div className="bg-slate-900 text-slate-300 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                 <Trophy className="w-24 h-24" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-8 relative z-10">Distinctions</h2>
              <ul className="space-y-4 relative z-10">
                 {achievements.map((item, i) => (
                   <li key={i} className="flex items-center gap-4 py-2 border-b border-slate-800 last:border-0">
                      <Award className="w-5 h-5 text-teal-400 shrink-0" />
                      <span>{item}</span>
                   </li>
                 ))}
              </ul>
           </div>

        </div>
      </Section>

      {/* Contact Footer */}
      <Section id="contact" className="pb-0 mb-0">
         <div className="max-w-3xl mx-auto text-center pb-24">
            <h2 className="text-4xl font-bold mb-8">Let's Build Something.</h2>
            <div className="grid sm:grid-cols-2 gap-4">
               <a href="mailto:vaishnavims152003@gmail.com" className="flex items-center justify-center gap-3 p-5 rounded-2xl bg-slate-900 text-white hover:bg-teal-600 transition-all group">
                  <Mail className="w-5 h-5" />
                  <span className="font-medium">Send Email</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-2 group-hover:ml-0 transition-all" />
               </a>
               <a href="https://www.linkedin.com/in/vaishnavi-m-s-002aba257" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 p-5 rounded-2xl bg-white border border-slate-200 text-slate-900 hover:border-slate-900 transition-all">
                  <Linkedin className="w-5 h-5" />
                  <span className="font-medium">LinkedIn Profile</span>
                  <ExternalLink className="w-4 h-4 text-slate-400" />
               </a>
            </div>
         </div>
         
         <footer className="border-t border-slate-100 py-8 text-center text-slate-400 text-sm bg-white">
            <p>© {new Date().getFullYear()} Vaishnavi M S. All rights reserved.</p>
         </footer>
      </Section>

    </div>
  );
}

export default App;