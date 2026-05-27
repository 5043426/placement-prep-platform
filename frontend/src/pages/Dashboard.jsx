import { useEffect, useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import { leaderboardAPI, questionsAPI, challengesAPI } from '../services/api';
import { Flame, Award, BookOpen, Code, TrendingUp, Zap } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userRank, setUserRank] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [rankRes, progressRes, challengeRes] = await Promise.all([
          leaderboardAPI.getUserRank(),
          questionsAPI.getProgress(),
          challengesAPI.getProgress(),
        ]);

        setUserRank(rankRes.data);
        setStats({
          questionsAttempted: progressRes.data.stats.totalAttempts,
          questionsCorrect: progressRes.data.stats.correctAnswers,
          accuracy: progressRes.data.stats.accuracy,
          challengesCompleted: challengeRes.data.stats.completed,
        });
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const statCards = [
    {
      title: 'Daily Streak',
      value: user?.streak || 0,
      icon: Flame,
      color: 'from-red-500 to-orange-500',
      bgColor: 'bg-red-500/10',
    },
    {
      title: 'Points',
      value: user?.points || 0,
      icon: Zap,
      color: 'from-yellow-500 to-amber-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      title: 'Your Rank',
      value: userRank?.rank || 'N/A',
      icon: Award,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      title: 'Questions Solved',
      value: stats?.questionsAttempted || 0,
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-500/10',
    },
  ];

  const chartData = [
    { day: 'Mon', value: 65 },
    { day: 'Tue', value: 78 },
    { day: 'Wed', value: 92 },
    { day: 'Thu', value: 81 },
    { day: 'Fri', value: 85 },
    { day: 'Sat', value: 95 },
    { day: 'Sun', value: 70 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-900/10 to-slate-950 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Welcome Section */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">{user?.name}</span>
          </h1>
          <p className="text-gray-400">You're on a {user?.streak || 0} day streak! Keep the momentum going 🚀</p>
        </motion.div>

        {/* Stat Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {statCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                className={`glass p-6 rounded-xl border border-purple-500/20 ${card.bgColor}`}
                whileHover={{ scale: 1.05, translateY: -5 }}
                transition={{ type: 'spring', stiffness: 300 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">{card.title}</p>
                    <p className="text-3xl font-bold mt-2">{card.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${card.color} opacity-20`}>
                    <Icon size={24} className={`text-gradient bg-gradient-to-r ${card.color} bg-clip-text text-transparent`} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Performance Chart */}
          <motion.div
            className="lg:col-span-2 glass p-6 rounded-xl border border-purple-500/20"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-xl font-bold mb-6">Weekly Performance</h2>
            <div className="flex items-end justify-around h-48 gap-2">
              {chartData.map((data, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-center gap-2"
                  initial={{ height: 0 }}
                  animate={{ height: '100%' }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="relative flex-1 w-8 flex items-end">
                    <motion.div
                      className="w-full bg-gradient-to-t from-purple-600 to-cyan-400 rounded-t-lg"
                      initial={{ height: 0 }}
                      animate={{ height: `${(data.value / 100) * 100}%` }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }}
                      whileHover={{ scale: 1.05, originY: 1 }}
                    />
                  </div>
                  <span className="text-xs text-gray-400">{data.day}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            className="glass p-6 rounded-xl border border-purple-500/20 space-y-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-xl font-bold">Quick Stats</h2>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-400">Accuracy</span>
                  <span className="text-sm font-semibold text-purple-400">{stats?.accuracy || 0}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-purple-500 to-cyan-500 h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${stats?.accuracy || 0}%` }}
                    transition={{ duration: 1 }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-400">Challenges</span>
                  <span className="text-sm font-semibold text-cyan-400">{stats?.challengesCompleted || 0}</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <motion.div
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((stats?.challengesCompleted || 0) * 10, 100)}%` }}
                    transition={{ duration: 1 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Upcoming Tasks */}
        <motion.div
          className="mt-8 glass p-6 rounded-xl border border-purple-500/20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-xl font-bold mb-4">Upcoming Tasks</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { task: 'Complete 5 DSA questions', icon: Code, color: 'purple' },
              { task: 'Mock Interview Session', icon: TrendingUp, color: 'cyan' },
              { task: 'Review Progress', icon: BookOpen, color: 'blue' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  className="bg-white/5 border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-all"
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-start gap-3">
                    <Icon size={20} className={`text-${item.color}-400 flex-shrink-0`} />
                    <span className="text-sm">{item.task}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
