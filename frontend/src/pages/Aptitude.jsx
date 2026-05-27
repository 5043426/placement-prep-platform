import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { questionsAPI } from '../services/api';
import { CheckCircle, XCircle, Zap } from 'lucide-react';

const Aptitude = () => {
  const [category, setCategory] = useState('Quantitative');
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({ correct: 0, total: 0 });

  const categories = ['Quantitative', 'Logical Reasoning', 'Verbal'];

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      try {
        const response = await questionsAPI.getQuestions(category);
        setQuestions(response.data.questions);
        setCurrentIndex(0);
        setSelectedAnswer(null);
        setShowResult(false);
      } catch (error) {
        console.error('Failed to fetch questions:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [category]);

  const handleSelectAnswer = async (optionIndex) => {
    if (showResult) return;

    setSelectedAnswer(optionIndex);

    try {
      const response = await questionsAPI.submitAnswer({
        questionId: questions[currentIndex].id,
        selectedAnswer: optionIndex,
      });

      setShowResult(true);
      if (response.data.isCorrect) {
        setStats(prev => ({ ...prev, correct: prev.correct + 1 }));
      }
      setStats(prev => ({ ...prev, total: prev.total + 1 }));
    } catch (error) {
      console.error('Failed to submit answer:', error);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setCurrentIndex(0);
      setSelectedAnswer(null);
      setShowResult(false);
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

  const question = questions[currentIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-900/10 to-slate-950 pt-20 pb-10">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <motion.div className="mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="text-4xl font-bold mb-6">
            Aptitude <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Practice</span>
          </h1>

          {/* Category Tabs */}
          <div className="flex gap-3 mb-8">
            {categories.map(cat => (
              <motion.button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  category === cat
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          {/* Stats */}
          <div className="flex gap-4 text-sm">
            <div className="glass px-4 py-2 rounded-lg border border-purple-500/20">
              <span className="text-gray-400">Progress: </span>
              <span className="text-purple-400 font-bold">
                {currentIndex + 1} / {questions.length}
              </span>
            </div>
            <div className="glass px-4 py-2 rounded-lg border border-purple-500/20">
              <span className="text-gray-400">Correct: </span>
              <span className="text-green-400 font-bold">{stats.correct}</span>
            </div>
            {stats.total > 0 && (
              <div className="glass px-4 py-2 rounded-lg border border-purple-500/20">
                <span className="text-gray-400">Accuracy: </span>
                <span className="text-cyan-400 font-bold">
                  {((stats.correct / stats.total) * 100).toFixed(0)}%
                </span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Question Card */}
        {question && (
          <motion.div
            className="glass p-8 rounded-xl border border-purple-500/20 mb-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            key={`question-${currentIndex}`}
          >
            {/* Question Text */}
            <h2 className="text-2xl font-bold mb-8 text-white leading-relaxed">{question.question}</h2>

            {/* Options */}
            <div className="space-y-4 mb-8">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === question.correctAnswer;
                const isWrong = isSelected && !isCorrect;

                let bgClass = 'bg-white/5 border-white/10 hover:bg-white/10';
                if (showResult) {
                  if (isCorrect) {
                    bgClass = 'bg-green-500/20 border-green-500/50';
                  } else if (isWrong) {
                    bgClass = 'bg-red-500/20 border-red-500/50';
                  }
                }

                return (
                  <motion.button
                    key={index}
                    onClick={() => handleSelectAnswer(index)}
                    disabled={showResult}
                    className={`w-full glass p-4 rounded-lg border border-purple-500/20 text-left transition-all ${bgClass} disabled:cursor-not-allowed`}
                    whileHover={!showResult ? { x: 10 } : {}}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold ${
                        isSelected ? 'border-purple-400' : 'border-gray-500'
                      }`}>
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span>{option}</span>
                      {showResult && isCorrect && <CheckCircle size={20} className="ml-auto text-green-400" />}
                      {showResult && isWrong && <XCircle size={20} className="ml-auto text-red-400" />}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Result */}
            {showResult && (
              <motion.div
                className={`p-4 rounded-lg mb-6 ${
                  selectedAnswer === question.correctAnswer
                    ? 'bg-green-500/20 border border-green-500/50 text-green-200'
                    : 'bg-red-500/20 border border-red-500/50 text-red-200'
                }`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <p className="font-semibold mb-2">
                  {selectedAnswer === question.correctAnswer ? '✓ Correct!' : '✗ Incorrect'}
                </p>
                <p className="text-sm">{question.explanation}</p>
              </motion.div>
            )}

            {/* Next Button */}
            {showResult && (
              <motion.button
                onClick={handleNext}
                className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-semibold py-3 rounded-lg transition-all"
                whileHover={{ scale: 1.02 }}
              >
                {currentIndex === questions.length - 1 ? 'Restart' : 'Next Question'}
              </motion.button>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Aptitude;
