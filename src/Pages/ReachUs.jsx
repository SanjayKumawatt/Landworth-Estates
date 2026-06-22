import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Clock, CheckCircle2, MessageSquareText } from 'lucide-react';

const ReachUs = () => {
  // Form state management
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    contactNumber: '',
    agencyName: '',
    teamSize: '',
    challenge: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate active validation and form handling
    if (formData.fullName && formData.workEmail && formData.agencyName) {
      setIsSubmitted(true);
    }
  };

  return (
    <div className="font-sans text-slate-700 bg-white min-h-screen">
      
      {/* =========================================================
         1. TOP HEADER HERO (Plain text intro, direct and honest)
      ========================================================= */}
      <section className="bg-slate-50 border-b border-slate-200 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 mb-6">
              Let's talk about your daily workflow.
            </h1>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed font-normal">
              We are spending most of our time prioritizing our code and improving the product. However, we always want to hear from real estate professionals. If you are struggling with organizing your leads and properties, reach out. When you fill out this form, you will talk directly with the people building the product, not a sales team.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
         2. MAIN TWO-COLUMN CONTENT AREA
      ========================================================= */}
      <section className="py-20 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* LEFT COLUMN: Metadata, Address & FAQ */}
          <div className="lg:col-span-5 space-y-12">
            
            {/* Direct Contact Metadata */}
            <div className="bg-slate-50 p-8 rounded-lg border border-slate-100 space-y-6">
              <h3 className="text-base font-semibold text-slate-900 uppercase tracking-wider">
                Company Information
              </h3>
              
              <div className="space-y-4 text-sm text-slate-600 font-medium">
                <div className="flex items-start gap-3">
                  <span className="text-slate-900 font-semibold shrink-0">Company:</span>
                  <span>LANDWORTH ESTATES PRIVATE LIMITED</span>
                </div>
                
                <div className="flex items-start gap-3 leading-relaxed">
                  <MapPin className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-900 font-semibold block mb-0.5">Registered Address:</span>
                    <span>Fourth / 452, Omaxe Hazratganj, Arjunganj, Lucknow, Lucknow, Uttar Pradesh, India, 226002</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-slate-400 shrink-0" />
                  <div>
                    <span className="text-slate-900 font-semibold">Email:</span>{' '}
                    <a href="mailto:contact@realestatelandworth.in" className="text-[#2563eb] hover:underline">
                      contact@realestatelandworth.in
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-slate-200 text-slate-500 font-normal">
                  <Clock className="h-4 w-4 text-slate-400 shrink-0" />
                  <span>We respond within one working day.</span>
                </div>
              </div>
            </div>

            {/* Before You Write Section (FAQ Padding Block) */}
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-slate-900">
                What to expect when you email.
              </h3>
              <div className="space-y-5 text-sm text-slate-600 leading-relaxed font-normal">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-1">Are you currently taking new users?</h4>
                  <p>We are operating a strict waitlist right now. We only onboard one or two new agencies a week to make sure we can handle their feedback and fix any bugs they find quickly.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 mb-1">Is this a finished product?</h4>
                  <p>No. This is an  initial phase  beta. It works well for basic tasks, but you will occasionally find bugs or incomplete features. If you need a perfect, finished system, we are not ready for you yet.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 mb-1">Where are you located?</h4>
                  <p>Our core team is building this software remotely, with our registered base of operations located in Lucknow.</p>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Form Area with Interactive States */}
          <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-xl border border-slate-200">
            <AnimatePresence mode="wait">
              
              {!isSubmitted ? (
                /* THE INPUT FORM */
                <motion.form 
                  key="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Full Name *
                      </label>
                      <input 
                        type="text" 
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 border border-slate-200 text-sm focus:outline-none focus:border-[#2563eb] transition-colors rounded-sm"
                      />
                    </div>
                    
                    {/* Work Email */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Work Email *
                      </label>
                      <input 
                        type="email" 
                        name="workEmail"
                        required
                        value={formData.workEmail}
                        onChange={handleChange}
                        placeholder="Enter your professional email address"
                        className="w-full px-4 py-3 border border-slate-200 text-sm focus:outline-none focus:border-[#2563eb] transition-colors rounded-sm"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Contact Number */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Contact Number
                      </label>
                      <input 
                        type="tel" 
                        name="contactNumber"
                        value={formData.contactNumber}
                        onChange={handleChange}
                        placeholder="Enter primary mobile number"
                        className="w-full px-4 py-3 border border-slate-200 text-sm focus:outline-none focus:border-[#2563eb] transition-colors rounded-sm"
                      />
                    </div>

                    {/* Agency/Company Name */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Agency / Company Name *
                      </label>
                      <input 
                        type="text" 
                        name="agencyName"
                        required
                        value={formData.agencyName}
                        onChange={handleChange}
                        placeholder="Name of your real estate business"
                        className="w-full px-4 py-3 border border-slate-200 text-sm focus:outline-none focus:border-[#2563eb] transition-colors rounded-sm"
                      />
                    </div>
                  </div>

                  {/* Team Size Dropdown Input */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-slate-700 tracking-wider uppercase">
                      Approximate Team Size
                    </label>
                    <select
                      name="teamSize"
                      value={formData.teamSize}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#2563eb] transition-colors rounded-sm text-slate-600"
                    >
                      <option value="">Select options...</option>
                      <option value="1-5">1 - 5 active brokers</option>
                      <option value="6-15">6 - 15 active brokers</option>
                      <option value="16+">More than 16 active brokers</option>
                    </select>
                  </div>

                  {/* Primary Workflow Challenge Text Area */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      What is your biggest daily challenge?
                    </label>
                    <textarea 
                      name="challenge"
                      rows={5}
                      value={formData.challenge}
                      onChange={handleChange}
                      placeholder="Describe your current lead or property tracking tracking problems..."
                      className="w-full px-4 py-3 border border-slate-200 text-sm focus:outline-none focus:border-[#2563eb] transition-colors resize-none rounded-sm"
                    />
                  </div>

                  {/* Strictly named Submit Button Label from Guidelines */}
                  <button 
                    type="submit"
                    className="w-full bg-[#2563eb] hover:bg-blue-700 text-white font-medium text-sm py-4 rounded-sm transition-colors mt-4 shadow-sm"
                  >
                    Send My Details
                  </button>
                </motion.form>
              ) : (
                /* INLINE REPLACEMENT SUCCESS STATE (No window alert popups) */
                <motion.div 
                  key="success-banner"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="bg-blue-50 p-4 rounded-full text-[#2563eb] mb-6">
                    <CheckCircle2 className="h-12 w-12" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    Details Sent Successfully
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed max-w-sm mb-8 font-normal">
                    We have securely logged your engineering challenge and agency details. A builder from our team will review the workflow parameters and connect back within one working day.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ fullName: '', workEmail: '', contactNumber: '', agencyName: '', teamSize: '', challenge: '' });
                    }}
                    className="text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-slate-900 flex items-center gap-1.5 transition-colors"
                  >
                    <MessageSquareText className="h-4 w-4" /> Send another message
                  </button>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </section>

    </div>
  );
};

export default ReachUs;