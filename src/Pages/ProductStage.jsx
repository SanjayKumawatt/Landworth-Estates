import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  Activity, 
  ArrowRightCircle, 
  PenTool, 
  Smartphone, 
  Zap,
  XCircle
} from 'lucide-react';

const ProductStage = () => {
  return (
    <div className="font-sans text-slate-700 bg-white">

      {/* =========================================================
         1. HERO SECTION (Transparent Status Opener)
      ========================================================= */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 bg-slate-50 border-b border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-2 text-[#2563eb] mb-6">
                <Activity className="h-5 w-5" />
                <span className="font-semibold uppercase tracking-wider text-sm">Live Status</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 mb-6 leading-tight">
                Where the product is today.
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed font-normal mb-8">
                We believe in being completely honest about our progress. We are not a finished, enterprise-grade software company. We are a startup actively building our first version. We are currently onboarding a very restricted number of pilot customers. Their daily usage is helping us optimize performance and catch basic errors before we open the platform up to the wider public.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-[400px] rounded-lg overflow-hidden shadow-sm"
            >
              <img 
                src="https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Development in progress" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
         2. THE ROLLOUT (Timeline Style Section)
      ========================================================= */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-3xl font-semibold text-slate-800 mb-4">
              Our Phased Rollout
            </h2>
            <p className="text-slate-600 leading-relaxed font-normal">
              We are deliberately moving slowly to ensure our core foundation is unbreakable before inviting a large volume of users.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1: Completed */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="p-8 rounded-md bg-slate-50 border border-slate-200 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-slate-300"></div>
              <CheckCircle2 className="h-8 w-8 text-slate-400 mb-5" />
              <h3 className="text-xl font-semibold text-slate-800 mb-3">1. The Foundation</h3>
              <div className="inline-block px-3 py-1 bg-slate-200 text-slate-700 text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
                Completed
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                We have built the core system that allows users to securely add properties and save contact details into our database. The basic schemas are locked in.
              </p>
            </motion.div>

            {/* Step 2: Active */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-8 rounded-md bg-blue-50 border border-blue-100 relative overflow-hidden shadow-sm"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-[#2563eb]"></div>
              <Activity className="h-8 w-8 text-[#2563eb] mb-5" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">2. Pilot Testing</h3>
              <div className="inline-block px-3 py-1 bg-[#2563eb] text-white text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
                Active Now
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                We are currently onboarding a very restricted number of pilot customers. Their daily usage is helping us optimize performance and catch basic errors.
              </p>
            </motion.div>

            {/* Step 3: Upcoming */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-8 rounded-md bg-slate-50 border border-slate-100 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-slate-200"></div>
              <ArrowRightCircle className="h-8 w-8 text-slate-400 mb-5" />
              <h3 className="text-xl font-semibold text-slate-800 mb-3">3. Gradual Onboarding</h3>
              <div className="inline-block px-3 py-1 bg-slate-200 text-slate-600 text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
                Upcoming
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Once we are confident that the platform is stable and genuinely helpful, we will slowly open up access to more local agencies via our waitlist.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
         3. SETTING EXPECTATIONS (What we are NOT building)
      ========================================================= */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-12 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 h-[450px]"
          >
            <img 
              src="https://plus.unsplash.com/premium_vector-1710425434883-777491e24a16?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Team making decisions" 
              className="object-cover w-full h-full rounded-md shadow-sm grayscale-[15%]"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7"
          >
            <div className="flex items-center gap-3 text-[#2563eb] mb-5">
              <XCircle className="h-6 w-6" />
              <span className="font-semibold uppercase tracking-wider text-sm">Focus By Subtraction</span>
            </div>
            <h2 className="text-3xl font-semibold text-slate-800 mb-6">
              What we are intentionally leaving out.
            </h2>
            <div className="text-slate-600 leading-relaxed font-normal space-y-4 mb-6">
              <p>
                As we build our MVP, saying 'no' is just as important as saying 'yes'. To ensure our core platform remains fast and reliable, we are currently ignoring certain requests.
              </p>
            </div>
            
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <XCircle className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800 block mb-1">No Complex Accounting</span>
                  <span className="text-sm text-slate-600">We are not building a finance tool. There are plenty of great accounting apps out there. Our focus remains strictly on property and lead tracking.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800 block mb-1">No Heavy Graphics</span>
                  <span className="text-sm text-slate-600">Our interface is designed to be matte, clean, and highly readable. We are not spending time on flashy animations that slow down the platform.</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800 block mb-1">No Predictive AI Guesses</span>
                  <span className="text-sm text-slate-600">We are focused on solid, reliable data storage, not trying to guess what your clients want using unproven technology. We are building a tool you can trust, not a toy.</span>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
         4. RECENT DEVELOPMENT LOG
      ========================================================= */}
      <section className="py-24 bg-slate-900 text-slate-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-3xl font-semibold text-white mb-4">
              What we fixed and shipped this month.
            </h2>
            <p className="text-base font-normal">
              A transparent look at the specific updates our engineering team delivered in our recent sprints, directly based on pilot user feedback.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-slate-800 p-8 rounded-md border border-slate-700 hover:border-slate-600 transition-colors"
            >
              <PenTool className="h-6 w-6 text-blue-400 mb-4" />
              <h3 className="text-lg font-medium text-white mb-3">Simplified Lead Entry</h3>
              <p className="text-sm leading-relaxed text-slate-400">
                Based on early feedback, we reduced the "Add New Lead" form from eight fields down to just four essential ones.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-slate-800 p-8 rounded-md border border-slate-700 hover:border-slate-600 transition-colors"
            >
              <Smartphone className="h-6 w-6 text-blue-400 mb-4" />
              <h3 className="text-lg font-medium text-white mb-3">Mobile View Fixes</h3>
              <p className="text-sm leading-relaxed text-slate-400">
                We rewrote the CSS for our property grid because early users reported it was hard to read on smaller screens while out on site visits.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-slate-800 p-8 rounded-md border border-slate-700 hover:border-slate-600 transition-colors"
            >
              <Zap className="h-6 w-6 text-blue-400 mb-4" />
              <h3 className="text-lg font-medium text-white mb-3">Search Speed Improvements</h3>
              <p className="text-sm leading-relaxed text-slate-400">
                We optimized our database queries so that searching for a specific property name now takes a fraction of a second, even on slow connections.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
         5. FINAL CTA
      ========================================================= */}
      <section className="py-20 bg-white text-center px-6 border-t border-slate-100">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-semibold text-slate-900 mb-6">
            Track our progress from the inside.
          </h2>
          <p className="text-slate-600 text-base leading-relaxed mb-10 font-normal max-w-xl mx-auto">
            We are looking for hands-on feedback from real agencies. Request access to see if our current MVP can simplify your daily operations.
          </p>
          <Link
            to="/reach-us"
            className="inline-flex items-center justify-center px-8 py-3 bg-[#2563eb] text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm"
          >
            Request Early Access
          </Link>
        </motion.div>
      </section>

    </div>
  );
};

export default ProductStage;