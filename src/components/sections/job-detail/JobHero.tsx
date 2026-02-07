'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft, Wifi, ArrowRight } from 'lucide-react';
import { Job } from '@/data/jobs';

interface JobHeroProps {
  job: Job;
}

export default function JobHero({ job }: JobHeroProps) {
  return (
    <section className="bg-cream py-20">
      <div className="max-w-4xl mx-auto px-6">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <Link
            href="/#positions"
            className="inline-flex items-center gap-2 text-text-muted hover:text-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all positions</span>
          </Link>
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-wrap gap-3 mb-6"
        >
          {job.type.map((t) => (
            <span
              key={t}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-brand-muted text-brand text-sm font-medium rounded-full"
            >
              {t === 'Remote' && <Wifi className="w-3.5 h-3.5" />}
              {t}
            </span>
          ))}
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl md:text-5xl font-bold text-dark mb-4"
        >
          {job.title}
        </motion.h1>

        {/* Tagline */}
        {job.tagline && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-xl text-brand font-medium mb-6"
          >
            {job.tagline}
          </motion.p>
        )}

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-text-muted text-lg max-w-2xl mb-10"
        >
          {job.description}
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap gap-4"
        >
          <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand text-white px-8 py-4 rounded-full font-semibold hover:bg-brand-dark transition-colors"
          >
            Apply Now
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#overview"
            className="inline-flex items-center gap-2 border-2 border-gray-200 text-dark px-8 py-4 rounded-full font-semibold hover:border-brand hover:text-brand transition-colors"
          >
            Learn More
          </a>
        </motion.div>
      </div>
    </section>
  );
}
