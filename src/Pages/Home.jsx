import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, ClipboardSignature, Bell, Wrench, Smartphone, FastForward } from 'lucide-react';
import ProblemSummarySection from '../Components/ProblemSection';

const HomePage = () => {
  return (
    <div className="font-sans text-slate-700 bg-slate-50">
      
      {/* =========================================================
         1. HERO SECTION
      ========================================================= */}
      <section className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')"
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        />
        <div className="absolute inset-0 bg-slate-900/80" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-wide leading-tight mb-6">
              Building simpler tools for real estate teams.
            </h1>
            <p className="text-base md:text-lg text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed font-normal">
              We started Landworth Estates because brokers and property managers still spend hours tracking leads and building details across WhatsApp, notebooks, and messy spreadsheets. We're currently building a straightforward platform that helps real estate teams organize their daily inquiries in one place. A small group of pilot users is currently helping us test and improve the product before wider availability.
            </p>
            <Link
              to="/reach-us"
              className="inline-flex items-center justify-center px-8 py-3 bg-[#2563eb] text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
            >
              Join The Waitlist
            </Link>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
         2. CURRENT FOCUS 
      ========================================================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-800 mb-8">
              What we are working on right now in our daily sprints
            </h2>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-slate-100 p-2 rounded text-[#2563eb]">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-slate-800 mb-2">A Shared Workspace For Your Whole Team</h3>
                  <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                    We are building a basic dashboard so your entire team can see which properties are available without asking around the office. We want to eliminate the constant back-and-forth messaging just to check if a flat is still on the market.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-slate-100 p-2 rounded text-[#2563eb]">
                  <ClipboardSignature className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-slate-800 mb-2">Simple Lead Tracking That Actually Works</h3>
                  <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                    Creating a simple way to log who called about which property, replacing the need for scattered paper notes. We are actively refining this form so that adding a new client takes less than ten seconds, ensuring your team actually uses it.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-slate-100 p-2 rounded text-[#2563eb]">
                  <Bell className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-slate-800 mb-2">Basic Reminders For Important Follow-Ups</h3>
                  <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                    Testing a feature that alerts you when it's time to follow up with an interested buyer. We are writing the logic to make sure these notifications are helpful and not just annoying pop-ups that get ignored.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="hidden md:block h-full w-full"
          >
            <img 
              src="https://plus.unsplash.com/premium_vector-1682270078523-e4e510331133?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Team working together" 
              className="object-cover w-full h-full rounded-md shadow-sm"
            />
          </motion.div>
        </div>
      </section>

      {/* =========================================================
         3. THE EVERYDAY CHALLENGE 
      ========================================================= */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1 h-full w-full"
          >
            <img 
              src="https://plus.unsplash.com/premium_vector-1742262405846-89c77aa67bba?q=80&w=725&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Messy desk" 
              className="object-cover w-full h-full min-h-[300px] rounded-md shadow-sm"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 md:order-2"
          >
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-800 mb-6">
              Why simple software is harder to build, but better to use.
            </h2>
            <div className="space-y-5 text-sm md:text-base text-slate-600 leading-relaxed font-normal">
              <p>
                Most software built for real estate today is packed with features that local brokers simply do not have the time to use. When a client is waiting for a callback, nobody wants to fill out a twenty-field form just to log a simple interaction. Our engineering team is spending our current development cycle trying to strip away everything unnecessary. 
              </p>
              <p>
                We want to build an interface where adding a new property or a new lead feels entirely natural. It is a difficult balance to achieve, which is why we are testing different matte, clean layouts every week with our early users. We believe that if the software is not as easy to use as sending a text message, it will eventually be abandoned by the very people it was built to help.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section>
        <ProblemSummarySection/>
      </section>

      {/* =========================================================
         4. BUILDING IN PUBLIC 
      ========================================================= */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-800 mb-6">
              The daily reality of our development.
            </h2>
            <div className="space-y-5 text-sm md:text-base text-slate-600 leading-relaxed font-normal">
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
            className="h-full w-full"
          >
            <img 
              src="https://plus.unsplash.com/premium_vector-1682310664746-f934119dffd6?q=80&w=714&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Clean coding environment" 
              className="object-cover w-full h-[300px] md:h-full rounded-md shadow-sm"
            />
          </motion.div>
        </div>
      </section>

      {/* =========================================================
         5. RECENT DEVELOPMENT LOG 
      ========================================================= */}
      <section className="py-20 bg-slate-900 text-slate-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
              What we fixed and shipped this month.
            </h2>
            <p className="text-sm md:text-base font-normal">
              We are a startup actively building our first version. Here is exactly what our engineering team delivered in recent sprints based on pilot user feedback.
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
              <Wrench className="h-6 w-6 text-blue-400 mb-4" />
              <h3 className="text-lg font-medium text-white mb-3">Simplified Lead Entry</h3>
              <p className="text-sm leading-relaxed">
                Based on early feedback, we reduced the "Add New Lead" form from eight fields down to just four essential ones.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-slate-800 p-8 rounded-md border border-slate-700"
            >
              <Smartphone className="h-6 w-6 text-blue-400 mb-4" />
              <h3 className="text-lg font-medium text-white mb-3">Mobile View Fixes</h3>
              <p className="text-sm leading-relaxed">
                We rewrote the CSS for our property grid because early users reported it was hard to read on smaller screens while out on site visits.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-slate-800 p-8 rounded-md border border-slate-700"
            >
              <FastForward className="h-6 w-6 text-blue-400 mb-4" />
              <h3 className="text-lg font-medium text-white mb-3">Search Speed Improvements</h3>
              <p className="text-sm leading-relaxed">
                We optimized our database queries so that searching for a specific property name now takes a fraction of a second, even on slow connections.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
         6. A FAMILIAR SCENARIO 
      ========================================================= */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1 h-full w-full"
          >
             <img 
              src="https://images.pexels.com/photos/3183171/pexels-photo-3183171.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Frustrated worker checking notes" 
              className="object-cover w-full h-[300px] md:h-full rounded-md shadow-sm"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 md:order-2"
          >
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-800 mb-6">
              Does this sound like your daily operation?
            </h2>
            <div className="space-y-5 text-sm md:text-base text-slate-600 leading-relaxed font-normal">
              <p>
                You receive a call from a client looking for a specific type of commercial space. You write their details on a notepad. Two days later, a new property hits the market that perfectly matches their needs. 
              </p>
              <p>
                But the notepad is lost, or you simply forget the client's exact requirements because you've spoken to fifty other people since then. This is the exact scenario Landworth Estates is being built to eliminate forever.
              </p>
            </div>
            <div className="mt-8">
              <Link
                to="/who-we-work-with"
                className="inline-flex items-center text-[#2563eb] font-medium hover:text-blue-800 transition-colors"
              >
                See if we are a fit &rarr;
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
         7. FINAL CTA SECTION (NEW)
      ========================================================= */}
      <section className="py-24 bg-[#2563eb] text-center px-6 border-t border-blue-700">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-6">
            Let's talk about your daily workflow.
          </h2>
          <p className="text-blue-100 text-sm md:text-base leading-relaxed mb-10 font-normal max-w-2xl mx-auto">
            We are spending most of our time prioritizing our code and improving the product. However, we always want to hear from real estate professionals. If you are struggling with organizing your leads and properties, reach out.
          </p>
          <Link
            to="/reach-us"
            className="inline-flex items-center justify-center px-8 py-3 bg-white text-[#2563eb] rounded-md text-sm font-semibold hover:bg-slate-100 transition-colors shadow-md"
          >
            Request Early Access
          </Link>
        </motion.div>
      </section>

    </div>
  );
};

export default HomePage;