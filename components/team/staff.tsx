import Image from 'next/image';
import Link from 'next/link';

export type StaffMember = {
  slug: string;
  name: string;
  /** Title shown right after the name. Use the protected title only for College-registered physiotherapists. */
  title: string;
  photo?: string;
  photoAlt: string;
  initials?: string;
  summary: string;
  bio: string[];
  services: { label: string; href: string }[];
  bookingHref: string;
  bookingLabel: string;
  languages?: string;
};

export const STAFF: StaffMember[] = [
  {
    slug: 'anand-jim-john-sylem',
    name: 'Anand Jim John Sylem',
    title: 'PT, Physiotherapist',
    photo: '/team/anand-jim-john-sylem.jpg',
    photoAlt: 'Anand Jim John Sylem, physiotherapist at Alberta Injury Management in Edmonton',
    summary:
      'Individualized physiotherapy for people living with persistent musculoskeletal pain, following the principles of Cognitive Functional Therapy (CFT).',
    bio: [
      'Jim provides individualized physiotherapy for people living with persistent musculoskeletal pain, with the aim of helping them better understand their symptoms, build confidence in their body, and improve their ability to take part in the activities that matter most to them.',
      'His approach follows the principles of Cognitive Functional Therapy (CFT), a person-centred approach used in the management of persistent musculoskeletal pain. CFT recognizes that pain is complex and can be influenced by a combination of physical, psychological, and lifestyle factors.',
      'Through this collaborative process, Jim aims to help you better understand your pain, build confidence in your body\'s capabilities, and support your return to meaningful activities.',
    ],
    services: [
      { label: 'Persistent pain physiotherapy', href: '/persistent-pain-physiotherapy' },
      { label: 'Chronic pain rehabilitation', href: '/services/chronic-pain-rehabilitation' },
    ],
    bookingHref: '/book?service=chronic-pain-rehabilitation&practitioner=anand-jim-john-sylem',
    bookingLabel: 'Book a Persistent Pain Assessment',
  },
  {
    slug: 'gunjan-soni',
    name: 'Gunjan Soni',
    title: 'PT, Physiotherapist',
    photo: '/team/gunjan-soni.jpg',
    photoAlt: 'Gunjan Soni, physiotherapist at Alberta Injury Management in Edmonton',
    summary:
      'Physiotherapy combining manual therapy, therapeutic exercise and patient education, with experience in sports, spine, outpatient and long-term care settings.',
    bio: [
      'Gunjan Soni is a physiotherapist at Alberta Injury Management. He aims to help people restore movement, manage pain and improve their physical function through evidence-based, patient-centred care, working closely with each patient to build a treatment plan that fits their needs and goals.',
      'Gunjan has more than a decade of experience in India and Canada. He earned his Bachelor of Physiotherapy from the Government Spine Institute in Ahmedabad, India, where he treated patients at the institute’s paraplegia hospital and in outpatient practice. After moving to Canada, he completed a Diploma in Fitness and Health Promotion at Humber College in Toronto. Since then he has worked in many settings across Ontario and Alberta, including sports and spine clinics, outpatient physiotherapy and long-term care.',
      'His approach combines manual therapy, therapeutic exercise and patient education. He takes time to explain each step of recovery so patients and their families feel informed and involved. Gunjan works well in interdisciplinary teams, and he reassesses progress regularly and adjusts care as each patient works toward their goals.',
      'Gunjan is registered with the College of Physiotherapists of Alberta and is a life member of the Indian Association of Physiotherapists.',
    ],
    services: [
      { label: 'Physiotherapy', href: '/services/physiotherapy' },
      { label: 'Sports injury rehabilitation', href: '/services/sports-injury-rehabilitation' },
      { label: 'Workers\' Compensation Board (WCB) rehabilitation', href: '/services/wcb-rehabilitation' },
      { label: 'Motor vehicle accident (MVA) rehabilitation', href: '/services/mva-rehabilitation' },
    ],
    bookingHref: '/book?service=physiotherapy&practitioner=gunjan-soni',
    bookingLabel: 'Book with Gunjan',
  },
  {
    slug: 'samoya-copeland',
    name: 'Samoya Copeland',
    title: 'PT, Physiotherapist',
    photoAlt: 'Samoya Copeland, physiotherapist at Alberta Injury Management in Edmonton',
    initials: 'SC',
    summary:
      'Samoya Copeland provides physiotherapy, pelvic health physiotherapy, concussion rehabilitation, vestibular rehabilitation, shockwave therapy, and WCB and MVA rehabilitation at Alberta Injury Management.',
    bio: [
      'Samoya Copeland provides physiotherapy, pelvic health physiotherapy, concussion rehabilitation, vestibular rehabilitation, shockwave therapy, and Workers\' Compensation Board (WCB) and motor vehicle accident (MVA) rehabilitation at Alberta Injury Management.',
    ],
    services: [
      { label: 'Physiotherapy', href: '/services/physiotherapy' },
      { label: 'Pelvic health physiotherapy', href: '/services/pelvic-floor-physiotherapy' },
      { label: 'Concussion rehabilitation', href: '/services/concussion-rehabilitation' },
      { label: 'Vestibular rehabilitation', href: '/services/vestibular-rehabilitation' },
      { label: 'Workers\' Compensation Board (WCB) rehabilitation', href: '/services/wcb-rehabilitation' },
      { label: 'Motor vehicle accident (MVA) rehabilitation', href: '/services/mva-rehabilitation' },
    ],
    bookingHref: '/book?service=physiotherapy&practitioner=samoya-copeland',
    bookingLabel: 'Book with Samoya',
  },
  {
    slug: 'kimoya-goslin',
    name: 'Kimoya Goslin',
    title: 'PT, Physiotherapist',
    photoAlt: 'Kimoya Goslin, physiotherapist at Alberta Injury Management in Edmonton',
    initials: 'KG',
    summary: 'Kimoya Goslin provides pelvic health physiotherapy at Alberta Injury Management.',
    bio: [
      'Kimoya Goslin provides pelvic health physiotherapy at Alberta Injury Management.',
    ],
    services: [
      { label: 'Pelvic health physiotherapy', href: '/services/pelvic-floor-physiotherapy' },
    ],
    bookingHref: '/book?service=pelvic-floor-physiotherapy&practitioner=kimoya-goslin',
    bookingLabel: 'Book with Kimoya',
  },
  {
    slug: 'carla-clacken',
    name: 'Carla Clacken',
    title: 'Registered Massage Therapist',
    photoAlt: 'Carla Clacken, registered massage therapist at Alberta Injury Management in Edmonton',
    initials: 'CC',
    summary:
      'Carla Clacken provides therapeutic massage, deep tissue massage, hot stone massage, cupping therapy, and pre/post-natal massage at Alberta Injury Management.',
    bio: [
      'Carla Clacken provides therapeutic massage, deep tissue massage, hot stone massage, cupping therapy, and pre/post-natal massage at Alberta Injury Management.',
    ],
    services: [
      { label: 'Therapeutic massage', href: '/services/massage-therapy' },
      { label: 'Deep tissue massage', href: '/services/massage-therapy' },
      { label: 'Hot stone massage', href: '/services/massage-therapy' },
      { label: 'Cupping therapy', href: '/services/massage-therapy' },
      { label: 'Pre/post-natal massage', href: '/services/massage-therapy' },
    ],
    bookingHref: '/book?service=massage-therapy&practitioner=carla-clacken',
    bookingLabel: 'Book with Carla',
  },
  {
    slug: 'annice-pappu',
    name: 'Annice Pappu',
    title: 'Clinic Manager and Manual Osteopathic Therapist',
    photo: '/team/annice-pappu.jpg',
    photoAlt: 'Annice Pappu, clinic manager and manual osteopathic therapist at Alberta Injury Management in Edmonton',
    summary:
      'Manual osteopathic therapy with a focus on fascia, plus footwear, foot scanning and custom orthotics for the clinic.',
    bio: [
      'Annice Pappu has been part of Alberta Injury Management since 2010. In more than 15 years at the clinic, she has helped shape the patient experience in many roles. As Clinic Manager, she leads the team behind the scenes and works to make sure every patient feels welcomed, heard and well cared for.',
      'Annice completed the Holistic Health Practitioner program at Grant MacEwan University and holds a Diploma in Manual Osteopathic Therapy from the Manual Osteopathic College of Canada. She is currently completing a Post-Degree Diploma in Pedorthics at Western University, which builds on her hands-on experience with gait assessment, foot scanning and custom orthotics.',
      'In treatment, Annice offers manual osteopathic therapy with a focus on fascia, along with acupressure and reflexology. Her approach is gentle and holistic: she looks at how the whole body works together, not just where the pain is. She also manages footwear and orthotics for the clinic, with additional training in Footmaxx foot scanning and orthotic prescription.',
      'Manual osteopathic therapy, acupressure and reflexology are separate from physiotherapy services at AIM.',
    ],
    services: [
      { label: 'Manual osteopathic therapy', href: '/services/manual-osteopathy' },
      { label: 'Custom orthotics and footwear', href: '/services/orthotics' },
    ],
    bookingHref: '/intake/form?service=manual-osteopathy',
    bookingLabel: 'Request an Appointment',
    languages: 'English, Tamil and Malayalam',
  },
];

