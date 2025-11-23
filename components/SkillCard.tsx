import React from 'react';
import { motion } from 'framer-motion';
import { SkillCategory } from '../types';

interface Props {
  data: SkillCategory;
  index: number;
}

const SkillCard: React.FC<Props> = ({ data, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="glass-card p-6 rounded-2xl hover:bg-white/5 transition-all duration-300 group"
    >
      <h3 className="text-xl font-display font-semibold text-white mb-4 flex items-center gap-2">
        <span className="w-2 h-6 bg-gradient-to-b from-blue-400 to-purple-500 rounded-full"></span>
        {data.category}
      </h3>
      <div className="flex flex-wrap gap-2">
        {data.skills.map((skill) => (
          <span 
            key={skill} 
            className="px-3 py-1.5 text-sm rounded-full bg-deep-800 border border-white/10 text-gray-300 group-hover:border-blue-500/30 group-hover:text-blue-200 transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default SkillCard;