import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Code, Mic, TrendingUp, Zap } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-900/20 to-slate-950 overflow-hidden">
      {/* Navigation */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-40 glass border-b border-purple-500/20"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
          >
            PrepHub
          </Link>
          <div className="flex gap-4">
            <Link
              to="/login"
              className="px-4 py-2 text-sm rounded-lg hover:bg-white/10 transition-all"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 text-sm rounded-lg bg-purple-600 hover:bg-purple-700 transition-all"
            >
              Signup
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 pt-32 pb-20">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-6xl md:text-7xl font-bold mb-6 leading-tight"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Your <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">Perfect Placement</span> Preparation Partner
          </motion.h1>

          <motion.p
            className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Master DSA, ace mock interviews, and land your dream job with PrepHub's comprehensive preparation platform
          </motion.p>

          <motion.div
            className="flex gap-4 justify-center flex-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link
              to="/signup"
              className="px-8 py-4 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-semibold transition-all flex items-center gap-2 group"
            >
              Get Started
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="px-8 py-4 rounded-lg border border-purple-500/50 hover:bg-purple-500/10 text-white font-semibold transition-all">
              Watch Demo
            </button>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, staggerChildren: 0.1 }}
        >
          {[
            {
              icon: BookOpen,
              title: 'Aptitude Practice',
              description: 'Master quantitative reasoning, logical thinking, and verbal skills',
              color: 'from-blue-500 to-purple-500',
            },
            {
              icon: Code,
              title: 'Coding Challenges',
              description: 'Solve real problems asked by top tech companies',
              color: 'from-purple-500 to-pink-500',
            },
            {
              icon: Mic,
              title: 'Mock Interviews',
              description: 'AI-powered interview simulation with real questions',
              color: 'from-pink-500 to-red-500',
            },
            {
              icon: TrendingUp,
              title: 'Progress Tracking',
              description: 'Real-time analytics and performance insights',
              color: 'from-cyan-500 to-blue-500',
            },
            {
              icon: Zap,
              title: 'Leaderboard',
              description: 'Compete with peers and climb the rankings',
              color: 'from-yellow-500 to-orange-500',
            },
            {
              icon: BookOpen,
              title: 'Interview Experiences',
              description: 'Learn from real interview experiences shared by users',
              color: 'from-green-500 to-cyan-500',
            },
          ].map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                className="glass p-6 rounded-xl border border-purple-500/20 group hover:border-purple-500/50 transition-all"
                whileHover={{ scale: 1.05, y: -10 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className={`p-3 rounded-lg bg-gradient-to-br ${feature.color} opacity-20 w-fit mb-4 group-hover:opacity-30 transition-opacity`}>
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats */}
        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          {[
            { value: '10K+', label: 'Users' },
            { value: '500+', label: 'Questions' },
            { value: '1K+', label: 'Challenges' },
            { value: '95%', label: 'Success Rate' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="glass p-6 rounded-xl border border-purple-500/20"
              whileHover={{ scale: 1.05 }}
            >
              <p className="text-3xl font-bold text-purple-400 mb-2">{stat.value}</p>
              <p className="text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* CTA Section */}
      <motion.div
        className="relative mt-20 py-20 px-4 bg-gradient-to-r from-purple-900/30 to-cyan-900/30 rounded-2xl max-w-6xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to begin your journey?</h2>
          <p className="text-gray-400 mb-6">Join thousands of students preparing for their dream jobs</p>
          <Link
            to="/signup"
            className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 rounded-lg text-white font-semibold transition-all"
          >
            Start Preparing Now
          </Link>
        </div>
      </motion.div>

      {/* Footer */}
      <motion.footer
        className="mt-20 pt-10 border-t border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 pb-10 text-center text-gray-400 text-sm">
          <p>© 2024 PrepHub. Empowering the next generation of tech professionals.</p>
        </div>
      </motion.footer>
    </div>
  );
};

export default Home;
