import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Mail, MapPin } from 'lucide-react';
import logo from "../assets/logo2.png"

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 font-sans text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          
          {/* Column 1: Company Note (Honest Startup Tone) */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2 text-white">
            <img src={logo} className='h-11' alt="" />
              <span className="font-bold tracking-tight text-base uppercase">
                LANDWORTH ESTATES
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed font-normal text-[13px] max-w-sm">
              We are a small team based in Lucknow, currently building our first version to help real estate teams organize daily workflows. No bloat, just stable tools built alongside our pilot users.
            </p>
          </div>

          {/* Column 2: Platform Links */}
          <div className="md:col-span-3 space-y-4 md:pl-8">
            <h4 className="text-white font-medium tracking-wider text-xs uppercase">
              Platform Links
            </h4>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link to="/the-problem" className="hover:text-white transition-colors">
                  The Problem
                </Link>
              </li>
              <li>
                <Link to="/the-company" className="hover:text-white transition-colors">
                  The Company
                </Link>
              </li>
              <li>
                <Link to="/product-stage" className="hover:text-white transition-colors">
                  Product Stage
                </Link>
              </li>
              <li>
                <Link to="/who-we-work-with" className="hover:text-white transition-colors">
                  Who We Work With
                </Link>
              </li>
              <li>
                <Link to="/reach-us" className="hover:text-white transition-colors">
                  Reach Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Registered Office Details (Mandatory Plain Text) */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="text-white font-medium tracking-wider text-xs uppercase">
              Registered Office
            </h4>
            <div className="space-y-3 text-[13px] text-slate-400">
              <div className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
                <span>
                  Fourth / 452, Omaxe Hazratganj, Arjunganj, Lucknow, Lucknow, Uttar Pradesh, India, 226002
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-slate-500 shrink-0" />
                <a href="mailto:contact@realestatelandworth.in" className="hover:text-white transition-colors">
                  contact@realestatelandworth.in
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="mt-12 pt-8 border-t border-slate-800/60 items-center text-[12px]  justify-center">
          
          {/* Exact MCA Capitalization for Company Name */}
          <div className="text-slate-500">
            © 2026 LANDWORTH ESTATES PRIVATE LIMITED. All rights reserved.
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;