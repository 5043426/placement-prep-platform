import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClass = 'px-6 py-2 rounded-lg font-semibold transition-all font-medium';
  
  const variants = {
    primary: 'bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white',
    secondary: 'bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300',
    outline: 'border border-purple-500/50 hover:bg-purple-500/10 text-purple-300',
    danger: 'bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/50',
  };

  return (
    <motion.button
      className={`${baseClass} ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
