'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { jobs, generateJobSchema } from '@/data/jobs';

export default function JobListings() {
  return (
    <section className="py-24 bg-cream" id="positions">
      {jobs.map((job) => (
        <script
          key={`schema-${job.id}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(generateJobSchema(job)) }}
        />
      ))}

      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-text-muted text-sm uppercase tracking-wide mb-4">Open positions</p>
          <h2 className="text-3xl md:text-4xl font-bold text-dark">
            Find your role
          </h2>
        </motion.div>

        <div className="divide-y divide-gray-200">
          {jobs.map((job, index) => {
            const hasDetailPage = job.tagline !== undefined;

            const JobRow = (
              <div className="py-6 flex items-center justify-between group">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-semibold text-dark text-lg group-hover:text-brand transition-colors">
                      {job.title}
                    </h3>
                    <span className="text-xs text-green-700 bg-green-50 px-2 py-0.5 rounded">
                      Remote
                    </span>
                  </div>
                  <p className="text-text-muted text-sm">
                    {job.type.join(' · ')}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-brand group-hover:translate-x-1 transition-all" />
              </div>
            );

            if (hasDetailPage) {
              return (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <Link href={`/jobs/${job.id}`} className="block">
                    {JobRow}
                  </Link>
                </motion.div>
              );
            }

            return (
              <motion.a
                key={job.id}
                href={job.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="block"
              >
                {JobRow}
              </motion.a>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-text-muted mt-8"
        >
          Don&apos;t see a fit?{' '}
          <a href="mailto:asadbekurakov2023@gmail.com" className="text-brand hover:underline">
            Reach out anyway
          </a>
        </motion.p>
      </div>
    </section>
  );
}
