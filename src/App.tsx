/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, Linkedin, Mail, ExternalLink, Database, BarChart3, Rocket, Filter, ChevronDown, Calendar, Briefcase, GraduationCap, Award } from 'lucide-react';
import { PROJECTS, EXPERIENCE, EDUCATION, CERTIFICATIONS } from './constants';
import { ProjectCard } from './components/ProjectCard';
import { DataVisual } from './components/DataVisual';
import { cn } from './lib/utils';

export default function App() {
  const [filter, setFilter] = useState<string>('All');
  const categories = ['All', 'SQL', 'Power BI', 'Other'];

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return PROJECTS;
    return PROJECTS.filter(p => p.category === filter);
  }, [filter]);

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#e2e8f0] py-12 px-4 md:px-8">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0c]/80 backdrop-blur-md border-b border-[#2d2d30]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#3b82f6] rounded flex items-center justify-center font-bold text-lg text-white">V</div>
            <span className="font-mono text-sm tracking-tight font-bold">VICTOR SANCHEZ</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-[10px] uppercase tracking-widest font-medium text-zinc-500">
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/Civtor86" target="_blank" className="hover:text-[#3b82f6] transition-colors">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/victorbsanchez86/" target="_blank" className="hover:text-[#3b82f6] transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-auto">
        
        {/* Profile Card (2x2) */}
        <div id="about" className="md:col-span-2 md:row-span-2 bento-card bg-gradient-to-br from-[#1e293b] to-[#0f172a] flex flex-col justify-between">
          <div>
            <div className="status-pill mb-6">
              <span className="pulse"></span> Available for projects
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-6 leading-none">
              VICTOR <br /> SANCHEZ.<br />
              <span className="text-[#3b82f6]">DATA ANALYST.</span>
            </h1>
            <p className="text-[#94a3b8] text-lg leading-relaxed mb-8">
              Google Certified Professional Data Analyst with expertise in SQL Engineering, 
              Business Intelligence, and Agile Six Sigma. I turn raw complexity into strategic growth.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
             <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-[#cbd5e1] font-mono">Senior Data Analyst</span>
             <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-[#cbd5e1] font-mono">PH-Based</span>
          </div>
        </div>

        {/* Decorative Visual (2x1) */}
        <div className="md:col-span-2 bento-card flex items-end">
          <div className="flex-1">
             <span className="text-[10px] uppercase tracking-widest text-[#64748b] font-bold mb-2 block">Impact Analysis</span>
             <p className="text-white font-bold text-base mb-4">Operational Efficiency Gains</p>
             <DataVisual />
          </div>
        </div>

        {/* Project Section Header (4x1) */}
        <div id="projects" className="md:col-span-4 mt-8 pb-4">
           <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-t border-[#2d2d30] pt-12">
            <div>
              <h2 className="text-[10px] uppercase font-mono tracking-[0.3em] text-[#3b82f6] mb-4 font-bold">Selected Works</h2>
              <h3 className="text-4xl font-bold tracking-tight text-white">Data Case Studies</h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-bold transition-all border",
                    filter === cat 
                      ? "bg-white text-zinc-950 border-white" 
                      : "bg-transparent text-[#94a3b8] border-[#2d2d30] hover:border-[#64748b]"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="md:col-span-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project, idx) => (
              <motion.div key={project.id} layout>
                <ProjectCard project={project} index={idx} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Career Path (2x2) */}
        <div id="experience" className="md:col-span-2 md:row-span-2 bento-card flex flex-col h-[400px] md:h-auto overflow-hidden">
          <span className="text-[10px] uppercase tracking-widest text-[#64748b] font-bold mb-6">Career Path</span>
          <div className="space-y-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {EXPERIENCE.map((exp, idx) => (
              <div key={idx} className="relative pl-6 border-l border-[#2d2d30] pb-6 last:pb-0">
                <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-[#3b82f6]" />
                <h4 className="font-bold text-white text-sm">{exp.role}</h4>
                <p className="text-[#3b82f6] font-mono text-[10px] mb-1">{exp.company}</p>
                <p className="text-[10px] text-[#64748b] mb-2">{exp.period}</p>
                <p className="text-xs text-[#94a3b8] leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats 1x1 */}
        <div className="md:col-span-1 bento-card flex flex-col items-center justify-center text-center">
          <span className="text-4xl font-bold text-[#3b82f6] tracking-tighter">09</span>
          <span className="text-[10px] uppercase text-[#64748b] font-bold tracking-widest mt-1">Projects</span>
        </div>

        {/* Stats 1x1 */}
        <div className="md:col-span-1 bento-card flex flex-col items-center justify-center text-center">
          <span className="text-4xl font-bold text-[#3b82f6] tracking-tighter">100%</span>
          <span className="text-[10px] uppercase text-[#64748b] font-bold tracking-widest mt-1">Data Driven</span>
        </div>

        {/* Education (2x1) */}
        <div className="md:col-span-2 bento-card">
          <span className="text-[10px] uppercase tracking-widest text-[#64748b] font-bold mb-4 block">Education</span>
          <div className="flex items-start gap-4">
            <div className="p-2 bg-[#3b82f6]/10 rounded-lg">
              <GraduationCap className="text-[#3b82f6]" size={20} />
            </div>
            {EDUCATION.map((edu, idx) => (
              <div key={idx}>
                <h4 className="font-bold text-white text-xs">{edu.degree}</h4>
                <p className="text-[10px] text-[#94a3b8]">{edu.school}</p>
                <p className="text-[10px] text-[#3b82f6] font-mono mt-1">{edu.year}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Licenses & Certifications (4x1) */}
        <div className="md:col-span-4 bento-card">
          <span className="text-[10px] uppercase tracking-widest text-[#64748b] font-bold mb-6 block">Licenses & Certifications</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {CERTIFICATIONS.map((cert, idx) => (
              <div key={idx} className="flex gap-3">
                <div className="p-2 bg-[#3b82f6]/10 rounded-lg h-fit">
                  <Award className="text-[#3b82f6]" size={16} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-[11px] leading-tight mb-1">{cert.degree}</h4>
                  <p className="text-[10px] text-[#94a3b8] mb-1">{cert.school}</p>
                  <p className="text-[10px] text-[#3b82f6] font-mono">{cert.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Stack Card (1x2) */}
        <div className="md:col-span-1 md:row-span-2 bento-card">
          <span className="text-[10px] uppercase tracking-widest text-[#64748b] font-bold mb-6 block">Core Stack</span>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-sm font-medium">
              <span className="w-1.5 h-1.5 bg-[#3b82f6] rounded-full" /> SQL (PostgreSQL)
            </li>
            <li className="flex items-center gap-3 text-sm font-medium">
              <span className="w-1.5 h-1.5 bg-[#3b82f6] rounded-full" /> Power BI (DAX)
            </li>
            <li className="flex items-center gap-3 text-sm font-medium">
              <span className="w-1.5 h-1.5 bg-[#3b82f6] rounded-full" /> Python / Pandas
            </li>
            <li className="flex items-center gap-3 text-sm font-medium">
              <span className="w-1.5 h-1.5 bg-[#3b82f6] rounded-full" /> Business Intel
            </li>
            <li className="flex items-center gap-3 text-sm font-medium">
              <span className="w-1.5 h-1.5 bg-[#3b82f6] rounded-full" /> ETL Pipelines
            </li>
            <li className="flex items-center gap-3 text-sm font-medium">
              <span className="w-1.5 h-1.5 bg-[#3b82f6] rounded-full" /> Agile Six Sigma
            </li>
          </ul>
        </div>

        {/* CTA (1x1) */}
        <a href="mailto:victorbsanchez86@gmail.com" className="md:col-span-1 bento-card bg-[#3b82f6] border-none text-white hover:bg-blue-500 flex flex-col justify-between cursor-pointer">
          <span className="text-[10px] uppercase tracking-widest opacity-70 font-bold">Collaboration</span>
          <div className="text-lg font-bold flex items-center gap-2">Get In Touch <Mail size={18} /></div>
        </a>

        {/* Footer */}
        <footer id="contact" className="md:col-span-4 mt-12 bento-card">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center font-bold">V</div>
               <div>
                  <p className="font-bold text-white text-sm">Victor B. Sanchez</p>
                  <p className="text-[10px] text-[#64748b] uppercase tracking-widest">Data Analyst Portfolio v2.0</p>
               </div>
            </div>
            <p className="text-[10px] text-[#64748b] font-mono">
              © {new Date().getFullYear()} ALL RIGHTS RESERVED
            </p>
          </div>
        </footer>

      </div>
    </div>
  );
}
