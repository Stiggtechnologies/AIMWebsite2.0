import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Book an Appointment | Alberta Injury Management Edmonton',
  description:
    'Request a physiotherapy, massage therapy, or manual osteopathy appointment at Alberta Injury Management in Edmonton. Choose your practitioner, preferred time, and we will confirm shortly.',
  path: '/book',
});

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return children;
}
