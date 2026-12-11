import { buildMetadata } from '@/lib/seo';
import { HeroBlock } from '@/components/blocks/hero-block';
import { Section } from '@/components/blocks/section';
import { CtaStrip } from '@/components/blocks/cta-strip';
import { ServiceCard } from '@/components/blocks/service-card';
import { services } from '@/lib/content/services';

export const metadata = buildMetadata({
  title: 'Services',
  description: 'Physiotherapy, rehabilitation and complementary services at AIM in Edmonton.',
  path: '/services',
});

const routeOnlyServices = [
  {
    slug: 'cognitive-functional-therapy',
    name: 'Cognitive Functional Therapy (CFT)',
    shortDescription:
      'Physiotherapist-led care for persistent back pain and other long-lasting musculoskeletal pain.',
  },
  {
    slug: 'functional-capacity-evaluations',
    name: 'Functional Capacity Evaluations',
    shortDescription:
      'Objective functional capacity evaluations for employers, insurers, and return-to-work decisions.',
  },
  {
    slug: 'performance-rehabilitation',
    name: 'Performance Rehabilitation',
    shortDescription: 'Performance-focused rehabilitation and sports injury care at AIM Performance West.',
  },
  {
    slug: 'return-to-work',
    name: 'Return-to-Work Programs',
    shortDescription: 'Employer-focused return-to-work programs, including modified-duty planning and coordination.',
  },
  {
    slug: 'work-conditioning',
    name: 'Work Conditioning',
    shortDescription: 'Progressive work conditioning programs supporting safe return to job demands.',
  },
  {
    slug: 'work-hardening',
    name: 'Work Hardening',
    shortDescription: 'Structured work hardening programs for physically demanding roles.',
  },
];

export default function ServicesHub() {
  const cards = [
    ...services.map((service) => ({
      slug: service.slug,
      name: service.name,
      shortDescription: service.shortDescription,
    })),
    ...routeOnlyServices,
  ];

  return (
    <>
      <HeroBlock
        eyebrow="Services"
        headline="Our Services"
        subheadline="Physiotherapy, rehabilitation and complementary services at AIM in Edmonton."
        primaryCta={{ label: 'Book Now', href: '/book' }}
        secondaryCta={{ label: 'View Conditions', href: '/conditions' }}
      />

      <Section heading="Browse our services">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((service) => (
            <ServiceCard
              key={service.slug}
              name={service.name}
              slug={service.slug}
              shortDescription={service.shortDescription}
            />
          ))}
        </div>
      </Section>

      <CtaStrip
        headline="Ready to start your recovery?"
        subheadline="Book an assessment at your nearest AIM clinic. Direct billing and WCB-Alberta or motor vehicle claim support are available where coverage applies."
        primaryCta={{ label: 'Book Now', href: '/book' }}
        secondaryCta={{ label: 'Find a Location', href: '/locations' }}
      />
    </>
  );
}
