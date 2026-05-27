import { motion } from 'framer-motion';

const Card = ({ children, className = '', ...props }) => (
  <motion.div
    className={`glass rounded-xl border border-purple-500/20 p-6 ${className}`}
    whileHover={{ scale: 1.02, y: -5 }}
    transition={{ type: 'spring', stiffness: 300 }}
    {...props}
  >
    {children}
  </motion.div>
);

export default Card;
