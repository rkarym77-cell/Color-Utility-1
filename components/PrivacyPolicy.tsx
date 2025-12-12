
import React from 'react';
import { Lock } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-4xl mx-auto">
        <div className="glass-card p-10 md:p-16">
          
          <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-8">
             <div className="p-3 bg-[var(--mid-blue)]/20 rounded-xl text-[var(--light-blue)]">
                <Lock size={32} />
             </div>
             <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white font-display">Privacy Policy</h1>
                <p className="text-white/50 mt-1">Last Updated: October 24, 2024</p>
             </div>
          </div>

          <div className="space-y-8 text-white/70 leading-relaxed text-sm md:text-base">
            <section>
              <h2 className="text-xl font-bold text-white mb-4">1. Introduction</h2>
              <p>
                Welcome to Color Utility. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">2. Information We Collect</h2>
              <p className="mb-4">
                We collect usage data, cookies, and analytics to improve our services. If you create an account, we store your email and saved palettes.
              </p>
              <ul className="list-disc pl-5 space-y-2 marker:text-[var(--light-blue)]">
                <li><strong>Identity Data:</strong> includes username or similar identifier.</li>
                <li><strong>Contact Data:</strong> includes email address.</li>
                <li><strong>Technical Data:</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform.</li>
                <li><strong>Usage Data:</strong> includes information about how you use our website, products and services.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">3. How We Use Your Data</h2>
              <p>
                We use your data to provide, maintain, and improve our color generation services. We do not sell your personal data to third parties. We may process your data when we need to perform the contract we are about to enter into or have entered into with you, where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests, or where we need to comply with a legal obligation.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">4. Data Security</h2>
              <p>
                We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">5. Third-Party Links</h2>
              <p>
                This website may include links to third-party websites, plug-ins and applications. Clicking on those links or enabling those connections may allow third parties to collect or share data about you. We do not control these third-party websites and are not responsible for their privacy statements.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4">6. Contact Us</h2>
              <p>
                If you have any questions about this privacy policy or our privacy practices, please contact us at: privacy@colorutility.com
              </p>
            </section>
          </div>

        </div>
      </div>
    </div>
  );
};