export function getStaff(slug: string) {
  return STAFF.find((s) => s.slug === slug);
}

const primaryBtn =
  'inline-flex min-h-[44px] items-center rounded-md bg-aim-navy px-5 py-3 font-semibold text-white transition-colors hover:bg-aim-navy/90';
const secondaryBtn =
  'inline-flex min-h-[44px] items-center rounded-md border border-aim-navy px-5 py-3 font-semibold text-aim-navy hover:bg-white';

function StaffPhoto({
  member: s,
  size,
  className,
}: {
  member: StaffMember;
  size: number;
  className: string;
}) {
  if (s.photo) {
    return <Image src={s.photo} alt={s.photoAlt} width={size} height={size} className={className} />;
  }
  return (
    <div
      className={`${className} flex items-center justify-center bg-aim-steel-blue font-semibold tracking-wide text-aim-navy`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {s.initials}
    </div>
  );
}

/** Short "Meet your clinician" card for service pages. */
export function StaffCallout({ slug, profileHref }: { slug: string; profileHref?: string }) {
  const s = getStaff(slug);
  if (!s) return null;
  const href = profileHref ?? `/our-team#${s.slug}`;
  return (
    <section aria-labelledby={`meet-${s.slug}`} className="bg-slate-50 py-14">
      <div className="mx-auto flex max-w-4xl flex-col items-start gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <StaffPhoto member={s} size={128} className="h-32 w-32 shrink-0 rounded-full object-cover shadow-md" />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-aim-teal">Meet your clinician</p>
          <h2 id={`meet-${s.slug}`} className="mt-1 text-2xl font-bold text-aim-navy">
            {s.name}, {s.title}
          </h2>
          <p className="mt-2 leading-7 text-aim-slate">{s.summary}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={s.bookingHref} className={primaryBtn}>{s.bookingLabel}</Link>
            <Link href={href} className={secondaryBtn}>Read {s.name.split(' ')[0]}&apos;s profile</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Full profile card used on the Our Team page. */
export function StaffProfile({ member: s }: { member: StaffMember }) {
  return (
    <article id={s.slug} className="scroll-mt-24 rounded-2xl border border-aim-divider-gray/50 bg-white p-6 sm:p-8">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <StaffPhoto member={s} size={144} className="h-36 w-36 rounded-full object-cover shadow-md" />
        <div>
          <h2 className="text-2xl font-bold text-aim-navy">{s.name}</h2>
          <p className="mt-1 font-semibold text-aim-teal">{s.title}</p>
          {s.languages && <p className="mt-1 text-sm text-aim-slate">Languages: {s.languages}</p>}
        </div>
      </div>
      <div className="mt-6 space-y-4 leading-7 text-aim-slate">
        {s.bio.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {s.services.map((svc) => (
          <Link key={`${svc.label}-${svc.href}`} href={svc.href} className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-aim-navy hover:bg-slate-200">
            {svc.label}
          </Link>
        ))}
      </div>
      <Link href={s.bookingHref} className={`mt-6 ${primaryBtn}`}>{s.bookingLabel}</Link>
    </article>
  );
}
