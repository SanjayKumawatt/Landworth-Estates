import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FileSpreadsheet, MessageSquareWarning, AlertCircle, Smartphone } from 'lucide-react';

const TheProblem = () => {
  return (
    <div className="font-sans text-slate-700 bg-white">

      {/* =========================================================
         1. HERO SECTION: The Origin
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
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 mb-6 leading-tight">
                Why we started Landworth Estates
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed font-normal mb-8">
                When we looked closely at how local property agencies operate, we noticed a lot of daily frustration. Finding buyers is hard enough, but managing them shouldn't be. When an agency gets busy, keeping track of who wants a 2BHK and who wants a commercial shop becomes chaotic. We realized that the industry didn't need another massive sales platform; it just needed a better way to organize the basics.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative h-[400px] rounded-lg overflow-hidden shadow-sm"
            >
              <img 
                src="https://images.pexels.com/photos/3184328/pexels-photo-3184328.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Team discussing problems" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-slate-900/10 mix-blend-multiply"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================
         2. DEEP DIVE: The Spreadsheet Trap
      ========================================================= */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-12 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 h-[400px]"
          >
            <img 
              src="https://images.pexels.com/photos/6863515/pexels-photo-6863515.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Frustrated with laptop" 
              className="object-cover w-full h-full rounded-md shadow-sm grayscale-[20%]"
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
              <FileSpreadsheet className="h-6 w-6" />
              <span className="font-semibold uppercase tracking-wider text-sm">The Spreadsheet Trap</span>
            </div>
            <h2 className="text-3xl font-semibold text-slate-800 mb-6">
              Spreadsheets were built for accounting, not property management.
            </h2>
            <div className="text-slate-600 leading-relaxed font-normal space-y-4">
              <p>
                Almost every local agency we spoke to relies heavily on spreadsheets to manage their daily operations. At first, it works fine. But as your team grows and your property list expands, spreadsheets break down. 
              </p>
              <p>
                Multiple people try to edit the document at the same time, data gets accidentally deleted, and trying to open a massive file on a mobile phone while standing at a property site is nearly impossible. We are building a database that gives you the flexibility of a spreadsheet, but the stability and mobile-readiness of modern web software.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
         3. DEEP DIVE: The Limits of Chat Apps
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
              <MessageSquareWarning className="h-6 w-6" />
              <span className="font-semibold uppercase tracking-wider text-sm">Chat Is Not A Database</span>
            </div>
            <h2 className="text-3xl font-semibold text-slate-800 mb-6">
              WhatsApp groups are not a reliable system of record.
            </h2>
            <div className="text-slate-600 leading-relaxed font-normal space-y-4">
              <p>
                Through our conversations with property teams, we noticed another common pattern: most agencies try to run their entire operation through group chats. One broker messages the group asking if a specific flat is still available, and another replies hours later. 
              </p>
              <p>
                Important client requirements get buried under hundreds of daily messages. While chat apps are great for quick communication, they fail completely as a system of record. We are building Landworth Estates to act as the permanent, organized layer beneath your daily conversations.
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
              src="https://plus.unsplash.com/premium_vector-1682298201059-405b86641607?q=80&w=594&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Looking at phone messaging" 
              className="object-cover w-full h-full rounded-md shadow-sm"
            />
          </motion.div>
        </div>
      </section>

      {/* =========================================================
         4. NEW GENERATED SECTION: The Cost of Disorganization
      ========================================================= */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-12 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 h-[400px]"
          >
            <img 
              src="https://images.pexels.com/photos/4427430/pexels-photo-4427430.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Messy paper stacks" 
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
              <AlertCircle className="h-6 w-6" />
              <span className="font-semibold uppercase tracking-wider text-sm">Lost Opportunities</span>
            </div>
            <h2 className="text-3xl font-semibold text-slate-800 mb-6">
              Missing a callback costs more than just time.
            </h2>
            <div className="text-slate-600 leading-relaxed font-normal space-y-4">
              <p>
                When operations are scattered across paper notes and different apps, human error is inevitable. A client asks to be reminded about a property in two weeks, but without a reliable system, that note gets lost on a desk. 
              </p>
              <p>
                In real estate, losing a note often means losing a deal. The problem isn't a lack of effort from the team; the problem is the lack of a simple safety net. We are writing code to build that exact safety net-a clean interface that remembers the details so you don't have to rely entirely on memory.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
         5. NEW GENERATED SECTION: Built for the Field
      ========================================================= */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-12 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 order-2 md:order-1"
          >
            <div className="flex items-center gap-3 text-[#2563eb] mb-5">
              <Smartphone className="h-6 w-6" />
              <span className="font-semibold uppercase tracking-wider text-sm">Real-World Testing</span>
            </div>
            <h2 className="text-3xl font-semibold text-slate-800 mb-6">
              Brokers work in the field, not just at a desk.
            </h2>
            <div className="text-slate-600 leading-relaxed font-normal space-y-4">
              <p>
                Many legacy CRM systems assume you are sitting in a quiet office with a fast Wi-Fi connection and a large computer monitor. The reality is that property teams are constantly moving, conducting site visits, and operating in areas with poor mobile networks.
              </p>
              <p>
                That is why we are actively testing our early version on basic smartphones. If our platform takes too long to load on a 3G network while a broker is standing outside a building, we consider that a bug. Our engineering focus is on speed and low data usage.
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
              src="https://images.pexels.com/photos/8292894/pexels-photo-8292894.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Real estate site visit" 
              className="object-cover w-full h-full rounded-md shadow-sm"
            />
          </motion.div>
        </div>
      </section>

      {/* =========================================================
         6. OUR APPROACH (Centered Text Block)
      ========================================================= */}
      <section className="py-24 bg-white border-t border-slate-100 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-semibold text-slate-900 mb-6">
              Our Approach to Solving This
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed font-normal mb-10">
              Instead of trying to build a massive, complicated enterprise CRM with hundreds of features you will never use, we are developing a Minimum Viable Product (MVP) focused strictly on the basics. We are prioritizing stability and ease of use so that brokers can focus on closing deals, not learning new software.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
         7. FINAL CTA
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
            Ready to organize your workflow?
          </h2>
          <p className="text-slate-400 text-base leading-relaxed mb-10 font-normal max-w-xl mx-auto">
            We are actively looking for a few more pilot agencies to test our platform. Talk to the developers building the tool.
          </p>
          <Link
            to="/reach-us"
            className="inline-flex items-center justify-center px-8 py-3 bg-[#2563eb] text-white rounded-md text-sm font-semibold hover:bg-blue-600 transition-colors shadow-sm"
          >
            Talk To The Builders
          </Link>
        </motion.div>
      </section>

    </div>
  );
};

export default TheProblem;