import { buildMetadata } from '@/lib/seo';
import { HeroBlock } from '@/components/blocks/hero-block';
import { Section, Prose, FeatureList } from '@/components/blocks/section';
import { CtaStrip } from '@/components/blocks/cta-strip';
import { ContactLeadForm } from '@/components/contact/contact-lead-form';
import { GettingHere } from '@/components/blocks/getting-here';
import { JsonLd, medicalClinicSchema } from '@/lib/seo';
import { MAIN_HUB_GETTING_HERE } from '@/lib/content/getting-here';
import { MAIN_HUB_HOURS_SUMMARY, MAIN_HUB_OPENING_HOURS_SPECIFICATION } from '@/lib/clinic-hours';
import Link from 'next/link';

export const metadata = buildMetadata({
  title: 'Contact Us',
  description: 'Get in touch with Alberta Injury Management. Phone, email, contact form, and location information. We respond quickly to all inquiries.',
  path: '/contact',
});

export default function ContactPage({
  searchParams,
}: {
  searchParams?: { interest?: string };
}) {
  return (
    <>
      <JsonLd
        data={medicalClinicSchema({
          name: 'Alberta Injury Management',
          streetAddress: MAIN_HUB_GETTING_HERE.streetAddress,
          city: MAIN_HUB_GETTING_HERE.city,
          region: MAIN_HUB_GETTING_HERE.region,
          postalCode: MAIN_HUB_GETTING_HERE.postalCode,
          phone: '+1-780-250-8188',
          email: 'info@albertainjurymanagement.ca',
          url: 'https://aimphysiotherapy.ca/contact',
          latitude: MAIN_HUB_GETTING_HERE.latitude,
          longitude: MAIN_HUB_GETTING_HERE.longitude,
          amenityFeature: [{ name: 'Free parking', value: true }],
          openingHoursSpecification: MAIN_HUB_OPENING_HOURS_SPECIFICATION,
        })}
      />
      <HeroBlock
        headline="Get in Touch"
        subheadline="Questions, inquiries, or ready to book? We're here to help and respond quickly to all messages."
      />

      <Section heading="Quick Contact Information" muted center>
        <Prose>
          <p>
            <strong>Phone:</strong> (780) 250-8188
          </p>
          <p>
            <strong>Email:</strong> info@albertainjurymanagement.ca
          </p>
          <p>
            <strong>Hours:</strong> {MAIN_HUB_HOURS_SUMMARY}
          </p>
          <p>
            <strong>Address:</strong> {MAIN_HUB_GETTING_HERE.streetAddress}, {MAIN_HUB_GETTING_HERE.city}, {MAIN_HUB_GETTING_HERE.region} {MAIN_HUB_GETTING_HERE.postalCode}
          </p>
        </Prose>
      </Section>

      <Section heading="Getting here" subheading="Parking, transit, and directions to the Edmonton clinic" id="getting-here">
        <GettingHere />
      </Section>

      <Section heading="Contact Form" subheading="Tell us what you need and we'll get back to you within 24 hours">
        <div className="mx-auto max-w-2xl">
          <ContactLeadForm initialInterest={searchParams?.interest} />
        </div>
      </Section>

      <Section heading="Routing & Department Contact" muted center>
        <Prose>
          <p>
            <strong>Patient Bookings:</strong> Call (780) 250-8188 or book online. Most appointments available within 24-48 hours.
          </p>
          <p>
            <strong>Healthcare Referrals:</strong> Email referrals to referrals@albertainjurymanagement.ca or use our online referral form. We contact patients promptly.
          </p>
          <p>
            <strong>Employer Inquiries:</strong> Contact partnerships@albertainjurymanagement.ca to discuss workplace injury management, ergonomic assessment, or return-to-work programs.
          </p>
          <p>
            <strong>Legal Referrals:</strong> Email legal@albertainjurymanagement.ca. We provide MVA rehabilitation and detailed clinical documentation.
          </p>
          <p>
            <strong>Partnership & Acquisition:</strong> Contact partnerships@albertainjurymanagement.ca to discuss clinic acquisition, employer partnerships, research collaboration, or technology partnerships.
          </p>
          <p>
            <strong>Careers:</strong> Send your resume and cover letter to careers@albertainjurymanagement.ca. We review applications on a rolling basis.
          </p>
        </Prose>
      </Section>

      <Section heading="Quick Links" muted>
        <div className="grid gap-4 md:grid-cols-3">
          <Link href="/book" className="group rounded-lg border border-aim-divider-gray/40 bg-white p-5 transition hover:border-aim-teal/50 hover:shadow-md">
            <h4 className="font-semibold text-aim-navy group-hover:text-aim-teal">Book an Appointment</h4>
            <p className="mt-1 text-sm text-aim-slate/70">Schedule your first visit</p>
          </Link>
          <Link href="/for-patients" className="group rounded-lg border border-aim-divider-gray/40 bg-white p-5 transition hover:border-aim-teal/50 hover:shadow-md">
            <h4 className="font-semibold text-aim-navy group-hover:text-aim-teal">Patient Resources</h4>
            <p className="mt-1 text-sm text-aim-slate/70">What to expect & billing info</p>
          </Link>
          <Link href="/for-referrers" className="group rounded-lg border border-aim-divider-gray/40 bg-white p-5 transition hover:border-aim-teal/50 hover:shadow-md">
            <h4 className="font-semibold text-aim-navy group-hover:text-aim-teal">For Referrers</h4>
            <p className="mt-1 text-sm text-aim-slate/70">Healthcare referral information</p>
          </Link>
          <Link href="/for-employers" className="group rounded-lg border border-aim-divider-gray/40 bg-white p-5 transition hover:border-aim-teal/50 hover:shadow-md">
            <h4 className="font-semibold text-aim-navy group-hover:text-aim-teal">For Employers</h4>
            <p className="mt-1 text-sm text-aim-slate/70">Workplace injury management</p>
          </Link>
          <Link href="/careers" className="group rounded-lg border border-aim-divider-gray/40 bg-white p-5 transition hover:border-aim-teal/50 hover:shadow-md">
            <h4 className="font-semibold text-aim-navy group-hover:text-aim-teal">Careers</h4>
            <p className="mt-1 text-sm text-aim-slate/70">Join our team</p>
          </Link>
          <Link href="/for-patients/faq" className="group rounded-lg border border-aim-divider-gray/40 bg-white p-5 transition hover:border-aim-teal/50 hover:shadow-md">
            <h4 className="font-semibold text-aim-navy group-hover:text-aim-teal">FAQ</h4>
            <p className="mt-1 text-sm text-aim-slate/70">Answers to common questions</p>
          </Link>
        </div>
      </Section>

      <CtaStrip
        headline="Let's Connect"
        subheadline="Whether you're a patient, referrer, employer, or partner, we're ready to help."
        primaryCta={{ label: 'Call (780) 250-8188', href: 'tel:+17802508188' }}
        secondaryCta={{ label: 'Back to Home', href: '/' }}
      />
    </>
  );
}
