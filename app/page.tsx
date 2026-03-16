'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  HiSparkles,
  HiCheckCircle,
  HiLightningBolt,
  HiShieldCheck,
  HiChartBarIcon,
  HiGlobeAlt,
  HiAdjustmentsHorizontal,
  HiBriefcase,
  HiArrowRight,
} from 'react-icons/hi2';

const features = [
  {
    icon: HiLightningBolt,
    title: 'AI-Powered Matching',
    description: 'Intelligent algorithms match vendors with ideal tenders automatically',
    color: 'from-amber-400 to-orange-500',
  },
  {
    icon: HiShieldCheck,
    title: 'Compliance Verified',
    description: 'Automated compliance checking and regulatory verification',
    color: 'from-emerald-400 to-green-500',
  },
  {
    icon: HiChartBarIcon,
    title: 'Real-time Analytics',
    description: 'Deep insights into bids, trends, and market performance',
    color: 'from-purple-400 to-violet-500',
  },
  {
    icon: HiGlobeAlt,
    title: 'Global Network',
    description: 'Connect with suppliers and buyers worldwide',
    color: 'from-blue-400 to-cyan-500',
  },
  {
    icon: HiAdjustmentsHorizontal,
    title: 'Smart Workflows',
    description: 'Automate RFQ generation and contract management',
    color: 'from-pink-400 to-rose-500',
  },
  {
    icon: HiBriefcase,
    title: 'Reputation System',
    description: 'Build trust with verified ratings and performance metrics',
    color: 'from-indigo-400 to-blue-500',
  },
];

const stats = [
  { label: 'Active Tenders', value: '12,547' },
  { label: 'Registered Vendors', value: '8,923' },
  { label: 'Successful Procurements', value: '45,231' },
  { label: 'Market Value', value: '$2.3B' },
];

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/30 mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <HiSparkles className="text-primary-400" />
              <span className="text-sm font-medium text-primary-300">AI-Powered Procurement</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
              <span className="block">Transform Your</span>
              <span className="gradient-text block">Procurement Strategy</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-8">
              Connect with global suppliers, manage complex tenders, and unlock cost savings with AI-driven insights. Built for enterprise procurement at scale.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link
                href="/register"
                className="btn btn-primary px-8 py-3 text-base flex items-center justify-center gap-2 group"
              >
                Start Free Trial
                <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/platform"
                className="btn btn-secondary px-8 py-3 text-base"
              >
                View Platform
              </Link>
            </div>

            {/* Floating Dashboard Preview */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-accent-violet/20 blur-3xl rounded-3xl -z-10" />
              <div className="glass rounded-3xl p-8 border border-primary-500/20 shadow-2xl">
                <div className="grid grid-cols-3 gap-6 mb-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-32 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary-400">{i * 12}K</div>
                        <div className="text-xs text-slate-500">{'Active'}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary-500 rounded-full" />
                      <div className="flex-1 h-2 bg-slate-800 rounded-full" />
                      <div className="text-xs text-slate-500">78%</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-y border-slate-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {stats.map((stat, idx) => (
              <motion.div key={idx} variants={itemVariants}>
                <div className="text-3xl sm:text-4xl font-bold text-primary-400 mb-2">{stat.value}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Advanced Features for
              <span className="gradient-text"> Modern Procurement</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Everything you need to manage tenders, suppliers, and contracts at scale
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="group glass rounded-2xl p-8 border border-slate-700 hover:border-primary-500/50 hover:bg-slate-800/50 card-glow cursor-pointer"
                >
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${feature.color} text-white mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white">{feature.title}</h3>
                  <p className="text-slate-400 text-sm">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="relative glass rounded-3xl p-12 sm:p-16 border border-primary-500/30 text-center overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-accent-violet/10 -z-10" />
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to revolutionize your procurement?
            </h2>
            <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
              Join thousands of enterprises managing their tenders with TenderProcure
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register" className="btn btn-primary px-8 py-3 text-base">
                Start Your Free Trial
              </Link>
              <Link href="/docs" className="btn btn-secondary px-8 py-3 text-base">
                View Documentation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
