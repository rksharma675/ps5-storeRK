import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Toaster } from '../components/ui/sonner';

export function Root() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#10141D] text-white">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-950/20 via-[#10141D] to-[#10141D]"
        animate={{ opacity: [0.45, 0.65, 0.45] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <Navbar />
      <main className="relative z-10 flex-1 pt-4">
        <Outlet />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
