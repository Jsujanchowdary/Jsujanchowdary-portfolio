import React from 'react';
import { PROJECTS } from '../constants';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const ProjectGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {PROJECTS.map((project, idx) => (
        <motion.div
          key={project.title}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: idx * 0.1 }}
          viewport={{ once: true }}
          className="group relative flex flex-col justify-between p-6 rounded-3xl bg-deep-900 border border-white/5 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-900/20 transition-all duration-300"
        >
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className={`px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full ${project.type === 'Publication' ? 'bg-purple-900/50 text-purple-300 border border-purple-500/30' : 'bg-blue-900/50 text-blue-300 border border-blue-500/30'}`}>
                    {project.type}
                </span>
                <div className="flex gap-2">
                    {/* Placeholder links since resume didn't provide specific URLs, logic to add if they existed */}
                    {project.link ? (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                            <ExternalLink size={18} />
                        </a>
                    ) : (
                         <div className="text-gray-600 cursor-not-allowed"><Github size={18} /></div>
                    )}
                </div>
              </div>
              
              <h3 className="text-xl font-display font-bold text-white mb-2 leading-tight group-hover:text-blue-300 transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-gray-500 mb-4 font-mono">{project.period}</p>
              
              <div className="space-y-2 mb-6">
                {project.description.map((desc, i) => (
                    <p key={i} className="text-sm text-gray-400 leading-relaxed line-clamp-3">
                        {desc}
                    </p>
                ))}
              </div>
          </div>

          <div className="mt-auto">
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-white/5">
                {project.tech.map(tech => (
                    <span key={tech} className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded">
                        {tech}
                    </span>
                ))}
            </div>
          </div>
          
          {/* Hover Glow Effect */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 pointer-events-none transition-all duration-500" />
        </motion.div>
      ))}
    </div>
  );
};

export default ProjectGrid;