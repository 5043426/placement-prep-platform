import { motion } from 'framer-motion';

const Toast = ({ toasts, onRemove }) => {
  const getBackgroundColor = (type) => {
    switch (type) {
      case 'success':
        return 'bg-green-500/20 border-green-500/50 text-green-200';
      case 'error':
        return 'bg-red-500/20 border-red-500/50 text-red-200';
      case 'warning':
        return 'bg-yellow-500/20 border-yellow-500/50 text-yellow-200';
      default:
        return 'bg-blue-500/20 border-blue-500/50 text-blue-200';
    }
  };

  return (
    <div className="fixed top-24 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className={`glass border ${getBackgroundColor(toast.type)} p-4 rounded-lg min-w-[300px]`}
        >
          {toast.message}
        </motion.div>
      ))}
    </div>
  );
};

export default Toast;
