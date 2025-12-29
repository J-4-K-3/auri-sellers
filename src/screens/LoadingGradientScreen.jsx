import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const WAVE_WIDTH = 240;

const LoadingGradientScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/signin', { replace: true });
    }, 10000); // Navigate after 3 seconds

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="loading-container">
      <div className="loading-gradient">
        <div className="loading-logo-container">
          <h1 className="loading-logo">Auri Shop</h1>
          <p className="loading-tagline">One small step for you, one big leap for your business.</p>
        </div>
        <motion.div
          className="loading-wave"
          animate={{
            x: [-WAVE_WIDTH, WAVE_WIDTH * 2],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            repeatType: 'loop',
            ease: 'linear',
          }}
        >
          <div className="loading-wave-fill" />
        </motion.div>
      </div>
    </div>
  );
};

export default LoadingGradientScreen;