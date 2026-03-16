'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HiMagnifyingGlass,
  HiFunnel,
  HiArrowRight,
  HiCalendar,
  HiCurrencyDollar,
  HiCheckCircle,
  HiMapPin,
} from 'react-icons/hi2';

const allTenders = [
  {
    id: 1,
    title: 'Enterprise Software Licensing',
    organization: 'Global Corp Ltd.',
    category: 'Software',
    budget: { min: 100000, max: 500000 },
    deadline: '2024-04-15',
    views: 342,
    bids: 12,
    location: 'United States',
    status: 'Active',
    tags: ['Software', 'Enterprise', 'Annual'],
  },
  {
    id: 2,
    title: 'Cloud Infrastructure Services',
    organization: 'Tech Industries Inc.',
    category: 'Cloud',
    budget: { min: 250000, max: 1000000 },
    deadline: '2024-04-20',
    views: 289,
    bids: 8,
    location: 'EU',
    status: 'Active',
    tags: ['Cloud', 'DevOps', 'Long-term'],
  },
  {
    id: 3,
    title: 'Logistics & Supply Chain Solutions',
    organization: 'Manufacturing Co.',
    category: 'Services',
    budget: { min: 50000, max: 200000 },
    deadline: '2024-04-10',
    views: 156,
    bids: 5,
    location: 'APAC',
    status: 'Closing Soon',
    tags: ['Logistics', 'Supply Chain', 'Contract'],
  },
  {
    id: 4,
    title: 'Office Renovation & Design',
    organization: 'Design & Build Inc.',
    category: 'Construction',
    budget: { min: 80000, max: 250000 },
    deadline: '2024-05-01',
    views: 421,
    bids: 15,
    location: 'United Kingdom',
    status: 'Active',
    tags: ['Construction', 'Design', 'Project'],
  },
  {
    id: 5,
    title: 'Cybersecurity Consulting',
    organization: 'FinTech Solutions',
    category: 'Consulting',
    budget: { min: 75000, max: 300000 },
    deadline: '2024-04-25',
    views: 267,
    bids: 9,
    location: 'Canada',
    status: 'Active',
    tags: ['Security', 'Consulting', 'Compliance'],
  },
  {
    id: 6,
    title: 'Marketing & Communications Agency',
    organization: 'Global Brand Co.',
    category: 'Services',
    budget: { min: 120000, max: 400000 },
    deadline: '2024-05-10',
    views: 198,
    bids: 11,
    location: 'Australia',
    status: 'Active',
    tags: ['Marketing', 'Agency', 'Annual'],
  },
];

const categories = ['All', 'Software', 'Cloud', 'Services', 'Construction', 'Consulting'];

export default function TendersMarketplace() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const filteredTenders = allTenders.filter((tender) => {
    const matchesSearch =
      tender.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tender.organization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || tender.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-white mb-4">Active Tenders</h1>
          <p className="text-lg text-slate-300 mb-8">
            Browse and participate in procurement opportunities worldwide
          </p>

          {/* Search Bar */}
          <div className="flex gap-4 mb-6">
            <div className="flex-1 relative">
              <HiMagnifyingGlass className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500 text-lg" />
              <input
                type="text"
                placeholder="Search tenders by title, organization..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-base pl-12"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn btn-secondary flex items-center gap-2"
            >
              <HiFunnel /> Filter
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-3 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-primary-500 text-white'
                    : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Results */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {filteredTenders.map((tender, idx) => (
            <motion.div
              key={tender.id}
              className="group glass rounded-2xl p-6 border border-slate-700 hover:border-primary-500/50 transition-all cursor-pointer hover:bg-slate-800/50"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              viewport={{ once: true }}
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-4 mb-3">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors mb-2">
                        {tender.title}
                      </h3>
                      <p className="text-slate-400 text-sm">{tender.organization}</p>
                    </div>
                    <span
                      className={`badge ${
                        tender.status === 'Active'
                          ? 'badge-primary'
                          : 'badge-warning'
                      }`}
                    >
                      {tender.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-6 mt-4 text-sm">
                    <div className="flex items-center gap-2 text-slate-300">
                      <HiCurrencyDollar className="text-accent-emerald" />
                      ${(tender.budget.min / 1000).toFixed(0)}K - ${(tender.budget.max / 1000).toFixed(0)}K
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <HiCalendar className="text-accent-amber" />
                      Closes {tender.deadline}
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <HiMapPin className="text-accent-rose" />
                      {tender.location}
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <HiCheckCircle className="text-primary-400" />
                      {tender.bids} bids
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {tender.tags.map((tag, tidx) => (
                      <span
                        key={tidx}
                        className="badge badge-primary text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="btn btn-primary flex items-center gap-2 self-end md:self-auto">
                  View Details
                  <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}

          {filteredTenders.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-white mb-2">No tenders found</h3>
              <p className="text-slate-400">Try adjusting your search or filters</p>
            </div>
          )}
        </motion.div>

        {/* Pagination */}
        {filteredTenders.length > 0 && (
          <motion.div
            className="mt-12 flex justify-center items-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <button className="btn btn-secondary px-4 py-2">← Previous</button>
            <div className="flex gap-2">
              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    page === 1
                      ? 'bg-primary-500 text-white'
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            <button className="btn btn-secondary px-4 py-2">Next →</button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
