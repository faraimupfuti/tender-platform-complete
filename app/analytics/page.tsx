'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HiSparkles,
  HiCheckCircle,
  HiExclamationTriangle,
  HiInformationCircle,
  HiArrowRight,
  HiDocumentText,
  HiUpload,
  HiLink,
} from 'react-icons/hi2';

const insights = [
  {
    type: 'success',
    title: 'Compliance Status',
    description: 'Contract meets all federal compliance requirements',
    icon: HiCheckCircle,
  },
  {
    type: 'warning',
    title: 'Payment Terms',
    description: '90-day payment terms detected. Industry average is 60 days.',
    icon: HiExclamationTriangle,
  },
  {
    type: 'info',
    title: 'Similar Tenders',
    description: '3 similar tenders found. Average savings: 15%',
    icon: HiInformationCircle,
  },
  {
    type: 'success',
    title: 'Vendor History',
    description: 'Vendor rated 4.8/5 with 47 successful contracts',
    icon: HiCheckCircle,
  },
];

const matchingSuggestions = [
  {
    vendor: 'Acme Solutions Inc.',
    matchScore: 94,
    reasons: ['Has required certifications', 'Previous experience', 'Budget alignment'],
  },
  {
    vendor: 'Global Tech Services',
    matchScore: 87,
    reasons: ['Certified supplier', 'Geographic proximity', 'Timeline match'],
  },
  {
    vendor: 'Premium Consulting Group',
    matchScore: 81,
    reasons: ['Relevant experience', 'Cost competitive', 'Quality track record'],
  },
];

export default function AIAnalysis() {
  const [activeTab, setActiveTab] = useState<'upload' | 'analyze'>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <HiSparkles className="text-primary-400 text-2xl" />
            <span className="badge badge-primary">Powered by Advanced AI</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">
            Contract & RFP Analysis
          </h1>
          <p className="text-lg text-slate-300">
            Automatically analyze contracts, identify risks, and find the best vendor matches
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Upload Section */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="glass rounded-2xl p-8 border border-slate-700 sticky top-24">
              <h2 className="text-xl font-bold text-white mb-6">Upload Document</h2>

              {/* Tabs */}
              <div className="flex gap-2 mb-6">
                <button
                  onClick={() => setActiveTab('upload')}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                    activeTab === 'upload'
                      ? 'bg-primary-500 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Upload
                </button>
                <button
                  onClick={() => setActiveTab('analyze')}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                    activeTab === 'analyze'
                      ? 'bg-primary-500 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  Paste Link
                </button>
              </div>

              {activeTab === 'upload' ? (
                <div>
                  {/* File Upload */}
                  <label className="block">
                    <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center cursor-pointer hover:border-primary-500 transition-colors group">
                      <HiUpload className="text-4xl text-slate-500 group-hover:text-primary-400 mx-auto mb-3 transition-colors" />
                      <div className="font-semibold text-white mb-1">
                        Drag & drop files here
                      </div>
                      <div className="text-sm text-slate-400">
                        or click to browse (PDF, DOCX, TXT)
                      </div>
                    </div>
                    <input type="file" className="hidden" />
                  </label>
                  <p className="text-xs text-slate-500 mt-4">
                    Max file size: 10MB. Supports PDF, DOCX, and TXT formats.
                  </p>
                </div>
              ) : (
                <div>
                  {/* Link Input */}
                  <div className="flex gap-2 mb-4">
                    <div className="relative flex-1">
                      <HiLink className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500" />
                      <input
                        type="url"
                        placeholder="https://example.com/tender.pdf"
                        className="input-base pl-10"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-slate-500">
                    Paste a direct link to analyze remote documents
                  </p>
                </div>
              )}

              <button className="btn btn-primary w-full mt-6">
                Analyze Document
              </button>
            </div>
          </motion.div>

          {/* Right: Results Section */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {/* Analysis Results */}
            <div className="space-y-6">
              {/* Document Overview */}
              <div className="glass rounded-2xl p-6 border border-slate-700">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <HiDocumentText className="text-primary-400" />
                  Document Overview
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-3 border-b border-slate-700">
                    <span className="text-slate-400">Document Type</span>
                    <span className="font-semibold text-white">Request for Proposal</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-slate-700">
                    <span className="text-slate-400">Budget</span>
                    <span className="font-semibold text-primary-400 text-lg">$500,000</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-slate-700">
                    <span className="text-slate-400">Deadline</span>
                    <span className="font-semibold text-white">2024-05-15</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-slate-400">Analysis Score</span>
                    <span className="font-semibold text-accent-emerald text-lg">94/100</span>
                  </div>
                </div>
              </div>

              {/* Key Insights */}
              <div className="glass rounded-2xl p-6 border border-slate-700">
                <h3 className="text-lg font-bold text-white mb-4">AI Insights</h3>
                <div className="space-y-3">
                  {insights.map((insight, idx) => {
                    const Icon = insight.icon;
                    const bgColor =
                      insight.type === 'success'
                        ? 'bg-accent-emerald/10 border-accent-emerald/30'
                        : insight.type === 'warning'
                          ? 'bg-accent-amber/10 border-accent-amber/30'
                          : 'bg-primary-500/10 border-primary-500/30';
                    const iconColor =
                      insight.type === 'success'
                        ? 'text-accent-emerald'
                        : insight.type === 'warning'
                          ? 'text-accent-amber'
                          : 'text-primary-400';

                    return (
                      <motion.div
                        key={idx}
                        className={`p-4 rounded-lg border ${bgColor}`}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div className="flex items-start gap-3">
                          <Icon className={`${iconColor} text-lg flex-shrink-0 mt-0.5`} />
                          <div>
                            <div className="font-semibold text-white">
                              {insight.title}
                            </div>
                            <div className="text-sm text-slate-300 mt-1">
                              {insight.description}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Smart Vendor Matching */}
              <div className="glass rounded-2xl p-6 border border-slate-700">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <HiSparkles className="text-primary-400" />
                  Recommended Vendors
                </h3>
                <div className="space-y-4">
                  {matchingSuggestions.map((suggestion, idx) => (
                    <motion.div
                      key={idx}
                      className="p-4 border border-slate-700 rounded-lg hover:border-primary-500/50 hover:bg-slate-800/30 transition-all cursor-pointer"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <div className="font-semibold text-white">
                            {suggestion.vendor}
                          </div>
                          <div className="text-xs text-slate-400 mt-1">
                            Click to view full profile
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="text-right">
                            <div className="text-xl font-bold text-primary-400">
                              {suggestion.matchScore}%
                            </div>
                            <div className="text-xs text-slate-400">Match</div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {suggestion.reasons.map((reason, ridx) => (
                          <span key={ridx} className="badge badge-primary text-xs">
                            {reason}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button className="btn btn-primary flex-1 flex items-center justify-center gap-2">
                  <HiCheckCircle /> Send to Vendors
                </button>
                <button className="btn btn-secondary flex-1">
                  Download Report
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
