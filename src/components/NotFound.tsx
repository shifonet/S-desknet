import { motion } from "framer-motion";
import { HiHome as Home, HiArrowLeft as ArrowLeft } from "react-icons/hi2";

const NotFound = ({ onHomeClick }: { onHomeClick: () => void }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-dark via-brand-dark to-[#0f1a2e] flex items-center justify-center px-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-96 h-96 bg-brand-teal/5 rounded-full blur-3xl"
          animate={{
            x: [0, 50, -50, 0],
            y: [0, -50, 50, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{ top: "10%", left: "10%" }}
        />
        <motion.div
          className="absolute w-80 h-80 bg-brand-teal/3 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 50, 0],
            y: [0, 50, -50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          style={{ bottom: "10%", right: "10%" }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center max-w-2xl"
      >
        {/* 404 Number */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mb-8"
        >
          <h1 className="text-9xl md:text-[10rem] font-bold bg-gradient-to-r from-brand-teal to-brand-teal/60 bg-clip-text text-transparent">
            404
          </h1>
        </motion.div>

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="text-lg md:text-xl text-white/60 mb-8">
          Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onHomeClick}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-brand-teal text-brand-dark font-semibold rounded-lg hover:shadow-[0_0_30px_rgba(45,212,191,0.4)] transition-shadow"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-brand-teal text-brand-teal font-semibold rounded-lg hover:bg-brand-teal/10 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </motion.button>
        </div>

        {/* Fun message */}
        <p className="mt-12 text-white/40 text-sm">
          🚀 Looks like you tried to explore uncharted territory!
        </p>
      </motion.div>
    </div>
  );
};

export default NotFound;
