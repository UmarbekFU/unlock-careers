'use client';

import { motion } from 'motion/react';
import { Clock, Users, Wifi, Briefcase } from 'lucide-react';
import { Job } from '@/data/jobs';

interface JobOverviewProps {
  job: Job;
}

const iconMap: Record<string, React.ElementType> = {
  '10+ hours/week': Clock,
  'Flexible hours': Clock,
  '~15 students per group': Users,
  'Strategy focused': Briefcase,
  'Writing focused': Briefcase,
  'Fully remote': Wifi,
};

export default function JobOverview({ job }: JobOverviewProps) {
  if (!job.keyHighlights) return null;

  return (
    <section className="py-16 bg-white" id="overview">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {job.keyHighlights.map((highlight, index) => {
            const Icon = iconMap[highlight] || Briefcase;
            return (
              <motion.div
                key={highlight}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center p-6 bg-background rounded-2xl shadow-soft card-hover"
              >
                <div className="w-14 h-14 bg-brand-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-brand" />
                </div>
                <p className="font-semibold text-dark">{highlight}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
