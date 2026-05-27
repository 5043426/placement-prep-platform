import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { challengesAPI } from '../services/api';
import { Code2, Zap, Filter } from 'lucide-react';

const Coding = () => {
  const [challenges, setChallenges] = useState([]);
  const [filteredChallenges, setFilteredChallenges] = useState([]);
  const [difficulty, setDifficulty] = useState('all');
  const [loading, setLoading] = useState(false);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [code, setCode] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const fetchChallenges = async () => {
      setLoading(true);
      try {
        const response = await challengesAPI.getChallenges(
          difficulty !== 'all' ? { difficulty } : {}
        );
        setChallenges(response.data.challenges);
        setFilteredChallenges(response.data.challenges);
      } catch (error) {
        console.error('Failed to fetch challenges:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchChallenges();
  }, [difficulty]);

  const getDifficultyColor = (diff) => {
    switch (diff.toLowerCase()) {
      case 'easy':
        return 'bg-green-500/20 text-green-300 border-green-500/50';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50';
      case 'hard':
        return 'bg-red-500/20 text-red-300 border-red-500/50';
      default:
        return 'bg-gray-500/20 text-gray-300 border-gray-500/50';
    }
  };

  const handleSubmitCode = async () => {
    if (!selectedChallenge || !code.trim()) {
      alert('Please enter some code');
      return;
    }

    try {
      const response = await challengesAPI.submitSolution({
        challengeId: selectedChallenge.id,
        code,
        language: 'javascript',
      });

      setSubmitted(true);
      alert(response.data.message);
    } catch (error) {
      console.error('Failed to submit:', error);
      alert('Failed to submit solution');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity }}>
          <Zap className="text-purple-400" size={40} />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-900/10 to-slate-950 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold mb-6">
            Coding <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Challenges</span>
          </h1>

          {/* Filters */}
          <div className="flex gap-4 items-center flex-wrap">
            <div className="flex items-center gap-2 text-gray-400">
              <Filter size={18} />
              <span>Filter by difficulty:</span>
            </div>
            {['all', 'easy', 'medium', 'hard'].map(level => (
              <motion.button
                key={level}
                onClick={() => setDifficulty(level)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  difficulty === level
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.05 }}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Challenges List */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {challenges.map((challenge, i) => (
                <motion.button
                  key={challenge.id}
                  onClick={() => {
                    setSelectedChallenge(challenge);
                    setCode('');
                    setSubmitted(false);
                  }}
                  className={`w-full glass p-4 rounded-lg border transition-all text-left hover:scale-105 ${
                    selectedChallenge?.id === challenge.id
                      ? 'border-purple-500/50 bg-purple-500/10'
                      : 'border-white/10 hover:border-purple-500/30'
                  }`}
                  whileHover={{ x: 5 }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold flex-1">{challenge.title}</h3>
                    <span className={`px-2 py-1 rounded text-xs border ${getDifficultyColor(challenge.difficulty)}`}>
                      {challenge.difficulty}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 line-clamp-2">{challenge.description}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Challenge Details & Editor */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {selectedChallenge ? (
              <motion.div
                className="glass p-6 rounded-xl border border-purple-500/20 h-full"
                key={selectedChallenge.id}
              >
                <h2 className="text-2xl font-bold mb-4">{selectedChallenge.title}</h2>

                {/* Challenge Info */}
                <div className="mb-6 space-y-3">
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Description:</p>
                    <p className="text-gray-300">{selectedChallenge.description}</p>
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm mb-2">Companies:</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedChallenge.companies.map(company => (
                        <span
                          key={company}
                          className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300"
                        >
                          {company}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-gray-400 text-sm mb-2">Acceptance Rate:</p>
                    <p className="text-cyan-400 font-semibold">{selectedChallenge.acceptanceRate}</p>
                  </div>
                </div>

                {/* Code Editor */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Your Solution:</label>
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="// Write your code here..."
                    className="w-full h-48 bg-black/50 border border-white/10 rounded-lg p-4 text-white font-mono text-sm focus:outline-none focus:border-purple-400"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  onClick={handleSubmitCode}
                  className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-semibold py-3 rounded-lg transition-all flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Code2 size={18} />
                  Submit Solution
                </motion.button>

                {submitted && (
                  <motion.div
                    className="mt-4 p-4 rounded-lg bg-green-500/20 border border-green-500/50 text-green-300 text-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    ✓ Solution submitted successfully!
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <div className="glass p-8 rounded-xl border border-purple-500/20 h-full flex items-center justify-center">
                <p className="text-gray-400">Select a challenge to start coding</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Coding;
