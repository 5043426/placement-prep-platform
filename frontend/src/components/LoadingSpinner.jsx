import { motion } from 'framer-motion';
import { Loader } from 'lucide-react';

const LoadingSpinner = () => {
  return (
    <motion.div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      >
        <Loader size={40} className="text-purple-400" />
      </motion.div>
    </motion.div>
  );
};

export default LoadingSpinner;
