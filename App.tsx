import React from 'react';
import Navbar from './components/Navbar';
import BackgroundMesh from './components/BackgroundMesh';
import { PERSONAL_INFO, SKILLS, CERTIFICATES, AWARDS, EXPERIENCE, EDUCATION, PROJECTS } from './constants';
import SkillCard from './components/SkillCard';
import ProjectGrid from './components/ProjectGrid';
import ExperienceTimeline from './components/ExperienceTimeline';
import { ArrowRight, Download, Mail, Linkedin, Github, MapPin, Award } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleDownloadResume = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    
    // Construct resume content from constants
    const content = [
        `Name: ${PERSONAL_INFO.name}`,
        `Role: ${PERSONAL_INFO.role}`,
        `Email: ${PERSONAL_INFO.email}`,
        `Phone: ${PERSONAL_INFO.phone}`,
        `LinkedIn: ${PERSONAL_INFO.linkedin}`,
        `GitHub: ${PERSONAL_INFO.github}`,
        `Location: ${PERSONAL_INFO.location}`,
        `\nOBJECTIVE\n${PERSONAL_INFO.objective}`,
        `\nEXPERIENCE\n${EXPERIENCE.map(exp => `${exp.role} at ${exp.company} (${exp.period})\n${exp.location}\n${exp.description.map(d => `- ${d}`).join('\n')}`).join('\n\n')}`,
        `\nEDUCATION\n${EDUCATION.map(edu => `${edu.degree}\n${edu.institution}, ${edu.location}\n${edu.period} | ${edu.grade}`).join('\n\n')}`,
        `\nSKILLS\n${SKILLS.map(s => `${s.category}: ${s.skills.join(', ')}`).join('\n')}`,
        `\nPROJECTS\n${PROJECTS.map(p => `${p.title} (${p.type}) - ${p.period}\nTech: ${p.tech.join(', ')}\n${p.description.map(d => `- ${d}`).join('\n')}`).join('\n\n')}`,
        `\nAWARDS\n${AWARDS.map(a => `${a.title} (${a.year}): ${a.description}`).join('\n')}`,
        `\nCERTIFICATIONS\n${CERTIFICATES.map(c => `- ${c}`).join('\n')}`
    ].join('\n\n');

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Sujan_Chowdary_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative min-h-screen font-sans text-gray-100 selection:bg-blue-500/30">
      <BackgroundMesh />
      <Navbar />

      <main className="relative z-10">
        
        {/* HERO SECTION */}
        <section id="home" className="relative min-h-screen flex items-center pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  Open to Work
                </div>
                
                <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-white mb-6 leading-tight">
                  Hi, I'm <br />
                  <span className="text-gradient">Sujan Chowdary</span>
                </h1>
                
                <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-lg leading-relaxed">
                  {PERSONAL_INFO.role} specializing in <span className="text-white font-medium">Cloud Architecture</span>, <span className="text-white font-medium">DevOps</span>, and <span className="text-white font-medium">AI Solutions</span>.
                </p>

                <div className="flex flex-wrap gap-4">
                  <a 
                    href="#projects" 
                    onClick={(e) => scrollToSection(e, '#projects')}
                    className="group bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-medium transition-all flex items-center gap-2 hover:shadow-[0_0_20px_rgba(37,99,235,0.5)] cursor-pointer"
                  >
                    View Projects <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a 
                    href="#" 
                    onClick={handleDownloadResume}
                    className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-full font-medium transition-all flex items-center gap-2 backdrop-blur-sm cursor-pointer"
                  >
                    Download Resume <Download size={20} />
                  </a>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                {/* Abstract visual representation of Cloud/AI */}
                <div className="relative w-full aspect-square max-w-md mx-auto">
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full blur-[80px] opacity-30 animate-pulse-slow"></div>
                    <div className="relative z-10 glass-card p-8 rounded-3xl border border-white/10 h-full flex flex-col justify-center gap-6">
                        <div className="flex justify-between items-center mb-4">
                             <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400"><Award /></div>
                             <div className="text-right">
                                 <div className="text-sm text-gray-400">CGPA</div>
                                 <div className="text-2xl font-bold text-white">9.47</div>
                             </div>
                        </div>
                        <div className="space-y-4">
                            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                <motion.div initial={{ width: 0 }} animate={{ width: '90%' }} transition={{ duration: 1.5, delay: 0.5 }} className="h-full bg-blue-500" />
                            </div>
                            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} transition={{ duration: 1.5, delay: 0.7 }} className="h-full bg-purple-500" />
                            </div>
                            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                <motion.div initial={{ width: 0 }} animate={{ width: '95%' }} transition={{ duration: 1.5, delay: 0.9 }} className="h-full bg-green-500" />
                            </div>
                        </div>
                        <div className="mt-8 text-gray-300 font-mono text-sm bg-black/30 p-4 rounded-lg border border-white/5">
                            <span className="text-blue-400">const</span> <span className="text-yellow-400">developer</span> = &#123;<br/>
                            &nbsp;&nbsp;cloud: <span className="text-green-400">'AWS, Azure'</span>,<br/>
                            &nbsp;&nbsp;ai: <span className="text-green-400">'TensorFlow, PyTorch'</span>,<br/>
                            &nbsp;&nbsp;passion: <span className="text-purple-400">true</span><br/>
                            &#125;;
                        </div>
                    </div>
                </div>
              </motion.div>
            </div>
          </div>
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gray-500">
            <ArrowRight className="rotate-90" size={24} />
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 relative scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">About <span className="text-blue-400">Me</span></h2>
                    <div className="glass-card p-8 rounded-2xl border-l-4 border-blue-500 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors duration-500" />
                        <p className="text-xl text-gray-300 leading-relaxed font-light relative z-10">
                            {PERSONAL_INFO.objective}
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-24 relative bg-deep-900/30 scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Technical <span className="text-purple-400">Proficiency</span></h2>
                    <p className="text-gray-400 max-w-2xl text-lg">
                        A comprehensive toolkit for building scalable, intelligent cloud solutions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SKILLS.map((category, idx) => (
                        <SkillCard key={category.category} data={category} index={idx} />
                    ))}
                </div>
            </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-24 bg-deep-950/50 scroll-mt-24">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Featured <span className="text-gradient">Projects</span></h2>
                        <p className="text-gray-400 max-w-xl">
                            A showcase of innovative solutions bridging Cloud Computing, AI, and practical data engineering.
                        </p>
                    </div>
                    <a 
                        href={PERSONAL_INFO.github} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-blue-400 hover:text-white flex items-center gap-2 font-medium transition-colors"
                    >
                        View Github <ArrowRight size={18} />
                    </a>
                </div>
                
                <ProjectGrid />
             </div>
        </section>

        {/* EXPERIENCE & EDUCATION SECTION */}
        <section id="experience" className="py-24 relative overflow-hidden scroll-mt-24">
            {/* Decoration */}
            <div className="absolute top-1/4 -right-64 w-96 h-96 bg-blue-600/10 rounded-full blur-[128px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                 <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-16 text-center">My <span className="text-purple-400">Journey</span></h2>
                 
                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <ExperienceTimeline />
                    </div>
                    
                    <div className="space-y-8">
                        <div>
                             <h3 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-3">
                                <Award className="text-yellow-400" /> Certifications
                            </h3>
                            <div className="space-y-4">
                                {CERTIFICATES.map((cert, idx) => (
                                    <div key={idx} className="p-4 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                                        <p className="font-medium text-gray-200">{cert}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                             <h3 className="text-2xl font-display font-bold text-white mb-6">Achievements</h3>
                             <div className="space-y-4">
                                {AWARDS.map((award, idx) => (
                                    <div key={idx} className="glass-card p-5 rounded-lg border-l-2 border-l-yellow-500">
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-bold text-white">{award.title}</h4>
                                            <span className="text-xs font-mono text-gray-500 bg-black/40 px-2 py-1 rounded">{award.year}</span>
                                        </div>
                                        <p className="text-sm text-gray-400">{award.description}</p>
                                    </div>
                                ))}
                             </div>
                        </div>
                    </div>
                 </div>
            </div>
        </section>

        {/* CONTACT / FOOTER */}
        <footer id="contact" className="py-20 border-t border-white/10 bg-black relative scroll-mt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">Ready to create something <br/><span className="text-blue-500">extraordinary?</span></h2>
                <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                    Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
                </p>
                
                <a href={`mailto:${PERSONAL_INFO.email}`} className="inline-block bg-white text-black font-bold px-8 py-4 rounded-full hover:scale-105 transition-transform mb-16">
                    Say Hello
                </a>

                <div className="flex justify-center gap-8 mb-12">
                     <a 
                        href={PERSONAL_INFO.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3 bg-white/5 rounded-full hover:bg-blue-600 hover:text-white transition-all text-gray-400"
                     >
                        <Linkedin size={24} />
                     </a>
                     <a 
                        href={PERSONAL_INFO.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3 bg-white/5 rounded-full hover:bg-gray-800 hover:text-white transition-all text-gray-400"
                     >
                        <Github size={24} />
                     </a>
                     <a href={`mailto:${PERSONAL_INFO.email}`} className="p-3 bg-white/5 rounded-full hover:bg-red-500 hover:text-white transition-all text-gray-400">
                        <Mail size={24} />
                     </a>
                </div>

                <div className="text-sm text-gray-600 flex flex-col md:flex-row justify-center items-center gap-4">
                    <span>&copy; 2025 Sujan Chowdary. All rights reserved.</span>
                    <span className="hidden md:inline">•</span>
                    <span className="flex items-center gap-1"><MapPin size={12}/> {PERSONAL_INFO.location}</span>
                </div>
            </div>
        </footer>
      </main>
    </div>
  );
}

export default App;