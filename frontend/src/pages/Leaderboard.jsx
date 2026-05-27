import { useEffect, useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { leaderboardAPI } from '../services/api';
import { Trophy, Medal, Award } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [userRank, setUserRank] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const [leaderRes, rankRes] = await Promise.all([
          leaderboardAPI.getLeaderboard(100),
          user ? leaderboardAPI.getUserRank() : Promise.resolve(null),
        ]);

        setLeaderboard(leaderRes.data.leaderboard);
        if (rankRes) {
          setUserRank(rankRes.data);
        }
      } catch (error) {
        console.error('Failed to fetch leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [user]);

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Trophy size={24} className="text-yellow-400" />;
      case 2:
        return <Medal size={24} className="text-gray-400" />;
      case 3:
        return <Medal size={24} className="text-orange-600" />;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity }}>
          <Award className="text-purple-400" size={40} />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-900/10 to-slate-950 pt-20 pb-10">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trophy className="text-yellow-400" size={32} />
            <h1 className="text-4xl font-bold">
              <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Leaderboard
              </span>
            </h1>
          </div>
          <p className="text-gray-400">Compete with the best and climb the ranks</p>
        </motion.div>

        {/* User's Rank Card */}
        {userRank && (
          <motion.div
            className="mb-8 glass p-6 rounded-xl border-2 border-purple-500/50 bg-gradient-to-r from-purple-500/10 to-cyan-500/10"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm mb-1">Your Position</p>
                <h2 className="text-2xl font-bold">{userRank.name}</h2>
              </div>
              <div className="text-right space-y-2">
                <div className="text-4xl font-bold text-purple-400">#{userRank.rank}</div>
                <div className="text-sm text-gray-400">
                  <span className="text-cyan-400 font-semibold mr-2">{userRank.points} pts</span>
                  <span className="text-red-400 font-semibold">{userRank.streak} 🔥</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Leaderboard Table */}
        <motion.div
          className="glass rounded-xl border border-purple-500/20 overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-purple-500/20 bg-white/5">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">User</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">Points</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">Streak</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">Questions</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-300">Challenges</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((entry, i) => (
                  <motion.tr
                    key={entry.userId}
                    className={`border-b border-white/5 hover:bg-white/5 transition-all ${
                      userRank?.userId === entry.userId ? 'bg-purple-500/10' : ''
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.01, x: 5 }}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {getRankIcon(entry.rank)}
                        <span className="font-bold text-lg text-purple-400">#{entry.rank}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-white">{entry.name}</p>
                        <p className="text-xs text-gray-400">@user{i + 1}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-bold text-cyan-400">{entry.points}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-red-400 font-semibold">{entry.streak}🔥</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-purple-400">{entry.questionsAnswered}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-blue-400">{entry.challengesCompleted}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Info Section */}
        <motion.div
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {[
            { label: 'Points System', value: '10pts per question, 50-200pts per challenge' },
            { label: 'Streak Bonus', value: 'Maintain daily streaks for bonus multiplier' },
            { label: 'Rankings Update', value: 'Real-time leaderboard updates' },
          ].map((info, i) => (
            <motion.div
              key={i}
              className="glass p-4 rounded-lg border border-purple-500/20"
              whileHover={{ scale: 1.05 }}
            >
              <p className="text-sm font-semibold text-purple-400 mb-2">{info.label}</p>
              <p className="text-xs text-gray-400">{info.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Leaderboard;
