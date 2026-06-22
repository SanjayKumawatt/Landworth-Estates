import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Code2, Sparkles } from 'lucide-react';

const FounderSection = () => {
  return (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-10"
        >

          {/* Left Founder Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 bg-gradient-to-br from-slate-50 to-white border border-slate-200 rounded-2xl p-8 shadow-sm">

              <div className="w-16 h-16 rounded-2xl bg-[#2563eb]/10 flex items-center justify-center mb-6">
                <Terminal className="h-8 w-8 text-[#2563eb]" />
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                Rishabh Jangid
              </h3>

              <p className="text-sm uppercase tracking-wider text-[#2563eb] font-semibold mt-2">
                Founder & Developer
              </p>

              <div className="w-full h-px bg-slate-200 my-6" />

              <p className="text-slate-600 leading-relaxed">
                Building software for real estate professionals by focusing on
                simplicity, speed, and practical solutions that solve everyday
                business problems.
              </p>

              <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
                <Sparkles className="h-4 w-4 text-[#2563eb]" />
                Product-first mindset
              </div>

            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-8">

            <div className="flex items-center gap-3 text-[#2563eb] mb-5">
              <Terminal className="h-6 w-6" />
              <span className="font-semibold uppercase tracking-wider text-sm">
                Who is building this?
              </span>
            </div>

            <h2 className="text-4xl font-bold text-slate-900 leading-tight mb-8">
              Software built by someone who actually writes the code.
            </h2>

            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">

              <p>
                When Rishabh Jangid started Landworth Estates, the goal was
                never to build a massive enterprise company. The mission was
                simple - solve the daily challenges faced by local property
                brokers through software that is practical and easy to use.
              </p>

              <p>
                Instead of layers of management and endless meetings, the focus
                remains on product development and customer feedback. Every
                feature is shaped by conversations with real users and the
                problems they face every day.
              </p>

              <p>
                The belief is straightforward: software should remove work, not
                create more of it. Every update, improvement, and feature is
                designed with that principle in mind.
              </p>

            </div>

            {/* Quote Card */}
            <div className="mt-10 bg-slate-900 rounded-2xl p-8 text-white relative overflow-hidden">

              <div className="absolute top-0 right-0 w-40 h-40 bg-[#2563eb]/20 rounded-full blur-3xl" />

              <div className="relative">
                <Code2 className="h-8 w-8 text-blue-400 mb-5" />

                <p className="text-xl leading-relaxed italic">
                  "If the software isn't easier to use than a paper notepad,
                  we have failed. We are building this to save time, not to
                  create more administrative work."
                </p>

                <span className="block mt-5 text-sm uppercase tracking-widest text-slate-400">
                  - Rishabh Jangid
                </span>
              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default FounderSection;