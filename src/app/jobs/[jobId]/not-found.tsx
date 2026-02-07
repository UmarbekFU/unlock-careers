'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <div className="w-20 h-20 bg-brand-muted rounded-full flex items-center justify-center mx-auto mb-6">
          <Search className="w-10 h-10 text-brand" />
        </div>

        <h1 className="text-4xl font-bold text-dark mb-4">
          Position Not Found
        </h1>

        <p className="text-text-muted text-lg mb-8">
          The job you&apos;re looking for doesn&apos;t exist or may have been filled.
          Check out our other open positions.
        </p>

        <Link
          href="/#positions"
          className="inline-flex items-center gap-2 bg-brand text-white px-6 py-3 rounded-full font-semibold hover:bg-brand-dark transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          View All Positions
        </Link>
      </motion.div>
    </div>
  );
}
