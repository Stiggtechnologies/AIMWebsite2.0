import Image from 'next/image';
import Link from 'next/link';

export const ANAND_BOOKING_HREF = '/book?service=persistent-pain-physiotherapy';
export const ANAND_PROFILE_HREF = '/persistent-pain-physiotherapy';

const linkButton =
  'inline-flex min-h-[44px] items-center rounded-md bg-aim-navy px-5 py-3 font-semibold text-white transition-colors hover:bg-aim-navy/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aim-navy';

/** Full clinician profile for Anand Jim John Sylem, PT (persistent pain physiotherapy). */
export function AnandProfile({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const Name = headingLevel;
  return (
    <div className="mx-auto max-w-3xl px-6 lg:px-8">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <Image
          src="/team/anand-jim-john-sylem.jpg"
          alt="Anand Jim John Sylem, physiotherapist at Alberta Injury Management in Edmonton"
          width={160}
          height={160}
          className="h-40 w-40 rounded-full object-cover shadow-md"
          priority={headingLevel === 'h1'}
        />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-aim-slate">Clinician profile</p>
          <Name id="persistent-pain-clinician" className="mt-2 text-3xl font-bold text-aim-navy">
            Anand Jim John Sylem, PT
          </Name>
          <p className="mt-1 text-lg font-semibold text-aim-teal">Persistent Pain Physiotherapy</p>
        </div>
      </div>

      <p className="mt-8 text-xl font-medium text-aim-navy">
        Helping You Understand Your Pain, Build Confidence, and Improve Your Quality of Life
      </p>
      <p className="mt-4 leading-7 text-aim-slate">
        Are you living with persistent musculoskeletal pain that has not improved despite trying different treatments? Perhaps pain is affecting your sleep, work, mood, or ability to enjoy everyday activities.
      </p>
      <p className="mt-4 leading-7 text-aim-slate">
        I provide individualized physiotherapy with the aim of helping you better understand your symptoms, build confidence in your body, and improve your ability to participate in activities that matter most to you.
      </p>
      <p className="mt-4 leading-7 text-aim-slate">
        We will work together as partners throughout your recovery, developing a treatment plan that reflects your individual needs, abilities, and goals.
      </p>

      <h3 className="mt-8 text-xl font-semibold text-aim-navy">My Approach</h3>
      <p className="mt-4 leading-7 text-aim-slate">
        My approach follows the principles of Cognitive Functional Therapy (CFT), a person-centred approach used in the management of persistent musculoskeletal pain.
      </p>
      <p className="mt-4 leading-7 text-aim-slate">
        CFT recognizes that pain is complex and can be influenced by a combination of physical, psychological, and lifestyle factors. Rather than focusing solely on where you hurt, we explore your individual experience, movement patterns, daily activities, and factors that may be contributing to ongoing symptoms and limitations.
      </p>
      <p className="mt-4 leading-7 text-aim-slate">
        Your care begins with a comprehensive assessment to understand your pain history, previous treatments, functional abilities, and personal goals.
      </p>
      <p className="mt-4 leading-7 text-aim-slate">Together, we develop an individualized treatment plan that may include:</p>
      <ul className="mt-4 list-disc space-y-3 pl-6 leading-7 text-aim-slate">
        <li><strong>Making Sense of Your Symptoms:</strong> Exploring your pain experience and identifying factors that may influence your symptoms.</li>
        <li><strong>Graded Exposure:</strong> Gradually reintroducing movements and activities that have become painful, difficult, or avoided, with the aim of building confidence and tolerance.</li>
        <li><strong>Home Exercise Program:</strong> Personalized exercises designed to support your goals, improve physical function, and encourage progress between appointments.</li>
        <li><strong>Self-Management Strategies:</strong> Developing practical approaches to managing flare-ups, pacing activities, and supporting participation in daily life.</li>
      </ul>
      <p className="mt-4 leading-7 text-aim-slate">
        Through this collaborative process, we aim to help you better understand your pain, build confidence in your body&apos;s capabilities, and support your return to meaningful activities.
      </p>

      <h3 className="mt-8 text-xl font-semibold text-aim-navy">Take the Next Step</h3>
      <p className="mt-4 leading-7 text-aim-slate">
        My focus is on helping you develop the understanding, confidence, and practical skills to manage persistent pain, improve daily function, and work toward returning to the activities that matter most to you.
      </p>
      <p className="mt-4 leading-7 text-aim-slate">
        Ready to take the next step? Book a Persistent Pain Physiotherapy Assessment at Alberta Injury Management (AIM) to discuss your concerns, explore your treatment options, and develop a personalized plan tailored to your needs.
      </p>
      <Link href={ANAND_BOOKING_HREF} className={`mt-6 ${linkButton}`}>
        Book an Appointment
      </Link>
    </div>
  );
}

/** Short card that points to the full profile, for service pages. */
export function AnandCallout() {
  return (
    <section aria-labelledby="meet-anand" className="bg-slate-50 py-14">
      <div className="mx-auto flex max-w-4xl flex-col items-start gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <Image
          src="/team/anand-jim-john-sylem.jpg"
          alt="Anand Jim John Sylem, physiotherapist at Alberta Injury Management in Edmonton"
          width={128}
          height={128}
          className="h-32 w-32 shrink-0 rounded-full object-cover shadow-md"
        />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-aim-teal">Meet your clinician</p>
          <h2 id="meet-anand" className="mt-1 text-2xl font-bold text-aim-navy">Anand Jim John Sylem, PT</h2>
          <p className="mt-2 leading-7 text-aim-slate">
            Jim provides individualized physiotherapy for people living with persistent musculoskeletal pain. His approach follows the principles of Cognitive Functional Therapy (CFT), a person-centred approach used in the management of persistent musculoskeletal pain.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href={ANAND_BOOKING_HREF} className={linkButton}>
              Book a Persistent Pain Assessment
            </Link>
            <Link
              href={ANAND_PROFILE_HREF}
              className="inline-flex min-h-[44px] items-center rounded-md border border-aim-navy px-5 py-3 font-semibold text-aim-navy hover:bg-white"
            >
              Read Anand&apos;s profile
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
