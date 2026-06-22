import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, WifiOff, LayoutTemplate, Terminal } from 'lucide-react';
import FounderSection from '../Components/FounderSection';

const TheCompany = () => {
  return (
    <div className="font-sans text-slate-700 bg-white">

      {/* =========================================================
         1. HERO SECTION (Observation Opener - Not the standard tech opener)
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
                <Terminal className="h-5 w-5" />
                <span className="font-semibold uppercase tracking-wider text-sm">Our Origin</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 mb-6 leading-tight">
                The gap between physical buildings and digital operations is massive.
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed font-normal mb-8">
                Commercial spaces are constructed with immense precision in a matter of months, yet the software used to manage them on a daily basis often feels decades old. Property teams spend half their day searching for information across disconnected platforms. Landworth Estates was formed to narrow this exact gap.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-[400px] rounded-lg overflow-hidden shadow-sm"
            >
              <img 
                src="https://plus.unsplash.com/premium_vector-1682307049535-9220fe4acb61?q=80&w=691&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Small team collaborating" 
                className="absolute inset-0 w-full h-full object-cover grayscale-[10%]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
         2. COMPANY DETAILS (Honest Startup Reality)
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
              src="https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Developer working" 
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
            <h2 className="text-3xl font-semibold text-slate-800 mb-6">
              A small team focused on real estate workflows.
            </h2>
            <div className="text-slate-600 leading-relaxed font-normal space-y-5">
              <p>
                LANDWORTH ESTATES PRIVATE LIMITED was incorporated this year in 2026. We are an  initial phase  technology startup based out of Lucknow, Uttar Pradesh. We don't have a massive global headquarters or hundreds of corporate clients. 
              </p>
              <p>
                We are simply a group of builders sitting together, talking to local property brokers, and writing software that solves their actual daily headaches. Right now, our small engineering team is heavily focused on our initial build. We are actively refining our platform, fixing early bugs, and making improvements based on the direct feedback we receive from our first few beta users.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section>
        <FounderSection/>
      </section>

      {/* =========================================================
         3. BUILDING IN PUBLIC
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
            <h2 className="text-3xl font-semibold text-slate-800 mb-6">
              The daily reality of our development.
            </h2>
            <div className="text-slate-600 leading-relaxed font-normal space-y-5">
              <p>
                Startups often try to look bigger than they are. We prefer to operate transparently. On any given day, our small team is looking at database structures, fixing broken code from the day before, and listening to audio notes from our pilot users telling us what part of the dashboard feels confusing.
              </p>
              <p>
                We do not have a dedicated marketing department or a massive sales team. Every person at Landworth Estates is involved in building the product. We are sharing our journey because we believe that the best software is built openly, in direct partnership with the people who will actually use it every day.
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
              src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Team reviewing notes" 
              className="object-cover w-full h-full rounded-md shadow-sm"
            />
          </motion.div>
        </div>
      </section>

      {/* =========================================================
         4. OUR ENGINEERING PRINCIPLES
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
              How we write our code.
            </h2>
            <p className="text-base font-normal">
              We have strict rules about how we build Landworth Estates. Every feature must pass these three basic principles before it is shipped to our pilot users.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-slate-800 p-8 rounded-md border border-slate-700"
            >
              <LayoutTemplate className="h-6 w-6 text-blue-400 mb-5" />
              <h3 className="text-lg font-medium text-white mb-3">Matte & Clean Interface</h3>
              <p className="text-sm leading-relaxed text-slate-400">
                No shiny elements or distracting animations. Our interface is strictly professional. We want the data to be the focus, not our design choices.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-slate-800 p-8 rounded-md border border-slate-700"
            >
              <ShieldCheck className="h-6 w-6 text-blue-400 mb-5" />
              <h3 className="text-lg font-medium text-white mb-3">Strict Data Safety</h3>
              <p className="text-sm leading-relaxed text-slate-400">
                We prioritize data safety above all else. We are building the architecture to ensure that when a broker logs a client's number, it is stored securely and can be retrieved instantly.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-slate-800 p-8 rounded-md border border-slate-700"
            >
              <WifiOff className="h-6 w-6 text-blue-400 mb-5" />
              <h3 className="text-lg font-medium text-white mb-3">Slow Network Testing</h3>
              <p className="text-sm leading-relaxed text-slate-400">
                We do not ship a feature until we have tested it ourselves on basic, slow mobile networks, because we know brokers are often out in the field with poor internet connections.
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
            Want to see what we are building?
          </h2>
          <p className="text-slate-600 text-base leading-relaxed mb-10 font-normal max-w-xl mx-auto">
            We are always happy to chat with real estate professionals. Reach out to discuss your daily workflow challenges.
          </p>
          <Link
            to="/reach-us"
            className="inline-flex items-center justify-center px-8 py-3 bg-[#2563eb] text-white rounded-md text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm"
          >
            Talk To The Builders
          </Link>
        </motion.div>
      </section>

    </div>
  );
};

export default TheCompany;