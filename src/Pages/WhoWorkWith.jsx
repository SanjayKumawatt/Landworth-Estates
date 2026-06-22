import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Building, Users, Search, FileX, CheckCircle2, XCircle } from 'lucide-react';

const WhoWeWorkWith = () => {
  return (
    <div className="font-sans text-slate-700 bg-white">

      {/* =========================================================
         1. HERO SECTION (Target Audience Focus)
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
                <Building className="h-5 w-5" />
                <span className="font-semibold uppercase tracking-wider text-sm">Our Audience</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 mb-6 leading-tight">
                Built for local property teams, not global corporations.
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed font-normal mb-8">
                We are not trying to sell software to global investment banks or massive commercial developers. Our current focus is entirely on small to mid-sized real estate agencies. These are the teams that handle a high volume of daily calls but don't have a dedicated IT department to manage complex software setups. We want to empower the local teams who are doing the heavy lifting.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-[400px] rounded-lg overflow-hidden shadow-sm"
            >
              <img 
                src="https://plus.unsplash.com/premium_vector-1682299288826-1f1a0d9ffc0a?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Local property team" 
                className="absolute inset-0 w-full h-full object-cover grayscale-[15%]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
         2. THE IDEAL PILOT USER
      ========================================================= */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-12 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 h-[450px]"
          >
            <img 
              src="https://plus.unsplash.com/premium_vector-1726206251427-c40ff1e5ea9b?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Small agency meeting" 
              className="object-cover w-full h-full rounded-md shadow-sm"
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
              <Users className="h-6 w-6" />
              <span className="font-semibold uppercase tracking-wider text-sm">Testing Phase</span>
            </div>
            <h2 className="text-3xl font-semibold text-slate-800 mb-6">
              Who is currently testing our software?
            </h2>
            <div className="text-slate-600 leading-relaxed font-normal space-y-5">
              <p>
                Right now, we are working closely with agencies that manage residential and commercial properties in their local areas. The brokers helping us test our platform are the ones who are tired of losing track of leads during busy months.
              </p>
              <p>
                If your team currently relies on a mix of Excel sheets, sticky notes, and text messages to run your business, you are exactly who we are building this for. We are deliberately avoiding large enterprise features because we want our tool to require zero training.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
         3. A FAMILIAR SCENARIO
      ========================================================= */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-12 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 order-2 md:order-1"
          >
            <div className="flex items-center gap-3 text-[#2563eb] mb-5">
              <FileX className="h-6 w-6" />
              <span className="font-semibold uppercase tracking-wider text-sm">The Daily Reality</span>
            </div>
            <h2 className="text-3xl font-semibold text-slate-800 mb-6">
              Does this sound like your daily operation?
            </h2>
            <div className="text-slate-600 leading-relaxed font-normal space-y-5">
              <p>
                You receive a call from a client looking for a specific type of commercial space. You write their details on a notepad. Two days later, a new property hits the market that perfectly matches their needs. 
              </p>
              <p>
                But the notepad is lost, or you simply forget the client's exact requirements because you've spoken to fifty other people since then. You scramble to search through your call history, but the moment has passed. This is the exact scenario Landworth Estates is being built to eliminate forever.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 h-[400px] order-1 md:order-2"
          >
            <img 
              src="https://images.pexels.com/photos/4427622/pexels-photo-4427622.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Frustrated trying to find notes" 
              className="object-cover w-full h-full rounded-md shadow-sm"
            />
          </motion.div>
        </div>
      </section>

      {/* =========================================================
         4. QUALIFICATION CHECKLIST (New Padding Section)
      ========================================================= */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 text-[#2563eb] mb-4">
              <Search className="h-5 w-5" />
              <span className="font-semibold uppercase tracking-wider text-sm">Evaluate Our Tool</span>
            </div>
            <h2 className="text-3xl font-semibold text-slate-800 mb-4">
              Are we a fit for your agency?
            </h2>
            <p className="text-slate-600 leading-relaxed">
              We do not accept everyone into our early access program. To ensure we are actually solving your problems, please review our current focus areas.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* The Good Fit */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-slate-50 p-8 rounded-lg border border-slate-100"
            >
              <h3 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                We are a good fit if:
              </h3>
              <ul className="space-y-4 text-slate-600 text-sm">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 shrink-0"></div>
                  <span>Your team currently uses WhatsApp and physical notebooks to track leads.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 shrink-0"></div>
                  <span>You want something simple that your brokers can learn in five minutes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 shrink-0"></div>
                  <span>You are okay using beta software and providing direct feedback to developers.</span>
                </li>
              </ul>
            </motion.div>

            {/* The Bad Fit */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-lg border border-slate-200"
            >
              <h3 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-2">
                <XCircle className="h-5 w-5 text-rose-500" />
                We are NOT a fit if:
              </h3>
              <ul className="space-y-4 text-slate-600 text-sm">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 shrink-0"></div>
                  <span>You need a fully finished, enterprise-level marketing suite.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 shrink-0"></div>
                  <span>You are looking for complex accounting or payroll integrations.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 shrink-0"></div>
                  <span>Your team operates across multiple countries and requires multi-region data hosting.</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
         5. FINAL CTA
      ========================================================= */}
      <section className="py-20 bg-slate-900 text-center px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-semibold text-white mb-6">
            Does your team need this?
          </h2>
          <p className="text-slate-400 text-base leading-relaxed mb-10 font-normal max-w-xl mx-auto">
            If you fall into our "good fit" category, we would love to show you what we are building. Reach out to discuss a pilot deployment.
          </p>
          <Link
            to="/reach-us"
            className="inline-flex items-center justify-center px-8 py-3 bg-[#2563eb] text-white rounded-md text-sm font-semibold hover:bg-blue-600 transition-colors shadow-sm"
          >
            See If We Are A Fit
          </Link>
        </motion.div>
      </section>

    </div>
  );
};

export default WhoWeWorkWith;