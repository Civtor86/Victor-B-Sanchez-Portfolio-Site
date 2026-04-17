import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { Project } from '../constants';

export interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const Icon = project.icon;
  
  return (
    <motion.a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative block h-full bento-card flex flex-col justify-between"
    >
      <div>
        <div className="flex justify-between items-start mb-4">
          <div className="p-3 bg-blue-500/10 rounded-xl text-blue-500">
            <Icon size={24} />
          </div>
          <div className="text-zinc-600 group-hover:text-[#3b82f6] transition-colors">
            <ExternalLink size={18} />
          </div>
        </div>
        
        <div className="mb-2">
          <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-500 font-bold group-hover:text-blue-500 transition-colors">
            {project.category}
          </span>
        </div>
        
        <h3 className="text-xl font-bold mb-2 text-white">
          {project.title}
        </h3>
        
        <p className="text-sm text-[#94a3b8] mb-6 line-clamp-3">
          {project.description}
        </p>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {project.tools.slice(0, 3).map((tool) => (
          <span 
            key={tool}
            className="px-2 py-1 text-[10px] font-mono bg-[#1e2227] text-[#cbd5e1] rounded border border-white/5"
          >
            {tool}
          </span>
        ))}
      </div>
    </motion.a>
  );
}
