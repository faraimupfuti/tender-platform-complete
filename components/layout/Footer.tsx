'use client';

import Link from 'next/link';
import { HiTwitter, HiLinkedin, HiGithub, HiMail } from 'react-icons/hi';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 glass-dark mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company */}
          <div>
            <h3 className="text-white font-bold mb-4">TenderProcure</h3>
            <p className="text-slate-400 text-sm">Enterprise-grade procurement platform connecting buyers and suppliers globally.</p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-slate-400 hover:text-primary-400">Features</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400">Pricing</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400">Security</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400">API</Link></li>
            </ul>
          </div>

          {/* Company Info */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-slate-400 hover:text-primary-400">About</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400">Blog</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400">Careers</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400">Contact</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-slate-400 hover:text-primary-400">Privacy</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400">Terms</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400">Compliance</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary-400">Sitemap</Link></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">© 2024 TenderProcure. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-primary-400">
                <HiTwitter size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary-400">
                <HiLinkedin size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary-400">
                <HiGithub size={20} />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary-400">
                <HiMail size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
