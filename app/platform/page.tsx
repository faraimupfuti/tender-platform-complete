'use client';

import { motion } from 'framer-motion';
import {
  HiArrowTrendingUp,
  HiBriefcase,
  HiCheckCircle,
  HiClock,
  HiEye,
  HiPlus,
  HiMagnifyingGlass,
} from 'react-icons/hi2';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const chartData = [
  { month: 'Jan', value: 4000, bids: 2400 },
  { month: 'Feb', value: 3000, bids: 1398 },
  { month: 'Mar', value: 2000, bids: 9800 },
  { month: 'Apr', value: 2780, bids: 3908 },
  { month: 'May', value: 1890, bids: 4800 },
  { month: 'Jun', value: 2390, bids: 3800 },
];

const tenders = [
  {
    id: 1,
    title: 'Enterprise Software Licensing',
    organization: 'Global Corp Ltd.',
    budget: '$250,000',
    deadline: '2024-04-15',
    bids: 12,
    status: 'active',
  },
  {
    id: 2,
    title: 'Cloud Infrastructure Services',
    organization: 'Tech Industries Inc.',
    budget: '$500,000',
    deadline: '2024-04-20',
    bids: 8,
    status: 'active',
  },
  {
    id: 3,
    title: 'Logistics & Supply Chain',
    organization: 'Manufacturing Co.',
    budget: '$180,000',
    deadline: '2024-04-10',
    bids: 5,
    status: 'closing-soon',
  },
  {
    id: 4,
    title: 'Office Renovation Project',
    organization: 'Design & Build Inc.',
    budget: '$120,000',
    deadline: '2024-05-01',
    bids: 15,
    status: 'active',
  },
];

const pieData = [
  { name: 'Awarded', value: 35 },
  { name: 'Pending', value: 25 },
  { name: 'Open', value: 30 },
  { name: 'Closed', value: 10 },
];

const COLORS = ['#10b981', '#f59e0b', '#0ea5e9', '#8b5cf6'];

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
    transition: { duration: 0.4 },
  },
};

export default function Dashboard() {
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
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Dashboard</h1>
              <p className="text-slate-400">Welcome back! Here's your procurement overview</p>
            </div>
            <button className="btn btn-primary flex items-center gap-2">
              <HiPlus /> New Tender
            </button>
          </div>

          {/* Search & Filter */}
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <HiMagnifyingGlass className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500 text-lg" />
              <input
                type="text"
                placeholder="Search tenders, vendors, bids..."
                className="input-base pl-12"
              />
            </div>
            <button className="btn btn-secondary flex items-center gap-2">
              <HiEye /> Filter
            </button>
          </div>
        </motion.div>

        {/* KPI Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {[
            {
              label: 'Active Tenders',
              value: '47',
              icon: HiBriefcase,
              trend: '+12%',
              color: 'from-blue-500/20 to-cyan-500/20',
            },
            {
              label: 'Total Bids',
              value: '382',
              icon: HiCheckCircle,
              trend: '+23%',
              color: 'from-emerald-500/20 to-teal-500/20',
            },
            {
              label: 'Avg Response Time',
              value: '2.4h',
              icon: HiClock,
              trend: '-5%',
              color: 'from-amber-500/20 to-orange-500/20',
            },
            {
              label: 'Cost Savings',
              value: '$1.2M',
              icon: HiArrowTrendingUp,
              trend: '+18%',
              color: 'from-purple-500/20 to-pink-500/20',
            },
          ].map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div key={idx} variants={itemVariants}>
                <div className={`glass rounded-2xl p-6 border border-slate-700 bg-gradient-to-br ${card.color} group hover:border-slate-600 transition-all`}>
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-slate-800 rounded-lg group-hover:bg-slate-700 transition-all">
                      <Icon className="text-primary-400 text-xl" />
                    </div>
                    <span className="text-xs font-semibold text-accent-emerald bg-accent-emerald/20 px-3 py-1 rounded-full">
                      {card.trend}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm mb-1">{card.label}</p>
                  <h3 className="text-3xl font-bold text-white">{card.value}</h3>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Charts Section */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Line Chart */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="glass rounded-2xl p-6 border border-slate-700">
              <h3 className="text-lg font-bold text-white mb-4">Tender Activity Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#0ea5e9"
                    strokeWidth={2}
                    dot={{ fill: '#0ea5e9' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="bids"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    dot={{ fill: '#8b5cf6' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Pie Chart */}
          <motion.div variants={itemVariants}>
            <div className="glass rounded-2xl p-6 border border-slate-700">
              <h3 className="text-lg font-bold text-white mb-4">Tender Status</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {pieData.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[idx] }}
                      />
                      <span className="text-slate-400">{item.name}</span>
                    </div>
                    <span className="font-semibold text-white">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Active Tenders Table */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="glass rounded-2xl border border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-700">
              <h3 className="text-lg font-bold text-white">Active Tenders</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700 bg-slate-800/30">
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300">Tender</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300">Organization</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300">Budget</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300">Deadline</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300">Bids</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-300">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {tenders.map((tender, idx) => (
                    <motion.tr
                      key={tender.id}
                      className="border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      viewport={{ once: true }}
                    >
                      <td className="px-6 py-4">
                        <div className="font-semibold text-white">{tender.title}</div>
                      </td>
                      <td className="px-6 py-4 text-slate-400 text-sm">{tender.organization}</td>
                      <td className="px-6 py-4 font-semibold text-primary-400">{tender.budget}</td>
                      <td className="px-6 py-4 text-slate-400 text-sm">{tender.deadline}</td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-white">{tender.bids}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`badge ${
                            tender.status === 'active'
                              ? 'badge-primary'
                              : 'badge-warning'
                          }`}
                        >
                          {tender.status === 'active' ? 'Active' : 'Closing Soon'}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 border-t border-slate-700 flex justify-between items-center">
              <p className="text-sm text-slate-400">Showing 4 of 47 tenders</p>
              <button className="text-primary-400 hover:text-primary-300 text-sm font-semibold">
                View All →
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
