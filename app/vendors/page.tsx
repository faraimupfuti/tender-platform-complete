'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  HiMagnifyingGlass,
  HiFunnel,
  HiStar,
  HiMapPin,
  HiBriefcase,
  HiCheckCircle,
  HiArrowRight,
  HiTrophy,
} from 'react-icons/hi2';

const vendors = [
  {
    id: 1,
    name: 'Acme Solutions Inc.',
    category: 'Software',
    location: 'San Francisco, USA',
    rating: 4.8,
    reviews: 247,
    specialties: ['Cloud', 'DevOps', 'Enterprise'],
    certifications: ['ISO 27001', 'SOC 2', 'AWS Partner'],
    projects: 156,
    avgResponseTime: '2.4h',
    onTime: 98,
    image: '🏢',
  },
  {
    id: 2,
    name: 'Global Tech Services',
    category: 'Consulting',
    location: 'London, UK',
    rating: 4.6,
    reviews: 189,
    specialties: ['Strategy', 'Digital', 'Infrastructure'],
    certifications: ['ISO 9001', 'PRINCE2', 'ITIL'],
    projects: 234,
    avgResponseTime: '1.8h',
    onTime: 99,
    image: '🌍',
  },
  {
    id: 3,
    name: 'Premium Consulting Group',
    category: 'Consulting',
    location: 'New York, USA',
    rating: 4.9,
    reviews: 312,
    specialties: ['Management', 'Finance', 'Operations'],
    certifications: ['MBB Experience', 'Top Tier'],
    projects: 423,
    avgResponseTime: '1.5h',
    onTime: 100,
    image: '📊',
  },
  {
    id: 4,
    name: 'Logistics Pro Ltd.',
    category: 'Logistics',
    location: 'Singapore',
    rating: 4.7,
    reviews: 156,
    specialties: ['Supply Chain', 'Distribution', 'Warehousing'],
    certifications: ['APICS', 'CSCP'],
    projects: 287,
    avgResponseTime: '3.2h',
    onTime: 97,
    image: '📦',
  },
  {
    id: 5,
    name: 'Cloud Innovations Ltd.',
    category: 'Cloud',
    location: 'Dublin, Ireland',
    rating: 4.8,
    reviews: 203,
    specialties: ['AWS', 'Azure', 'GCP'],
    certifications: ['AWS Gold', 'Azure Expert'],
    projects: 189,
    avgResponseTime: '2.1h',
    onTime: 99,
    image: '☁️',
  },
  {
    id: 6,
    name: 'Design Excellence Studio',
    category: 'Design',
    location: 'Amsterdam, Netherlands',
    rating: 4.9,
    reviews: 267,
    specialties: ['UX/UI', 'Branding', 'Web'],
    certifications: ['Adobe Gold', 'Figma Certified'],
    projects: 354,
    avgResponseTime: '1.9h',
    onTime: 98,
    image: '🎨',
  },
];

const categories = ['All', 'Software', 'Consulting', 'Logistics', 'Cloud', 'Design'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export default function Vendors() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('rating');

  const filteredVendors = vendors
    .filter((vendor) => {
      const matchesSearch =
        vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === 'All' || vendor.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviews - a.reviews;
      if (sortBy === 'projects') return b.projects - a.projects;
      return 0;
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
          <h1 className="text-4xl font-bold text-white mb-4">Verified Vendors</h1>
          <p className="text-lg text-slate-300 mb-8">
            Discover and connect with vetted suppliers worldwide
          </p>

          {/* Search Bar */}
          <div className="flex gap-4 mb-6 flex-col sm:flex-row">
            <div className="flex-1 relative">
              <HiMagnifyingGlass className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500 text-lg" />
              <input
                type="text"
                placeholder="Search vendors by name or service..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-base pl-12"
              />
            </div>
            <button className="btn btn-secondary flex items-center gap-2 justify-center">
              <HiFunnel /> Filter
            </button>
          </div>

          {/* Tabs and Sort */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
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
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-base text-sm"
            >
              <option value="rating">Sort by Rating</option>
              <option value="reviews">Sort by Reviews</option>
              <option value="projects">Sort by Projects</option>
            </select>
          </div>
        </motion.div>

        {/* Vendors Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredVendors.map((vendor, idx) => (
            <motion.div
              key={vendor.id}
              variants={itemVariants}
              className="group glass rounded-2xl overflow-hidden border border-slate-700 hover:border-primary-500/50 transition-all hover:bg-slate-800/50 card-glow"
            >
              {/* Header */}
              <div className="p-6 border-b border-slate-700 bg-gradient-to-r from-slate-800/50 to-slate-900/50">
                <div className="flex items-start justify-between mb-3">
                  <div className="text-4xl">{vendor.image}</div>
                  {vendor.rating === 4.9 && (
                    <div className="flex items-center gap-1 bg-accent-amber/20 px-2 py-1 rounded">
                      <HiTrophy className="text-accent-amber text-lg" />
                      <span className="text-xs font-bold text-accent-amber">Top</span>
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary-400 transition-colors">
                  {vendor.name}
                </h3>
                <div className="flex items-center gap-2 text-sm text-slate-400 mb-2">
                  <HiMapPin className="text-accent-rose" size={16} />
                  {vendor.location}
                </div>
              </div>

              {/* Rating */}
              <div className="px-6 py-4 border-b border-slate-700">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <HiStar
                          key={i}
                          size={16}
                          className={
                            i < Math.floor(vendor.rating)
                              ? 'text-accent-amber fill-accent-amber'
                              : 'text-slate-600'
                          }
                        />
                      ))}
                    </div>
                    <span className="font-bold text-white">{vendor.rating}</span>
                  </div>
                  <span className="text-sm text-slate-400">
                    {vendor.reviews} reviews
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="px-6 py-4 space-y-4">
                {/* Performance Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-800/50 rounded-lg p-3">
                    <div className="text-xs text-slate-400 mb-1">Avg Response</div>
                    <div className="font-bold text-white">{vendor.avgResponseTime}</div>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-3">
                    <div className="text-xs text-slate-400 mb-1">On-Time Rate</div>
                    <div className="font-bold text-accent-emerald">{vendor.onTime}%</div>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex gap-3 text-xs">
                  <div className="flex items-center gap-1 text-slate-300">
                    <HiBriefcase className="text-primary-400" size={16} />
                    <span>{vendor.projects} projects</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-300">
                    <HiCheckCircle className="text-accent-emerald" size={16} />
                    <span>Verified</span>
                  </div>
                </div>

                {/* Specialties */}
                <div className="flex flex-wrap gap-2">
                  {vendor.specialties.map((spec, sidx) => (
                    <span
                      key={sidx}
                      className="badge badge-primary text-xs"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Certifications */}
                <div className="flex flex-wrap gap-2">
                  {vendor.certifications.map((cert, cidx) => (
                    <span
                      key={cidx}
                      className="badge badge-success text-xs"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="px-6 py-4 border-t border-slate-700 flex gap-2">
                <button className="flex-1 btn btn-primary flex items-center justify-center gap-2">
                  View Profile
                  <HiArrowRight size={16} />
                </button>
                <button className="btn btn-secondary px-4">Message</button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredVendors.length === 0 && (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-white mb-2">No vendors found</h3>
            <p className="text-slate-400">Try adjusting your search or filters</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
