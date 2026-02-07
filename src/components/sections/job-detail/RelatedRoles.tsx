'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, Wifi } from 'lucide-react';
import { getOtherJobs } from '@/data/jobs';

interface RelatedRolesProps {
  currentJobId: string;
}

export default function RelatedRoles({ currentJobId }: RelatedRolesProps) {
  const otherJobs = getOtherJobs(currentJobId);

  if (otherJobs.length === 0) return null;

  return (
    <section className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
            Other <span className="text-brand">Open Roles</span>
          </h2>
          <p className="text-text-muted text-lg">
            Not quite the right fit? Check out these positions.
          </p>
        </motion.div>

        <div className="space-y-4">
          {otherJobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link
                href={`/jobs/${job.id}`}
                className="block group"
              >
                <div className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover border border-gray-100 hover:border-brand/30 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-dark text-lg group-hover:text-brand transition-colors">
                          {job.title}
                        </h3>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-muted text-brand text-xs font-semibold rounded-full">
                          <Wifi className="w-3 h-3" />
                          Remote
                        </span>
                      </div>
                      <p className="text-text-muted text-sm line-clamp-1">
                        {job.description}
                      </p>
                    </div>
                    <div className="w-10 h-10 bg-brand-muted rounded-full flex items-center justify-center group-hover:bg-brand transition-colors ml-4">
                      <ArrowRight className="w-5 h-5 text-brand group-hover:text-white transition-colors" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-8"
        >
          <Link
            href="/#positions"
            className="text-brand font-semibold hover:underline inline-flex items-center gap-1"
          >
            View all positions
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
