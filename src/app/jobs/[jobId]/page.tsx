import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { jobs, getJobById, generateJobSchema } from '@/data/jobs';
import JobHero from '@/components/sections/job-detail/JobHero';
import JobOverview from '@/components/sections/job-detail/JobOverview';
import WhatYouDo from '@/components/sections/job-detail/WhatYouDo';
import JobRequirements from '@/components/sections/job-detail/JobRequirements';
import DayInLife from '@/components/sections/job-detail/DayInLife';
import WhoThrivesHere from '@/components/sections/job-detail/WhoThrivesHere';
import Compensation from '@/components/sections/job-detail/Compensation';
import ApplicationCTA from '@/components/sections/job-detail/ApplicationCTA';
import RelatedRoles from '@/components/sections/job-detail/RelatedRoles';

interface Props {
  params: Promise<{ jobId: string }>;
}

export async function generateStaticParams() {
  return jobs
    .filter(job => job.tagline) // Only mentor jobs with detail page content
    .map((job) => ({
      jobId: job.id,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { jobId } = await params;
  const job = getJobById(jobId);

  if (!job) {
    return {
      title: 'Job Not Found | UNLOCK Admissions',
    };
  }

  return {
    title: `${job.title} | Careers at UNLOCK Admissions`,
    description: job.fullDescription,
    openGraph: {
      title: `${job.title} | UNLOCK Admissions`,
      description: job.fullDescription,
      url: `https://unlockadmissions.uz/jobs/${job.id}`,
      type: 'website',
    },
  };
}

export default async function JobDetailPage({ params }: Props) {
  const { jobId } = await params;
  const job = getJobById(jobId);

  if (!job || !job.tagline) {
    notFound();
  }

  return (
    <div className="job-detail-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateJobSchema(job)) }}
      />

      <JobHero job={job} />
      <JobOverview job={job} />
      <WhatYouDo job={job} />
      <JobRequirements job={job} />
      {job.dayInLife && <DayInLife job={job} />}
      {job.idealCandidate && <WhoThrivesHere job={job} />}
      {job.compensation && <Compensation job={job} />}
      <ApplicationCTA job={job} />
      <RelatedRoles currentJobId={job.id} />
    </div>
  );
}
