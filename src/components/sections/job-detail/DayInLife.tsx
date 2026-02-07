'use client';

import { motion } from 'motion/react';
import { Video, FileText, MessageCircle, Users } from 'lucide-react';
import { Job } from '@/data/jobs';

interface DayInLifeProps {
  job: Job;
}

const iconMap: Record<string, React.ElementType> = {
  'Group Sessions': Video,
  'Essay Reviews': FileText,
  'Student Support': MessageCircle,
  'Team Collaboration': Users,
  'Research & Analysis': FileText,
  'Student Consultations': Video,
  'Planning': FileText,
  'Scholarship Research': FileText,
  'Brainstorming Sessions': MessageCircle,
  'Revision Calls': Video,
  'Final Polish': FileText,
};

export default function DayInLife({ job }: DayInLifeProps) {
  if (!job.dayInLife) return null;

  return (
    <section className="py-20 bg-cream">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
            A day in the life
          </h2>
          <p className="text-text-muted text-lg">
            Here&apos;s what a typical week looks like.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {job.dayInLife.map((block, index) => {
            const Icon = iconMap[block.title] || FileText;
            return (
              <motion.div
                key={block.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-brand-muted rounded-xl flex items-center justify-center">
                    <Icon className="w-5 h-5 text-brand" />
                  </div>
                  <h3 className="font-semibold text-dark text-lg">{block.title}</h3>
                </div>
                <ul className="space-y-2">
                  {block.activities.map((activity, i) => (
                    <li key={i} className="text-text-muted text-sm flex items-start gap-2">
                      <span className="text-brand mt-1">•</span>
                      {activity}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
