'use client';

import { motion } from 'framer-motion';
import {
  HiSparkles,
  HiShieldCheck,
  HiBriefcase,
  HiChartBarIcon,
  HiGlobeAlt,
  HiAdjustmentsHorizontal,
  HiBolt,
  HiCog,
  HiUserGroup,
  HiCheckCircle,
} from 'react-icons/hi2';

const features = [
  {
    title: 'AI-Powered Contract Analysis',
    description: 'Automatically extract key terms, identify risks, and analyze compliance requirements from contracts',
    icon: HiSparkles,
    details: [
      'Automatic clause extraction and categorization',
      'Risk assessment and flagging',
      'Regulatory compliance checking',
      'Payment term analysis',
      'Liability and indemnification review',
    ],
  },
  {
    title: 'Smart Vendor Matching',
    description: 'Intelligent algorithms match your requirements with qualified vendors based on capabilities, history, and cost',
    icon: HiBolt,
    details: [
      'Capability-based matching',
      'Historical performance analysis',
      'Cost and timeline alignment',
      'Certifications and compliance verification',
      'Reputation scoring',
    ],
  },
  {
    title: 'Real-time Collaboration',
    description: 'Seamless communication tools for teams to evaluate bids and manage the procurement process',
    icon: HiUserGroup,
    details: [
      'Real-time comments and feedback',
      'Document version control',
      'Approval workflows',
      'Notification system',
      'Meeting integration',
    ],
  },
  {
    title: 'Advanced Analytics Dashboard',
    description: 'Gain actionable insights into your procurement trends, spending patterns, and vendor performance',
    icon: HiChartBarIcon,
    details: [
      'Spend analytics by category',
      'Vendor performance metrics',
      'Cost savings tracking',
      'Delivery reliability analysis',
      'Market trend comparisons',
    ],
  },
  {
    title: 'Automated RFQ Generation',
    description: 'Generate professional RFQs in minutes with AI-powered templates and smart suggestion system',
    icon: HiAdjustmentsHorizontal,
    details: [
      'Industry-specific templates',
      'Requirement auto-suggestion',
      'Budget optimization',
      'Compliance requirements auto-inclusion',
      'Multi-language support',
    ],
  },
  {
    title: 'Blockchain Verification',
    description: 'Immutable record of all transactions with cryptographic verification for enhanced security and transparency',
    icon: HiShieldCheck,
    details: [
      'Transaction immutability',
      'Cryptographic signatures',
      'Audit trail generation',
      'Smart contract integration',
      'Regulatory compliance documentation',
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export default function Docs() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-white">
            Platform Documentation
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Comprehensive guide to TenderProcure's advanced features and capabilities
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group glass rounded-2xl p-8 border border-slate-700 hover:border-primary-500/50 card-glow overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="p-3 w-fit bg-gradient-to-br from-primary-500/20 to-accent-violet/20 rounded-xl mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="text-primary-400 text-2xl" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-400 mb-6">{feature.description}</p>

                  <div className="space-y-3">
                    {feature.details.map((detail, didx) => (
                      <div key={didx} className="flex items-start gap-3">
                        <HiCheckCircle className="text-accent-emerald text-lg flex-shrink-0 mt-0.5" />
                        <span className="text-slate-300 text-sm">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Integration Section */}
        <motion.div
          className="mt-16 glass rounded-2xl p-8 border border-slate-700"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <HiCog className="text-primary-400 text-2xl" />
            <h2 className="text-2xl font-bold text-white">Integrations & APIs</h2>
          </div>
          <p className="text-slate-300 mb-6">
            TenderProcure integrates with your existing tools and systems through powerful APIs and pre-built connectors.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Salesforce',
              'SAP Ariba',
              'Coupa',
              'NetSuite',
              'Quick Books',
              'Slack',
              'Microsoft Teams',
              'Zapier',
            ].map((integration, idx) => (
              <div
                key={idx}
                className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg text-center hover:border-primary-500/50 transition-colors cursor-pointer"
              >
                <div className="font-semibold text-white text-sm">{integration}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Security Section */}
        <motion.div
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          viewport={{ once: true }}
        >
          {[
            {
              title: 'Enterprise Security',
              items: ['256-bit AES encryption', 'TLS 1.3 connections', 'Regular security audits'],
            },
            {
              title: 'Compliance',
              items: ['GDPR compliant', 'SOC 2 Type II', 'ISO 27001 certified'],
            },
            {
              title: 'Data Protection',
              items: ['99.99% uptime SLA', 'Automatic backups', 'Disaster recovery'],
            },
          ].map((section, idx) => (
            <div key={idx} className="glass rounded-2xl p-6 border border-slate-700">
              <h3 className="text-lg font-bold text-white mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.items.map((item, iidx) => (
                  <li key={iidx} className="flex items-center gap-2 text-slate-300">
                    <HiCheckCircle className="text-accent-emerald text-lg flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Getting Started CTA */}
        <motion.div
          className="mt-16 glass rounded-2xl p-12 border border-primary-500/30 text-center bg-gradient-to-r from-primary-500/10 to-accent-violet/10"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to explore TenderProcure?
          </h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Start your free trial today and transform your procurement process with advanced AI-powered tools.
          </p>
          <button className="btn btn-primary px-8 py-3">
            Start Free Trial
          </button>
        </motion.div>
      </div>
    </div>
  );
}
