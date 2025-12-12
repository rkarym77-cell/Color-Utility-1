
import React from 'react';
import { Users, Target, Heart, Award, Globe, Zap } from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-5xl mx-auto">
        
        {/* Hero Section */}
        <div className="glass-card p-10 md:p-16 mb-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--mid-blue)] opacity-10 blur-[100px] rounded-full pointer-events-none"></div>
          <div className="relative z-10">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-display tracking-tight">
              We Are <span className="text-[var(--light-blue)]">Color Utility</span>
            </h1>
            <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Empowering creators, designers, and developers with the world's most advanced color intelligence platform.
            </p>
          </div>
        </div>

        {/* Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="glass-card p-8 hover:border-[var(--light-blue)]/30 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[var(--light-blue)] mb-6 group-hover:scale-110 transition-transform">
              <Target size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Our Mission</h3>
            <p className="text-white/50 leading-relaxed text-sm">
              To democratize color theory and make professional-grade design tools accessible to everyone, everywhere, for free.
            </p>
          </div>
          <div className="glass-card p-8 hover:border-[var(--light-blue)]/30 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Our Technology</h3>
            <p className="text-white/50 leading-relaxed text-sm">
              Leveraging Gemini 2.5 AI and advanced algorithms to provide scientifically accurate, accessible, and harmonious color solutions.
            </p>
          </div>
          <div className="glass-card p-8 hover:border-[var(--light-blue)]/30 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-pink-400 mb-6 group-hover:scale-110 transition-transform">
              <Heart size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Our Community</h3>
            <p className="text-white/50 leading-relaxed text-sm">
              Trusted by over 10 million designers worldwide. We are building a vibrant ecosystem of creativity and sharing.
            </p>
          </div>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6 font-display">The Story So Far</h2>
            <div className="space-y-6 text-white/60 leading-relaxed">
              <p>
                Color Utility began as a simple side project—a script to generate hex codes. But we quickly realized that color is more than just numbers; it's emotion, accessibility, and communication.
              </p>
              <p>
                Today, we've evolved into a comprehensive suite. From our AI Generator to our Contrast Checker, every tool is crafted with obsession over detail and user experience. We believe that great design starts with great color, and we're here to ensure you never run out of inspiration.
              </p>
            </div>
          </div>
          <div className="glass-card p-8 relative overflow-hidden h-full min-h-[300px] flex items-center justify-center">
             <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 opacity-50"></div>
             <div className="grid grid-cols-2 gap-4 relative z-10 w-full max-w-sm">
                <div className="bg-[#0A0A0A] p-4 rounded-xl border border-white/10 shadow-xl transform translate-y-4">
                   <div className="text-3xl font-bold text-white mb-1">10M+</div>
                   <div className="text-xs text-white/40 uppercase tracking-widest">Users</div>
                </div>
                <div className="bg-[#0A0A0A] p-4 rounded-xl border border-white/10 shadow-xl transform -translate-y-4">
                   <div className="text-3xl font-bold text-white mb-1">50+</div>
                   <div className="text-xs text-white/40 uppercase tracking-widest">Tools</div>
                </div>
                <div className="bg-[#0A0A0A] p-4 rounded-xl border border-white/10 shadow-xl transform translate-y-2">
                   <div className="text-3xl font-bold text-white mb-1">100%</div>
                   <div className="text-xs text-white/40 uppercase tracking-widest">Uptime</div>
                </div>
                <div className="bg-[#0A0A0A] p-4 rounded-xl border border-white/10 shadow-xl transform -translate-y-2">
                   <div className="text-3xl font-bold text-white mb-1">4.9</div>
                   <div className="text-xs text-white/40 uppercase tracking-widest">Rating</div>
                </div>
             </div>
          </div>
        </div>

        {/* Team (Mock) */}
        <div className="glass-card p-10">
          <h2 className="text-3xl font-bold text-white mb-8 text-center font-display">Meet the Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "Alex Rivera", role: "Founder & Lead Engineer", color: "#3B82F6" },
              { name: "Sarah Chen", role: "Product Designer", color: "#EC4899" },
              { name: "Jordan Smith", role: "AI Specialist", color: "#10B981" },
              { name: "Mia Johnson", role: "Community Manager", color: "#F59E0B" }
            ].map((member, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-24 h-24 rounded-full mb-4 relative overflow-hidden border-2 border-white/10 group-hover:border-white/30 transition-all">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundColor: member.color }}></div>
                  <div className="absolute inset-0 flex items-center justify-center text-white/20">
                    <Users size={32} />
                  </div>
                </div>
                <h3 className="font-bold text-white mb-1">{member.name}</h3>
                <span className="text-xs text-[var(--light-blue)] uppercase tracking-widest">{member.role}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
