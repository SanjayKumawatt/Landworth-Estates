import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FileSpreadsheet, MessageSquareWarning, FileText } from 'lucide-react';

const ProblemSummarySection = () => {
  // Framer Motion variants for staggering the cards
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl font-semibold text-slate-800 mb-4">
            The tools you are using were not built for this.
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            When we spoke to local agencies, we found that almost everyone is trying to run their business using generic apps that eventually break down under pressure.
          </p>
        </motion.div>

        {/* 3-Column Problem Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {/* Card 1: Spreadsheets */}
          <motion.div variants={cardVariants} className="bg-slate-50 p-8 rounded-lg border border-slate-100">
            <div className="bg-white w-12 h-12 rounded flex items-center justify-center text-[#2563eb] shadow-sm mb-6">
              <FileSpreadsheet className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">The Spreadsheet Trap</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              They work at first, but as your team grows, they become impossible to use on a mobile phone during site visits. Accidental deletions and outdated files cause constant confusion.
            </p>
          </motion.div>

          {/* Card 2: WhatsApp */}
          <motion.div variants={cardVariants} className="bg-slate-50 p-8 rounded-lg border border-slate-100">
            <div className="bg-white w-12 h-12 rounded flex items-center justify-center text-[#2563eb] shadow-sm mb-6">
              <MessageSquareWarning className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Chat is not a Database</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Managing operations through group chats means important client requirements get buried under hundreds of daily messages. It is a communication tool, not a system of record.
            </p>
          </motion.div>

          {/* Card 3: Paper Notes */}
          <motion.div variants={cardVariants} className="bg-slate-50 p-8 rounded-lg border border-slate-100">
            <div className="bg-white w-12 h-12 rounded flex items-center justify-center text-[#2563eb] shadow-sm mb-6">
              <FileText className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Lost Paper, Lost Deals</h3>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Jotting down a client's specific requirement on a notepad works until the notepad is misplaced. In real estate, relying entirely on memory or scattered paper is a costly risk.
            </p>
          </motion.div>
        </motion.div>

        {/* Link to Full Problem Page */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Link 
            to="/the-problem"
            className="inline-flex items-center gap-2 text-[#2563eb] font-medium hover:text-blue-800 transition-colors"
          >
            Read why we decided to fix this <span aria-hidden="true">&rarr;</span>
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default ProblemSummarySection;