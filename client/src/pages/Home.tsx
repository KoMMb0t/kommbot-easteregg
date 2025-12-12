import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import MatrixRain from '@/components/MatrixRain';
import Terminal from '@/components/Terminal';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink } from 'lucide-react';

export default function Home() {
  const [glitchActive, setGlitchActive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-primary font-mono relative overflow-hidden flex flex-col">
      <MatrixRain />
      
      <main className="flex-1 container mx-auto px-4 py-12 relative z-10 flex flex-col items-center justify-center gap-12">
        
        {/* Header Section */}
        <div className="text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative inline-block"
          >
            <h1 
              className={`text-6xl md:text-8xl font-display font-bold tracking-tighter ${glitchActive ? 'glitch-text' : ''}`}
              data-text="KoMMb0t"
            >
              KoMMb0t
            </h1>
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-2xl text-primary/80 max-w-2xl mx-auto"
          >
            Where Code Meets <span className="text-accent">Infinity</span>
          </motion.p>
        </div>

        {/* Terminal Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="w-full"
        >
          <Terminal />
        </motion.div>

        {/* Footer Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Button 
            variant="outline" 
            className="border-primary text-primary hover:bg-primary hover:text-black transition-all duration-300 group"
            onClick={() => window.open('https://github.com/KoMMb0t/KoMMb0t', '_blank')}
          >
            <Github className="mr-2 h-4 w-4 group-hover:animate-pulse" />
            Return to GitHub
          </Button>
          
          <Button 
            variant="ghost" 
            className="text-accent hover:text-accent/80 hover:bg-accent/10"
            onClick={() => window.open('https://github.com/KoMMb0t', '_blank')}
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            Explore KoMMun1v3r5e
          </Button>
        </motion.div>

      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-sm text-primary/40">
        <p>System ID: K0MM-807-X // Status: UNSTABLE</p>
        <p className="mt-1">Made with 💚 in the Matrix</p>
      </footer>
    </div>
  );
}
