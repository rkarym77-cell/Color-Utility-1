
import React from 'react';
import { Briefcase, MapPin, Clock, ArrowRight, Zap, Coffee, Globe, Shield } from 'lucide-react';

export const Careers: React.FC = () => {
  const openPositions = [
    {
      title: "Senior Frontend Engineer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      desc: "Build the next generation of our design tools using React, TypeScript, and WebGL."
    },
    {
      title: "AI Research Scientist",
      department: "Research",
      location: "San Francisco / Remote",
      type: "Full-time",
      desc: "Push the boundaries of color generation with Gemini and machine learning models."
    },
    {
      title: "Product Designer",
      department: "Design",
      location: "Remote",
      type: "Full-time",
      desc: "Shape the user experience of Color Utility. Obsess over pixels and workflows."
    },
    {
      title: "Community Manager",
      department: "Marketing",
      location: "London / Remote",
      type: "Part-time",
      desc: "Engage with our community of 10M+ designers. Run contests and gather feedback."
    }
  ];

  const perks = [
    { icon: Globe, title: "Remote First", desc: "Work from anywhere in the world. We focus on output, not hours." },
    { icon: Zap, title: "Cutting Edge Tech", desc: "Access to the latest AI models and dev tools." },
    { icon: Coffee, title: "Wellness Stipend", desc: "Monthly budget for gym, co-working, or coffee." },
    { icon: Shield, title: "Comprehensive Health", desc: "Full medical, dental, and vision coverage." }
  ];

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 relative">
           <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-display">Join the Color Revolution</h1>
           <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
             We're building the future of digital design. If you're passionate about color, code, and creativity, we want to hear from you.
           </p>
        </div>

        {/* Perks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
           {perks.map((perk, i) => (
             <div key={i} className="glass-card p-6 border-white/5 hover:bg-white/5 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-[var(--mid-blue)]/20 flex items-center justify-center text-[var(--light-blue)] mb-4">
                   <perk.icon size={20} />
                </div>
                <h3 className="font-bold text-white mb-2">{perk.title}</h3>
                <p className="text-sm text-white/50">{perk.desc}</p>
             </div>
           ))}
        </div>

        {/* Positions List */}
        <div className="glass-card p-8 md:p-12">
           <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <Briefcase className="text-[var(--light-blue)]" /> Open Positions
           </h2>
           
           <div className="space-y-4">
              {openPositions.map((job, i) => (
                 <div key={i} className="group p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer">
                    <div className="flex-1">
                       <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[var(--light-blue)] transition-colors">{job.title}</h3>
                       <div className="flex flex-wrap gap-4 text-xs text-white/50 mb-3">
                          <span className="flex items-center gap-1"><Briefcase size={12}/> {job.department}</span>
                          <span className="flex items-center gap-1"><MapPin size={12}/> {job.location}</span>
                          <span className="flex items-center gap-1"><Clock size={12}/> {job.type}</span>
                       </div>
                       <p className="text-white/60 text-sm">{job.desc}</p>
                    </div>
                    <button className="px-6 py-3 rounded-full bg-[var(--mid-blue)] text-white font-bold text-sm shadow-lg opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0 flex items-center gap-2">
                       Apply Now <ArrowRight size={16} />
                    </button>
                 </div>
              ))}
           </div>
           
           <div className="mt-12 text-center">
              <p className="text-white/40 text-sm mb-4">Don't see your role?</p>
              <button className="text-[var(--light-blue)] font-bold hover:text-white transition-colors border-b border-dashed border-[var(--light-blue)] hover:border-white pb-0.5">
                 Send us an open application
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};
