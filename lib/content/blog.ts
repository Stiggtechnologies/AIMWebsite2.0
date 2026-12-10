// AIM Website 2.0 — Blog / Resources content module.
// Drop-in companion to lib/content/conditions.ts (same shape: typed array + getBySlug).
// No MDX / no new deps — body is a structured block array rendered by the
// existing Section / Prose / FeatureList components (see handoff for the
// app/resources/[slug]/page.tsx render component + renderInline helper).
//
// Assembled by aim-seo-content-engine: 14 previously-live posts
// (8 carrying freshness updates) + 16 new = 30 total.
// This is the COMPLETE data module and a drop-in replacement for
// lib/content/blog.ts. It is the file consumed by scripts/ship-resources-batch.mjs.

export type BlogBlock =
  | { kind: 'h2'; text: string }
  | { kind: 'h3'; text: string }
  | { kind: 'p'; text: string }      // text may contain **bold** and [label](/href) inline markdown
  | { kind: 'ul'; items: string[] }  // items may contain inline markdown
  | { kind: 'ol'; items: string[] }
  | { kind: 'hr' };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;          // <meta description> + OG description
  category: string;
  tags: string[];
  author: string;
  publishedAt: string;          // ISO date
  lastUpdated: string;          // ISO date
  readingMinutes: number;
  relatedConditions: string[];  // condition slugs (lib/content/conditions.ts)
  relatedServices: string[];    // service slugs (lib/content/services.ts)
  body: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "sciatica-what-it-is-and-how-its-treated",
    title: "Sciatica: What It Actually Is and How It's Treated",
    description:
      "Sciatica is a symptom, not a diagnosis. What's behind the leg pain, what helps in the first 6 weeks, FAQs, and when to escalate — with guidance for Edmonton and Alberta patients.",
    category: "Physiotherapy",
    tags: ["sciatica", "back pain", "nerve pain", "physiotherapy"],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-10",
    lastUpdated: "2026-10-15",
    readingMinutes: 7,
    relatedConditions: ["sciatica", "back-pain"],
    relatedServices: ["physiotherapy", "chiropractic-care", "chronic-pain-rehabilitation"],
    body: [
      { kind: "h2", text: "The short answer" },
      {
        kind: "p",
        text: "Sciatica is a symptom — leg pain (often with numbness or tingling) that follows the path of the sciatic nerve — not a diagnosis on its own. The most common driver is irritation of a lumbar nerve root from a disc bulge or herniation. Most cases improve over weeks with structured rehab; surgery is the exception, not the rule.",
      },
      { kind: "h2", text: "What you might feel" },
      {
        kind: "p",
        text: "A typical sciatica pattern: pain that runs from the low back or buttock into the back or side of the thigh, sometimes past the knee into the calf or foot. It can be sharp, burning, or electric. You might notice numbness, pins and needles, or weakness in the leg. Symptoms are often worse with sitting, bending forward, sneezing, or coughing — and can be eased by standing, walking, or specific positions.",
      },
      { kind: "h2", text: "Why it usually settles" },
      {
        kind: "p",
        text: "Most disc-related nerve irritation calms down as the chemical and mechanical pressure on the nerve resolves. Imaging changes don't have to disappear for symptoms to disappear — many people with old disc findings have no pain at all. The body adapts.",
      },
      { kind: "h2", text: "What rehab focuses on" },
      {
        kind: "ul",
        items: [
          "**Calming the irritated nerve:** finding positions and movements that reduce leg symptoms (often called \"centralization\" — moving symptoms back toward the spine and out of the leg)",
          "**Restoring movement:** graded mobility for the spine and hips, manual therapy where helpful",
          "**Building tolerance:** progressive strength work for the trunk, hips, and legs",
          "**Education:** flare management, posture and load through the day, and why \"the disc out of place\" or \"bone-on-bone\" language usually isn't accurate",
        ],
      },
      { kind: "h2", text: "A reasonable timeline" },
      {
        kind: "p",
        text: "Many cases of acute sciatica improve substantially within 6–12 weeks of structured rehab. Some are quicker. Some — particularly with significant nerve compression — take longer and may benefit from co-management with a physician for medication or imaging. Everyone's course is different, so treat these as general ranges rather than promises.",
      },
      { kind: "h2", text: "Everyday habits that help during a flare" },
      {
        kind: "ul",
        items: [
          "**Keep moving in short, comfortable bouts.** Gentle walking is usually better tolerated than long stretches of sitting or lying down — see [is bed rest bad for back pain?](/resources/is-bed-rest-bad-for-back-pain).",
          "**Break up sitting.** If you work at a desk, stand or walk briefly every 30–45 minutes and review your set-up with our [desk setup guide](/resources/desk-setup-for-back-and-neck-pain).",
          "**Find your easing position.** Note which positions reduce leg symptoms and use them to settle a flare, then return to activity gradually.",
          "**Avoid aggressive stretching of the back of the leg** while the nerve is irritated; it can aggravate symptoms.",
        ],
      },
      { kind: "h2", text: "Sciatica treatment in Edmonton: who to see first" },
      {
        kind: "p",
        text: "In Alberta you can book [physiotherapy](/services/physiotherapy) without a physician referral, which makes it a practical first step for leg pain that follows a nerve pattern. If symptoms are mild and recent, a physiotherapy assessment can confirm the pattern, rule out red flags and start a graded plan. Some people also use [chiropractic care](/services/chiropractic-care) alongside exercise-based rehab. If you are unsure, our guide on [when to see a physio for back pain](/resources/when-to-see-a-physio-for-back-pain) explains how to decide, and our [back pain](/conditions/back-pain) and [sciatica](/conditions/sciatica) pages outline what an assessment involves.",
      },
      { kind: "h2", text: "Frequently asked questions" },
      { kind: "h3", text: "Is walking good for sciatica?" },
      {
        kind: "p",
        text: "For many people, gentle walking helps because it keeps the spine and nerve moving without prolonged pressure. Start with short, comfortable distances and build gradually. If walking reliably sends pain further down the leg, scale back and mention it at your assessment.",
      },
      { kind: "h3", text: "Do I need an MRI for sciatica?" },
      {
        kind: "p",
        text: "Often not at the start. Imaging is usually considered when there are red flags, progressive weakness, or no improvement after a reasonable period of rehab. Many people have disc findings on a scan with no symptoms at all, so a scan alone rarely decides the plan.",
      },
      { kind: "h3", text: "Can sciatica come back?" },
      {
        kind: "p",
        text: "It can. Building trunk and hip strength, managing sitting and lifting load, and knowing how to settle an early flare lower the chance that a recurrence becomes a long episode, though they cannot guarantee it will not return.",
      },
      { kind: "h2", text: "When to escalate" },
      {
        kind: "ul",
        items: [
          "Progressive weakness in the leg (foot drop, difficulty going up on toes or down on heels)",
          "New bowel or bladder changes, or saddle-area numbness — urgent medical assessment",
          "No meaningful improvement after 6–8 weeks of consistent rehab",
          "Pain severe enough that you can't sleep or function despite reasonable medication",
        ],
      },
      { kind: "h2", text: "What we don't recommend" },
      {
        kind: "ul",
        items: [
          "Long bed rest",
          "\"Just stretching it out\" without a plan — random hamstring stretching often aggravates an irritated nerve",
          "Repeated imaging without a clear clinical question — most findings don't change the plan",
        ],
      },
      { kind: "hr" },
      {
        kind: "p",
        text: "Leg pain that isn't settling? [Book an assessment](/book) or [find your nearest clinic](/locations). If your plan covers it, ask about [direct billing](/services/direct-billing). This article is educational and does not replace an individual assessment.",
      },
    ],
  },
  {
    slug: "postpartum-pelvic-floor-recovery",
    title: "Postpartum Pelvic Floor Recovery: What's Normal and What Isn't",
    description:
      "A practical guide to postpartum pelvic floor recovery — what to expect in the first 6–12 weeks, what's not normal, what pelvic floor physio involves, returning to exercise, and accessing care in Alberta.",
    category: "Pelvic Health",
    tags: [
      "pelvic floor",
      "postpartum",
      "postpartum pelvic floor recovery",
      "women's health",
      "physiotherapy",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-10",
    lastUpdated: "2026-11-26",
    readingMinutes: 8,
    relatedConditions: ["pelvic-pain", "back-pain"],
    relatedServices: ["pelvic-floor-physiotherapy", "physiotherapy", "direct-billing"],
    body: [
      {
        kind: "p",
        text: "**Postpartum pelvic floor recovery** looks different for everyone. Pregnancy and birth — vaginal or caesarean — place real demands on the pelvic floor, abdominal wall and back, and it's common for things to feel different for weeks or months afterward. This guide covers what's typically normal, which symptoms are worth getting checked, what pelvic floor physiotherapy involves, and how to access care in Edmonton and across Alberta.",
      },
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "Most pelvic floor symptoms after birth — leaking, heaviness, abdominal separation, pain with intercourse, low back or pelvic pain — are common and treatable. They are not something you have to live with. A pelvic floor physiotherapy assessment around the 6-week mark (sometimes earlier with your provider's clearance) is one of the most useful steps you can take.",
      },
      {
        kind: "h2",
        text: "What's actually normal in the first 6 weeks",
      },
      {
        kind: "ul",
        items: [
          "Bleeding (lochia) tapering over 4–6 weeks",
          "Some perineal soreness or healing scar tissue",
          "Mild urinary urgency or occasional leaks with sneezing or coughing in the first weeks",
          "A softer-feeling abdomen with visible separation between the rectus muscles",
          "Fatigue, fluid shifts, and a body that doesn't feel like yours yet",
        ],
      },
      {
        kind: "p",
        text: "These usually trend toward better. A pelvic physio's job is to help that trajectory continue and to spot the things that won't resolve on their own.",
      },
      {
        kind: "h2",
        text: "What isn't \"just normal\"",
      },
      {
        kind: "ul",
        items: [
          "Leaking urine, gas, or stool that persists past 6–8 weeks (or that you don't want to live with)",
          "A sense of heaviness, dragging, or \"something falling out\" — possible pelvic organ prolapse",
          "Pain with intercourse, tampon use, or pelvic exams",
          "Pain in the perineum, pelvis, low back, or hips that isn't improving",
          "A persistent abdominal \"doming\" or gap that limits how you move",
          "Difficulty fully emptying the bladder or bowel",
          "A C-section or perineal scar that feels stuck, painful, or numb",
        ],
      },
      {
        kind: "p",
        text: "These are common — and treatable. Pelvic physio addresses each directly. If you have heavy bleeding, fever, a wound that looks infected, calf pain or swelling, chest pain or shortness of breath, contact your doctor or midwife promptly or seek urgent care — these aren't physiotherapy concerns.",
      },
      {
        kind: "h2",
        text: "What pelvic floor physio actually does",
      },
      {
        kind: "p",
        text: "A first visit is a thorough conversation, an external assessment of how you breathe, brace, and move, and — only with your consent — an internal pelvic floor exam to assess strength, coordination, tone, and any scar tissue. An internal exam is never required; your physio can work from external assessment if you prefer. From there, your physio builds a plan that may include:",
      },
      {
        kind: "ul",
        items: [
          "Breathing and pressure-management retraining (the \"blow before you go\" idea)",
          "Pelvic floor strengthening and — just as important — down-training when muscles are too tight",
          "Scar mobilization for perineal or C-section scars",
          "Core and hip rehab integrated with daily life and parenting demands",
          "A graded return-to-running or return-to-lifting plan when you're ready (typically not before 12 weeks postpartum, longer for some)",
        ],
      },
      {
        kind: "p",
        text: "Learn more about our [pelvic floor physiotherapy](/services/pelvic-floor-physiotherapy) service and the range of issues it covers on our [pelvic pain](/conditions/pelvic-pain) page.",
      },
      {
        kind: "h2",
        text: "Returning to exercise after birth",
      },
      {
        kind: "p",
        text: "Gentle walking, breathing work and light pelvic floor and core exercises can usually begin early, as comfort allows. Higher-impact activity — running, jumping, heavy lifting, many fitness classes — is generally reintroduced gradually, and many current guidelines suggest waiting until at least around 12 weeks and being able to manage lower-level tests (walking briskly, single-leg balance, low-impact hops) without leaking, heaviness or pain. Everyone's timeline is different. A pelvic physio can check how your pelvic floor and abdominal wall are coping and give you a stepwise plan back to the activities you enjoy.",
      },
      {
        kind: "h2",
        text: "A note on timing",
      },
      {
        kind: "p",
        text: "You can often start gentle pelvic physio earlier than 6 weeks if there's pain, scar concerns, or breathing/pressure work to do. Internal assessment is usually deferred until your provider clears it. Your physio will guide what's appropriate at each stage. And it's never \"too late\" — pelvic floor physiotherapy can help with symptoms that started months or even years after giving birth.",
      },
      {
        kind: "h2",
        text: "Accessing postpartum pelvic floor physio in Alberta",
      },
      {
        kind: "ul",
        items: [
          "**No referral needed.** In Alberta you can book directly with a physiotherapist — see [do you need a referral for physiotherapy in Alberta?](/resources/referrals-in-alberta). Some insurance plans ask for a physician's note, so check yours.",
          "**Coverage.** Physiotherapy at private clinics is generally not covered by Alberta Health Care, but many extended health benefit plans include it. AIM offers [direct billing](/services/direct-billing) with many insurers.",
          "**Bring your baby if you need to.** Many people attend early visits with their baby; let the clinic know when booking.",
        ],
      },
      {
        kind: "h2",
        text: "Frequently asked questions",
      },
      {
        kind: "h3",
        text: "Is leaking after having a baby normal?",
      },
      {
        kind: "p",
        text: "It's common, especially in the early weeks, but it isn't something you have to accept long term. If leaking continues past about 6–8 weeks or bothers you at any point, pelvic floor physiotherapy is a recommended first-line approach.",
      },
      {
        kind: "h3",
        text: "Do I need pelvic floor physio if I had a C-section?",
      },
      {
        kind: "p",
        text: "Pregnancy itself places load on the pelvic floor and abdominal wall, so symptoms can occur after a caesarean too. Physio can also help with scar sensitivity, abdominal strength and returning to lifting and exercise.",
      },
      {
        kind: "h3",
        text: "Are Kegels enough?",
      },
      {
        kind: "p",
        text: "Sometimes, but not always. Some people's pelvic floor muscles are weak, while others are overactive or tight, and the right approach differs. An assessment helps make sure you're doing the right exercises, the right way.",
      },
      { kind: "hr" },
      {
        kind: "p",
        text: "**Ready to start your postpartum recovery?** [Book a pelvic floor physiotherapy assessment](/book) or [find an AIM location](/locations) in Edmonton and across Alberta.",
      },
    ],
  },
  {
    slug: "mva-physio-claim-guide-alberta",
    title: "Physiotherapy After a Motor Vehicle Accident in Alberta — Claim Guide",
    description:
      "How MVA physiotherapy claims work in Alberta under the DTPR — the first 90 days, what's covered, how Alberta's 2027 care-first change may affect you, and how AIM handles it.",
    category: "Insurance & Claims",
    tags: ["MVA", "motor vehicle accident", "DTPR", "insurance", "physiotherapy", "care-first"],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-10",
    lastUpdated: "2026-10-29",
    readingMinutes: 7,
    relatedConditions: ["whiplash", "neck-pain", "back-pain", "concussion"],
    relatedServices: ["mva-rehabilitation", "physiotherapy", "concussion-rehabilitation", "massage-therapy"],
    body: [
      { kind: "h2", text: "The short answer" },
      {
        kind: "p",
        text: "In Alberta, motor vehicle accident (MVA) injuries are typically handled under the Diagnostic and Treatment Protocols Regulation (DTPR). Most soft tissue injuries qualify for an initial period of rehabilitation funded directly by the auto insurer — at no out-of-pocket cost to you, in most cases. AIM handles the paperwork on your end so you can focus on recovery. *General information only — your individual claim is governed by the regulation, your insurer's adjuster, and your treating clinician's findings.*",
      },
      { kind: "h2", text: "Update: Alberta's care-first auto insurance change (January 1, 2027)" },
      {
        kind: "p",
        text: "The Government of Alberta has announced a new \"care-first\" auto insurance system that is scheduled to start on **January 1, 2027**. According to the province's public information, treatment for injuries such as physiotherapy, chiropractic care and psychology is intended to be covered as long as it helps recovery, and the visit limits that apply to common injuries under the current system are being removed. The province also describes faster access to care after a collision.",
      },
      {
        kind: "p",
        text: "What this means for you depends on **the date of your accident**. The rules described in this guide reflect the system in place today. The province's public summary does not spell out how collisions that happened before the start date will be handled, so confirm with your insurer or adjuster which framework applies to your claim. Details may also change as the regulations are finalized, so check [alberta.ca](https://www.alberta.ca/care-first-auto-insurance) for current information. If you were hurt in a collision, do not wait for the new system to begin — see a physician and start care as soon as you can.",
      },
      { kind: "h2", text: "What the DTPR is, in plain language" },
      {
        kind: "p",
        text: "The DTPR is the Alberta framework that classifies common MVA injuries into categories — typically referred to as **WAD I, WAD II, and WAD III** for whiplash-associated disorders, plus sprain and strain categories for other body regions. Each category has a defined protocol of approved treatment and a timeframe in which insurer-funded care is available without you needing to argue for it.",
      },
      { kind: "h2", text: "What you should do in the first 7–14 days" },
      {
        kind: "ol",
        items: [
          "See a physician (family doctor, urgent care, or ER if warranted) so injuries are documented in the medical record.",
          "Report the accident to your auto insurer and get a claim number.",
          "Book a physiotherapy assessment — most clinics, including AIM, can start treatment under the DTPR with just your claim number, adjuster's name, and date of accident.",
          "Bring your claim details to your first visit. You don't need to figure out which WAD category you fit — your physio will assess and document that.",
        ],
      },
      { kind: "h2", text: "What's typically covered" },
      {
        kind: "p",
        text: "Under the protocols, common MVA presentations (whiplash, soft tissue strains, joint sprains) qualify for an initial period of insurer-funded care that may include:",
      },
      {
        kind: "ul",
        items: [
          "Physiotherapy assessment and treatment",
          "Massage therapy (when delivered as part of an integrated rehab plan)",
          "Chiropractic care (where part of the plan)",
          "Concussion-specific rehabilitation if a concussion was sustained",
          "Vestibular rehabilitation for accident-related dizziness or balance issues",
        ],
      },
      {
        kind: "p",
        text: "If your symptoms are more severe or don't fit the protocols, your treating clinician can request additional treatment beyond the standard funding window — this often involves an injury management consultation with a physician.",
      },
      { kind: "h2", text: "What if my injuries are more complex?" },
      {
        kind: "p",
        text: "Concussions, more significant whiplash injuries, fractures, surgeries, and persistent symptoms past the standard DTPR window are common. They're not a problem — they just route slightly differently. Your physiotherapist coordinates with your physician and the insurer to keep care moving without gaps. See also our guides to the [whiplash recovery timeline](/resources/whiplash-recovery-timeline) and [what to expect after a concussion](/resources/what-to-expect-after-a-concussion).",
      },
      { kind: "h2", text: "What AIM handles for you" },
      {
        kind: "ul",
        items: [
          "Insurer billing — direct billed wherever the auto insurer permits",
          "DTPR documentation and category assessment",
          "Coordination with your family physician and any other health professionals involved",
          "Communication with your adjuster about progress and treatment plans",
          "Referral within AIM to massage, chiro, vestibular, or concussion rehab where indicated",
        ],
      },
      { kind: "h2", text: "What you should bring to your first appointment" },
      {
        kind: "ul",
        items: [
          "Photo ID",
          "Your auto insurance claim number",
          "Your adjuster's name and contact info",
          "Date and brief description of the accident",
          "Any imaging or hospital paperwork from the day of the accident",
          "A list of current symptoms and any medications",
        ],
      },
      { kind: "h2", text: "Common questions" },
      {
        kind: "h3",
        text: "Do I need a referral for MVA physiotherapy in Alberta?",
      },
      {
        kind: "p",
        text: "Generally no — you can book directly. Your insurer may ask for documentation from a physician, so seeing one early is a good idea. More in [do you need a referral for physiotherapy in Alberta](/resources/referrals-in-alberta).",
      },
      { kind: "h3", text: "Will I pay anything out of pocket?" },
      {
        kind: "p",
        text: "In most cases under the current protocols, approved treatment is billed to the insurer. Your adjuster can confirm what applies to your claim.",
      },
      { kind: "hr" },
      {
        kind: "p",
        text: "Hurt in a collision in Edmonton or elsewhere in Alberta? [Book an assessment](/book) or [find a location](/locations). Learn more about our [MVA rehabilitation](/services/mva-rehabilitation) program.",
      },
    ],
  },
  {
    slug: "knee-pain-when-to-rest-when-to-train",
    title: "Knee Pain: When to Rest, When to Keep Training",
    description: "Most knee pain doesn't need full rest. A practical guide to load-managing through it — and when to back off and book an assessment.",
    category: "Physiotherapy",
    tags: [
      "knee pain",
      "running",
      "load management",
      "knee pain rest or exercise",
      "physiotherapy"
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-10",
    lastUpdated: "2026-12-03",
    readingMinutes: 8,
    relatedConditions: [
      "knee-pain",
      "sports-injuries",
      "post-surgical-recovery"
    ],
    relatedServices: [
      "physiotherapy",
      "sports-injury-rehabilitation",
      "direct-billing"
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer"
      },
      {
        kind: "p",
        text: "When people ask whether knee pain needs rest or exercise, the answer for most is: keep moving, but adjust the load. Most knee pain doesn't need full rest. The right answer is usually load management — adjusting how much, how often, and how hard you load the knee while you build the strength and tissue tolerance to handle more. Full rest tends to delay recovery for the majority of common knee complaints."
      },
      {
        kind: "h2",
        text: "A simple traffic-light rule"
      },
      {
        kind: "p",
        text: "Use pain during and 24 hours after activity to guide your load:"
      },
      {
        kind: "ul",
        items: [
          "**Green (0–3/10):** Continue. The knee is tolerating what you're asking of it.",
          "**Yellow (4–5/10):** Modify — drop volume, intensity, or impact. Don't stop.",
          "**Red (6+/10, or pain that lingers >24 hours):** Back off, substitute, and reassess. If it stays red across multiple sessions, book an assessment."
        ]
      },
      {
        kind: "p",
        text: "This rule isn't perfect for every diagnosis (acute injuries with swelling are different — see below), but it's a reasonable default for the most common patellofemoral, tendon-related, and overuse presentations."
      },
      {
        kind: "h2",
        text: "What good \"active rest\" looks like"
      },
      {
        kind: "p",
        text: "If you usually run, that might mean cycling, swimming, or rowing for a couple of weeks. If you usually lift heavy, drop the working weights and add tempo or single-leg work. Keep moving — deconditioned tissue is more sensitive, not less."
      },
      {
        kind: "h2",
        text: "When to actually back off"
      },
      {
        kind: "ul",
        items: [
          "A clear injury moment (twist, pop, fall) followed by swelling within hours",
          "The knee gives way or locks",
          "Pain at rest, at night, or pain that's getting worse week over week",
          "Inability to bear weight or fully straighten the knee",
          "Post-surgical knees with new pain or swelling outside your rehab plan"
        ]
      },
      {
        kind: "p",
        text: "These warrant an assessment before you experiment with load on your own."
      },
      {
        kind: "h2",
        text: "What an assessment changes"
      },
      {
        kind: "p",
        text: "A physiotherapist will sort the most likely drivers — joint, tendon, muscle, biomechanics, training error — and give you a specific load plan instead of a generic one. For runners, that often means cadence and volume tweaks plus targeted strength. For lifters, it's usually movement variation plus a 6–12 week strength build for the hips, quads, and calves. For athletes returning from injury, it's a structured return-to-sport progression with clear criteria."
      },
      {
        kind: "h2",
        text: "Common knee patterns we see"
      },
      {
        kind: "ul",
        items: [
          "**Patellofemoral pain** — front-of-knee, worse with stairs, squats, prolonged sitting",
          "**Patellar / quadriceps tendinopathy** — point-tender just below or above the kneecap, jumps and decelerations are provocative",
          "**IT band-related lateral knee pain** — common in runners ramping mileage",
          "**Medial joint line pain** — meniscal-type irritation, often respond well to rehab without surgery",
          "**Post-arthroscopy / post-ACL reconstruction** — structured rehab is the rule, not the exception"
        ]
      },
      {
        kind: "h2",
        text: "Knee pain: rest or exercise in the first two weeks?",
      },
      {
        kind: "p",
        text: "If there was no clear injury moment and the knee isn't swollen or unstable, a sensible starting point for the first couple of weeks looks like this:",
      },
      {
        kind: "ol",
        items: [
          "**Find your tolerable baseline.** Cut back the activity that flares the knee (for example halve your run distance or drop deep squats) instead of stopping everything.",
          "**Keep the rest of you moving.** Walking, cycling or swimming at a comfortable level helps keep the knee tolerant of load.",
          "**Start simple strength work.** Exercises like sit-to-stands, wall sits, step-ups and calf raises, kept in the green zone, build the capacity the knee needs.",
          "**Re-check after each session and the next morning.** Use the traffic-light rule above to decide whether to hold, progress or back off.",
          "**Book an assessment** if things aren't clearly improving after about two weeks, or sooner if any of the red flags above apply.",
        ],
      },
      {
        kind: "h2",
        text: "Winter in Alberta: keeping knees moving when it's icy",
      },
      {
        kind: "p",
        text: "Edmonton winters often push runners and walkers indoors or off routine. A sudden switch, such as moving all your running to a treadmill or indoor track, or piling on skating or ski days over the holidays, is a common time for knee flare-ups. Change one variable at a time, build volume back gradually, and keep up your strength work. If you slip on ice and your knee swells quickly or feels unstable, treat it as an acute injury and get it assessed.",
      },
      {
        kind: "h2",
        text: "Knee pain FAQ",
      },
      {
        kind: "h3",
        text: "Should I use ice or heat on a sore knee?",
      },
      {
        kind: "p",
        text: "Either can help with comfort in the short term. Many people find ice easier for a recent, swollen knee and heat more comfortable for stiffness. Neither replaces gradual loading, which is what helps most common knee complaints over time.",
      },
      {
        kind: "h3",
        text: "Do I need an MRI before starting physio?",
      },
      {
        kind: "p",
        text: "Usually not. Most common knee problems can be assessed clinically, and imaging findings don't always match symptoms. If your assessment suggests a significant structural injury, your physiotherapist will recommend medical follow-up and imaging.",
      },
      {
        kind: "h3",
        text: "Do I need a referral to see a physiotherapist in Alberta?",
      },
      {
        kind: "p",
        text: "No. You can book directly with a physiotherapist in Alberta. Some extended health plans need a referral before they reimburse, so check your plan. AIM offers [direct billing](/services/direct-billing) to many insurers.",
      },
      { kind: "hr" },
      {
        kind: "p",
        text: "**Knee not settling?** [Book a physiotherapy assessment](/book) or [find an AIM location](/locations) in Edmonton and across Alberta. For more on sport-related knee problems, see [sports injury rehabilitation](/services/sports-injury-rehabilitation).",
      },
    ]
  },
  {
    slug: "first-appointment-checklist",
    title: "Your First Appointment: A Simple Checklist",
    description: "A simple checklist for your first physiotherapy or rehab visit at AIM — what to bring, what to wear, referrals, direct billing, and what to expect.",
    category: "Patient Information",
    tags: [
      "new patient",
      "first visit",
      "what to expect",
      "direct billing",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-06",
    lastUpdated: "2026-07-09",
    readingMinutes: 5,
    relatedConditions: [],
    relatedServices: [
      "physiotherapy",
    ],
    body: [
      {
        kind: "h2",
        text: "Before your visit",
      },
      {
        kind: "ul",
        items: [
          "**Insurance info** — card, member ID, plan and group number, date of birth.",
          "**Imaging or reports** — anything from your physician or surgeon that's relevant.",
          "**A short symptom timeline** — when symptoms started, what's helped, what's made it worse.",
          "**What success looks like** — one or two specific things you'd like to do again.",
        ],
      },
      {
        kind: "h2",
        text: "Do you need a referral?",
      },
      {
        kind: "p",
        text: "In Alberta, physiotherapists are direct-access providers — you can book an assessment without a physician referral. Some insurance plans do require a referral for reimbursement, so it's worth a quick check of your benefits before your first visit. We cover the details in [Do You Need a Referral for Physiotherapy in Alberta?](/resources/referrals-in-alberta)",
      },
      {
        kind: "h2",
        text: "What to wear",
      },
      {
        kind: "p",
        text: "Comfortable clothing you can move in. For lower-body assessments, athletic shorts help. For shoulder or neck, a tank top or t-shirt. Pelvic floor visits are private — wear what's comfortable.",
      },
      {
        kind: "h2",
        text: "At the clinic",
      },
      {
        kind: "p",
        text: "Arrive 10–15 minutes early to complete intake. Your therapist will take a thorough history, assess movement and relevant tests, and discuss findings and a plan with you. Most first visits are 45–60 minutes.",
      },
      {
        kind: "h2",
        text: "Paying for your visit: direct billing",
      },
      {
        kind: "p",
        text: "AIM can direct-bill most major insurers, so in many cases you only pay any portion your plan doesn't cover. Bring your insurance card and plan details and our front desk will confirm what your plan allows. If you're coming after a motor vehicle accident or through WCB-Alberta, different funding rules apply — mention this when you book so we can set the file up correctly from day one. More on how assessment and treatment work: [our physiotherapy service page](/services/physiotherapy).",
      },
      {
        kind: "h2",
        text: "After the visit",
      },
      {
        kind: "p",
        text: "You'll typically leave with a plan — exercises, expectations, and a follow-up cadence. We aim to give you a clear sense of trajectory so you know what to expect.",
      },
    ],
  },
  {
    slug: "whiplash-recovery-timeline",
    title: "Whiplash Recovery Timeline: What to Expect",
    description: "Realistic whiplash recovery timelines week by week, what helps, what slows recovery, the concussion overlap to watch for, and how Alberta's DTPR insurance coverage works.",
    category: "MVA",
    tags: [
      "whiplash",
      "MVA",
      "neck pain",
      "rehab",
      "concussion",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-06",
    lastUpdated: "2026-07-16",
    readingMinutes: 7,
    relatedConditions: [
      "whiplash",
      "neck-pain",
      "concussion",
    ],
    relatedServices: [
      "mva-rehabilitation",
      "physiotherapy",
    ],
    body: [
      {
        kind: "h2",
        text: "A typical trajectory",
      },
      {
        kind: "p",
        text: "Most people with whiplash improve substantially within 6–12 weeks of structured rehab. Symptoms often peak in the first 24–72 hours, then settle steadily with appropriate care. Persistent cases benefit from a more layered approach.",
      },
      {
        kind: "h2",
        text: "First steps after the collision",
      },
      {
        kind: "p",
        text: "What you do in the first days matters — both for recovery and for your insurance claim. Get checked early (family doctor, urgent care, or a physiotherapy assessment), report the collision to your insurer, and start gentle movement rather than resting the neck completely. Alberta's insurance protocols actually support early treatment: you can begin physiotherapy without waiting for claim paperwork to finish. Our [MVA claim guide](/resources/mva-physio-claim-guide-alberta) walks through the Alberta process step by step, and [what to do after a car accident in Alberta](/resources/what-to-do-after-a-car-accident-alberta) covers the full checklist from the roadside onward.",
      },
      {
        kind: "h2",
        text: "Week-by-week (roughly)",
      },
      {
        kind: "ul",
        items: [
          "**Week 1:** Symptoms peak. Goal is gentle range of motion, sleep, and pain management. Avoid prolonged immobilization.",
          "**Weeks 2–4:** Manual therapy, graded movement, and beginning loading. Headache and dizziness work where present.",
          "**Weeks 4–8:** Return to most daily and recreational activities. Strengthening, postural endurance, return to driving.",
          "**Weeks 8–12:** Full return to demanding activities for most patients. Persistent symptoms get a more layered plan.",
        ],
      },
      {
        kind: "h2",
        text: "Whiplash and concussion often overlap",
      },
      {
        kind: "p",
        text: "The same forces that strain the neck can also produce a concussion — and the symptom lists overlap heavily: headache, dizziness, fog, fatigue, and trouble concentrating. It's common for a concussion to be missed in the first week because everything gets attributed to the neck. If you notice brain-fog, light or noise sensitivity, or dizziness that doesn't track with neck movement, mention it at your assessment; treatment differs when a [concussion](/conditions/concussion) is part of the picture. Our article on [what to expect after a concussion](/resources/what-to-expect-after-a-concussion) covers the recovery side.",
      },
      {
        kind: "h2",
        text: "What helps",
      },
      {
        kind: "p",
        text: "Early structured care, staying gently active, sleep, addressing concurrent symptoms (headache, vestibular, jaw), and consistent rehab attendance.",
      },
      {
        kind: "h2",
        text: "What slows recovery",
      },
      {
        kind: "p",
        text: "Avoiding movement out of fear, prolonged collar use, expecting a single treatment to fix the issue, and ignoring concurrent symptoms (e.g., concussion).",
      },
      {
        kind: "h2",
        text: "Insurance and paperwork",
      },
      {
        kind: "p",
        text: "Alberta's Diagnostic and Treatment Protocols (DTPR / Minor Injury Regulation) cover many MVA-related injuries. AIM bills most major auto insurers directly. See [MVA Rehab](/services/mva-rehabilitation).",
      },
    ],
  },
  {
    slug: "when-to-see-a-physio-for-back-pain",
    title: "When to See a Physiotherapist for Back Pain",
    description: "Most back pain settles with a few days of normal activity. Here's when an early physiotherapy assessment changes the trajectory — and why rest usually isn't the answer.",
    category: "Physiotherapy",
    tags: [
      "back pain",
      "physiotherapy",
      "self-care",
      "sciatica",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-06",
    lastUpdated: "2026-07-23",
    readingMinutes: 6,
    relatedConditions: [
      "back-pain",
      "sciatica",
    ],
    relatedServices: [
      "physiotherapy",
      "chiropractic-care",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "If your back pain is severe, isn't improving after about a week, is interfering with sleep or work, or comes with leg symptoms — book a physiotherapy assessment. Earlier, structured care typically shortens recovery.",
      },
      {
        kind: "h2",
        text: "What \"normal\" looks like in the first week",
      },
      {
        kind: "p",
        text: "Most acute back pain episodes start improving within a few days of normal, gentle activity. Walking helps. Some stiffness is expected. Pain that's worse in the morning and eases with movement is common.",
      },
      {
        kind: "h2",
        text: "Should you rest or keep moving?",
      },
      {
        kind: "p",
        text: "Keep moving. Decades of evidence point the same way: staying gently active leads to faster recovery than bed rest, and more than a day or two in bed tends to make things worse, not better. Short walks, position changes, and trimming (not stopping) aggravating activities are the pattern to aim for. We've unpacked the full evidence — and the exceptions — in [Is bed rest bad for back pain?](/resources/is-bed-rest-bad-for-back-pain)",
      },
      {
        kind: "h2",
        text: "Five signs to book sooner",
      },
      {
        kind: "ol",
        items: [
          "Pain isn't trending down after 5–7 days.",
          "Leg pain, numbness, or weakness alongside back pain.",
          "Sleep is disrupted multiple nights in a row.",
          "You're missing work, training, or activities you care about.",
          "The episode is the second or third in a year — patterns matter.",
        ],
      },
      {
        kind: "h2",
        text: "When back pain travels down the leg",
      },
      {
        kind: "p",
        text: "Pain that runs from the back or buttock down the leg — sometimes with numbness or tingling — often means a lumbar nerve is irritated. This pattern ([sciatica](/conditions/sciatica)) usually still settles with structured rehab, but it changes what an assessment looks for and how a plan is built. Our article [Sciatica: what it actually is and how it's treated](/resources/sciatica-what-it-is-and-how-its-treated) covers what's behind the leg pain and what helps in the first six weeks.",
      },
      {
        kind: "h2",
        text: "Red flags — when to go beyond physio",
      },
      {
        kind: "p",
        text: "New bowel or bladder changes, saddle-area numbness, progressive bilateral leg weakness, unexplained weight loss, fever, or a history of cancer with new back pain — see your physician or an emergency department promptly. These are uncommon but warrant urgent assessment.",
      },
      {
        kind: "h2",
        text: "What an assessment actually does",
      },
      {
        kind: "p",
        text: "A physiotherapist will take a careful history, observe how you move, test relevant joints and nerves, and give you a working hypothesis. From there, you'll get a plan — usually a mix of hands-on care, exercise, and education tailored to your situation. We're not interested in keeping you coming forever; the goal is to give you tools and a clear trajectory.",
      },
    ],
  },
  {
    slug: "what-to-expect-after-a-concussion",
    title: "What to Expect After a Concussion",
    description: "Concussion recovery isn't dark-room rest. What current evidence says about activity, return-to-learn and return-to-sport — and what to do when dizziness lingers.",
    category: "Concussion",
    tags: [
      "concussion",
      "return-to-sport",
      "return-to-learn",
      "dizziness",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-06",
    lastUpdated: "2026-07-30",
    readingMinutes: 7,
    relatedConditions: [
      "concussion",
      "vertigo-dizziness",
      "neck-pain",
      "whiplash",
    ],
    relatedServices: [
      "concussion-rehabilitation",
      "vestibular-rehabilitation",
      "mva-rehabilitation",
    ],
    body: [
      {
        kind: "h2",
        text: "The first 24–48 hours",
      },
      {
        kind: "p",
        text: "Brief relative rest helps. Most current guidelines recommend gradual reintroduction of cognitive and physical activity within tolerance, rather than extended dark-room rest.",
      },
      {
        kind: "h2",
        text: "What current care looks like",
      },
      {
        kind: "p",
        text: "Concussion care has shifted toward active rehabilitation: cervical work, vestibular and ocular rehab, sub-symptom-threshold aerobic exercise, and graded return-to-learn / work / sport progressions. Symptoms guide the pace; activity is rarely paused entirely.",
      },
      {
        kind: "h2",
        text: "Symptoms that are common (and treatable)",
      },
      {
        kind: "p",
        text: "Headache, dizziness, fogginess, light/sound sensitivity, sleep disruption, mood changes, and exertion intolerance. Most people improve within a few weeks. When symptoms persist beyond 4 weeks (kids/teens) or 2 weeks (adults), system-specific assessment helps identify the drivers.",
      },
      {
        kind: "h2",
        text: "When dizziness lingers",
      },
      {
        kind: "p",
        text: "Dizziness is one of the most common — and most treatable — persistent symptoms after concussion. It can come from the vestibular (balance) system, the eyes, the neck, or a mix of all three, and each responds to different rehab. That's why 'wait and see' often stalls: the right exercises depend on which system is driving it. We've unpacked the causes and what helps in [Dizziness after a concussion](/resources/post-concussion-dizziness), and our overview of [what vestibular rehabilitation treats](/resources/what-vestibular-rehab-treats) explains the retraining process itself. Assessment through our [vestibular rehabilitation](/services/vestibular-rehabilitation) service can identify the driver directly.",
      },
      {
        kind: "h2",
        text: "Concussion after a car accident",
      },
      {
        kind: "p",
        text: "Concussions from motor vehicle collisions often travel with a neck injury — the same forces that shake the head strain the cervical spine — so [whiplash](/conditions/whiplash) and concussion symptoms frequently overlap: headache, dizziness, fogginess, and neck pain can come from either source. An assessment that checks both changes the treatment plan. If your concussion came from a collision in Alberta, treatment is typically covered under the province's Diagnostic and Treatment Protocols Regulation — our [MVA claim guide](/resources/mva-physio-claim-guide-alberta) walks through how that works, and our [whiplash recovery timeline](/resources/whiplash-recovery-timeline) covers the neck side of recovery.",
      },
      {
        kind: "h2",
        text: "Return-to-learn and return-to-sport",
      },
      {
        kind: "p",
        text: "Graded steps, with monitoring of symptoms at each level. The pace differs per person — and is usually faster than people fear once a structured plan is in place.",
      },
      {
        kind: "h2",
        text: "When to seek further care",
      },
      {
        kind: "p",
        text: "Worsening or severe headache, repeated vomiting, escalating drowsiness, vision changes, or unusual neurological symptoms warrant immediate medical assessment.",
      },
    ],
  },
  {
    slug: "what-vestibular-rehab-treats",
    title: "What Vestibular Rehabilitation Actually Treats",
    description: "Vestibular rehab covers more than vertigo. What it treats, how the assessment narrows down your case, how long it usually takes, and when to book in Edmonton.",
    category: "Vestibular",
    tags: [
      "vestibular",
      "vertigo",
      "dizziness",
      "BPPV",
      "concussion",
      "balance",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-06",
    lastUpdated: "2026-08-13",
    readingMinutes: 8,
    relatedConditions: [
      "vertigo-dizziness",
      "concussion",
    ],
    relatedServices: [
      "vestibular-rehabilitation",
      "concussion-rehabilitation",
      "physiotherapy",
    ],
    body: [
      {
        kind: "h2",
        text: "What it covers",
      },
      {
        kind: "p",
        text: "Vestibular rehabilitation isn't a single technique — it's a category of care for problems with the inner-ear, brain, and visual systems that keep you oriented and balanced. If the room spins, the floor feels unreliable, or busy environments leave you foggy, that's the territory [vestibular rehabilitation](/services/vestibular-rehabilitation) works in.",
      },
      {
        kind: "h2",
        text: "Five common reasons people come in",
      },
      {
        kind: "ol",
        items: [
          "**BPPV** — brief, intense vertigo with position changes. Often resolved in 1–3 visits with repositioning maneuvers. More on this in [BPPV explained](/resources/bppv-explained).",
          "**Vestibular neuritis or labyrinthitis recovery** — after the initial illness, the brain often needs help re-calibrating.",
          "**Persistent dizziness after concussion** — vestibular and ocular systems are commonly affected. See [dizziness after a concussion](/resources/post-concussion-dizziness).",
          "**Motion sensitivity and visual-motion intolerance** — busy environments, scrolling, driving feel overwhelming.",
          "**Falls and balance concerns in older adults** — targeted vestibular and balance training is a well-established part of fall-risk reduction.",
        ],
      },
      {
        kind: "h2",
        text: "Dizziness vs vertigo — do they mean the same thing?",
      },
      {
        kind: "p",
        text: "Not quite, and the distinction matters because it points the assessment in different directions. **Vertigo** is a false sense of movement — you or the room spinning or tilting — and it often points toward the inner ear or its connections to the brain. **Dizziness** is the broader umbrella term: lightheadedness, unsteadiness, a floaty or disconnected feeling, or the sense that you're about to lose your balance. Those can come from the vestibular system, but also from blood pressure changes, the neck, medication effects, migraine, or anxiety-related patterns.",
      },
      {
        kind: "p",
        text: "Describing your symptom precisely — spinning versus swaying versus faint — is one of the most useful things you can bring to an assessment. Our [vertigo and dizziness](/conditions/vertigo-dizziness) page breaks the categories down further.",
      },
      {
        kind: "h2",
        text: "How assessment narrows the case",
      },
      {
        kind: "p",
        text: "The system causing your symptoms changes the plan. Vertigo with specific head positions points to BPPV. Dizziness with eye movement points to oculomotor and vestibular pathways. Neck-driven dizziness behaves differently from inner-ear dizziness. Assessment isolates the driver so the plan targets it — which is why two people with \"dizziness\" can leave with very different programs.",
      },
      {
        kind: "h2",
        text: "What treatment looks like",
      },
      {
        kind: "p",
        text: "Repositioning maneuvers (BPPV), gaze stabilization (VOR) exercises, habituation training for motion sensitivity, balance and gait training, and cervical work where relevant. Some habituation exercises temporarily provoke mild symptoms — that's how the brain learns to tolerate input. A short daily home program usually does more of the work than the in-clinic sessions.",
      },
      {
        kind: "h2",
        text: "How long does vestibular rehab take?",
      },
      {
        kind: "p",
        text: "It depends almost entirely on which driver is at play, so treat these as general patterns rather than promises:",
      },
      {
        kind: "ul",
        items: [
          "**BPPV** typically resolves the most quickly of the group — many cases respond within one to three visits, though recurrence is possible and re-treatment is straightforward.",
          "**Neuritis or labyrinthitis recovery** typically runs a few weeks to a few months of graded compensation training.",
          "**Post-concussion dizziness** and persistent motion sensitivity generally take longer and progress alongside the rest of [concussion rehabilitation](/services/concussion-rehabilitation).",
          "**Balance and fall-risk work** is ongoing by design — the gains hold as long as the training continues.",
        ],
      },
      {
        kind: "h2",
        text: "Common questions about vestibular rehabilitation",
      },
      {
        kind: "ul",
        items: [
          "**Do I need a referral?** No — you can book a vestibular assessment directly in Alberta. Some extended health plans have their own requirements, so it's worth a quick check with your insurer.",
          "**Will the exercises make me dizzy?** Some habituation exercises are meant to provoke mild, short-lived symptoms. Your physiotherapist sets the dose so it settles within a reasonable window rather than wiping out your day.",
          "**Can I drive?** That depends on your symptoms and their triggers. Raise it at your assessment — it's a common and reasonable question, and it shapes how the early program is structured.",
          "**Is this the same as physiotherapy for the neck?** They overlap. Neck-driven (cervicogenic) dizziness is assessed and treated differently from inner-ear dizziness, and some people have both.",
          "**What should I bring?** A list of your medications, any imaging or medical notes, and — most useful of all — a short description of when symptoms happen and how long they last.",
        ],
      },
      {
        kind: "hr",
      },
      {
        kind: "h2",
        text: "Booking an assessment in Edmonton",
      },
      {
        kind: "p",
        text: "Dizziness is common, but living with it indefinitely isn't the only option — most causes have a recognized pathway, and the first step is identifying which one you're dealing with. AIM provides vestibular assessment and rehabilitation across our Edmonton and St. Paul clinics. [Find a location](/locations) or book an assessment to get started.",
      },
    ],
  },
  {
    slug: "shoulder-pain-causes",
    title: "Shoulder Pain: The Most Common Causes (and What to Do)",
    description: "The most common shoulder pain causes we see in Edmonton — rotator cuff, subacromial pain, frozen shoulder and more — how each is typically treated, how long they take, and when to get assessed.",
    category: "Physiotherapy",
    tags: [
      "shoulder pain",
      "rotator cuff",
      "frozen shoulder",
      "shoulder injury",
      "physiotherapy",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-06",
    lastUpdated: "2026-08-27",
    readingMinutes: 8,
    relatedConditions: [
      "shoulder-pain",
      "post-surgical-recovery",
      "sports-injuries",
    ],
    relatedServices: [
      "physiotherapy",
      "sports-injury-rehabilitation",
      "post-surgical-rehabilitation",
      "massage-therapy",
    ],
    body: [
      {
        kind: "h2",
        text: "The usual suspects",
      },
      {
        kind: "ul",
        items: [
          "**Rotator cuff tendinopathy** — gradual onset, painful arc with reaching, weakness with elevation. Loading-based rehab is the foundation.",
          "**Subacromial pain** — pain with overhead and across-body motions. Often responds to scapular and shoulder-girdle strengthening.",
          "**Frozen shoulder (adhesive capsulitis)** — significant stiffness with pain, often without a clear injury. Phases over 12–24 months; treatment shortens phases.",
          "**Rotator cuff tears** — partial or full thickness. Many do well with rehab; surgical decision-making depends on tear size, function, age, and goals.",
          "**AC joint sprains** — direct trauma, point tenderness over the joint. Most resolve with structured rehab.",
          "**Instability and labral issues** — often in younger, active populations. Strength and motor-control programs are central.",
        ],
      },
      {
        kind: "h2",
        text: "Stiff or weak? The most useful first distinction",
      },
      {
        kind: "p",
        text: "Two broad patterns account for a large share of the shoulders we assess, and they point in different directions.",
      },
      {
        kind: "p",
        text: "**Predominantly stiff.** Range of motion is limited in most directions — including when someone else moves the arm for you — and rotating the arm outward is often especially restricted. That pattern raises the possibility of [frozen shoulder](/resources/frozen-shoulder-treatment), which behaves quite differently from a cuff problem and is managed differently.",
      },
      {
        kind: "p",
        text: "**Predominantly weak or painful through a range.** Motion is largely available but reaching, lifting or overhead work provokes pain, sometimes through a specific arc. That pattern points more toward rotator cuff or subacromial involvement, where progressive loading tends to be the mainstay.",
      },
      {
        kind: "p",
        text: "These patterns overlap and neither is a self-diagnosis — but noticing which one describes your shoulder makes the first appointment more productive.",
      },
      {
        kind: "h2",
        text: "How long does shoulder pain take to settle?",
      },
      {
        kind: "p",
        text: "Shoulders are generally slower than most people expect, and the honest answer depends on which problem you have. Typical ranges, not promises:",
      },
      {
        kind: "ul",
        items: [
          "**Rotator cuff and subacromial pain** — meaningful improvement over roughly 6–12 weeks of consistent loading is common, with continued gains beyond that.",
          "**AC joint sprains** — milder ones often settle in weeks; more significant injuries take longer and may need a graded return to contact sport or overhead work.",
          "**Frozen shoulder** — the natural course is measured in many months and often spans 12–24 months across its phases. Rehab focuses on managing pain and preserving motion through it.",
          "**After shoulder surgery** — timelines follow surgeon protocol and are usually staged over several months. See [post-surgical rehabilitation](/services/post-surgical-rehabilitation).",
        ],
      },
      {
        kind: "p",
        text: "Progress also rarely runs in a straight line. Flare-ups during a rehab program are common and don't necessarily mean the plan is wrong — but they are worth reporting so loading can be adjusted.",
      },
      {
        kind: "h2",
        text: "What rehab typically includes",
      },
      {
        kind: "p",
        text: "Range-of-motion work, manual therapy, modalities for early symptom relief, progressive strengthening (the cornerstone of shoulder rehab), and education on dose and posture. Surgical cases follow protocol-aligned plans.",
      },
      {
        kind: "p",
        text: "The strengthening piece deserves emphasis. Shoulder rehab that stops at stretching and gentle band work often stalls, because the shoulder needs to be loaded progressively to tolerate the reaching, lifting and overhead demands that provoked it in the first place. Part of a clinician's job is setting that dose high enough to drive change without flaring you up.",
      },
      {
        kind: "h2",
        text: "When to seek care",
      },
      {
        kind: "p",
        text: "Persistent pain past 2–3 weeks, weakness, sleep disruption from shoulder pain, or recent trauma with significant bruising or deformity.",
      },
      {
        kind: "p",
        text: "Seek prompt medical assessment rather than booking rehab first if you can't lift the arm at all after an injury, if the shoulder looks visibly out of place, or if there's numbness or pins and needles down the arm.",
      },
      {
        kind: "h2",
        text: "Common questions",
      },
      {
        kind: "h3",
        text: "Do I need an MRI for shoulder pain?",
      },
      {
        kind: "p",
        text: "Usually not as a first step. Imaging findings such as age-related cuff changes are common in people with no pain at all, so scans are most useful when the result would change the plan — for example when surgery is being considered. A clinical assessment comes first.",
      },
      {
        kind: "h3",
        text: "Should I rest my shoulder or keep using it?",
      },
      {
        kind: "p",
        text: "Complete rest tends to be counterproductive for most non-traumatic shoulder pain. Modifying the aggravating activity while continuing to move and load the shoulder within tolerance is generally the better approach.",
      },
      {
        kind: "h3",
        text: "Can massage therapy help shoulder pain?",
      },
      {
        kind: "p",
        text: "It can help with symptom relief and tolerance alongside a rehab program, though it isn't a substitute for progressive strengthening. See [massage therapy](/services/massage-therapy) and [Massage Therapy as Part of Recovery](/resources/massage-for-recovery).",
      },
      {
        kind: "h3",
        text: "Do I need a referral in Alberta?",
      },
      {
        kind: "p",
        text: "No referral is required to book physiotherapy in Alberta, although some insurance plans request one for reimbursement. See [Do You Need a Referral for Physiotherapy in Alberta?](/resources/referrals-in-alberta).",
      },
      {
        kind: "hr",
      },
      {
        kind: "p",
        text: "If your shoulder has been sore for more than a few weeks, is waking you at night, or is limiting work or sport, an assessment can identify which pattern you're dealing with and what to load. Read more about [shoulder pain](/conditions/shoulder-pain) and [physiotherapy](/services/physiotherapy) at AIM, or book at one of [our Edmonton and area locations](/locations). This article is educational and isn't a substitute for an individual assessment.",
      },
    ],
  },
  {
    slug: "wcb-physio",
    title: "Physiotherapy and WCB-Alberta: How It Works",
    description: "Reporting an injury, getting your claim approved, and what to expect from physiotherapy under a WCB-Alberta claim — including direct billing and return-to-work planning.",
    category: "WCB",
    tags: [
      "WCB",
      "workplace injury",
      "alberta",
      "return to work",
      "direct billing",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-06",
    lastUpdated: "2026-08-06",
    readingMinutes: 6,
    relatedConditions: [],
    relatedServices: [
      "wcb-rehabilitation",
      "physiotherapy",
    ],
    body: [
      {
        kind: "h2",
        text: "The basic flow",
      },
      {
        kind: "ol",
        items: [
          "**Report the injury** to your employer and WCB-Alberta.",
          "**Seek medical attention** as needed; your physician or first-care provider files a report.",
          "**Receive a claim number** from WCB.",
          "**Book a physiotherapy assessment** — bring your claim number.",
          "**Begin treatment** under WCB's approval, with progress reporting and modified-work suggestions as appropriate.",
        ],
      },
      {
        kind: "h2",
        text: "How do you report a workplace injury?",
      },
      {
        kind: "p",
        text: "Reporting is the step that starts everything else — treatment funding, wage replacement, and return-to-work support all hang off an accepted claim. Tell your employer as soon as possible after the injury, and report to WCB-Alberta as well; workers and employers each have their own reporting obligations and timelines, and reporting promptly protects your claim. If you're unsure what counts as reportable or what happens after you file, we've broken the whole process down step by step in [How to report a workplace injury in Alberta](/resources/how-to-report-workplace-injury-alberta). You don't need to wait for a claim decision to be assessed — early assessment often strengthens the medical documentation your claim relies on.",
      },
      {
        kind: "h2",
        text: "What's covered",
      },
      {
        kind: "p",
        text: "For accepted claims, WCB-Alberta covers approved physiotherapy and rehabilitation services. AIM bills WCB directly — you don't pay out of pocket for approved treatment. See our [WCB & workplace injury rehabilitation](/services/wcb-rehabilitation) service page for what a WCB program at AIM includes.",
      },
      {
        kind: "h2",
        text: "Communication with your employer",
      },
      {
        kind: "p",
        text: "With your consent, we share progress reports and modified-work recommendations so your return-to-work is realistic and supported. Modified duties are part of most plans.",
      },
      {
        kind: "h2",
        text: "Common questions about WCB physiotherapy",
      },
      {
        kind: "ul",
        items: [
          "**Do I need a doctor's referral to start physio?** No — you can book a physiotherapy assessment directly in Alberta. A physician or first-care report is part of the claim itself, but it doesn't gate your physio booking.",
          "**Can I choose my own clinic?** In most cases, yes — workers can generally choose their treatment provider. AIM is an approved WCB-Alberta provider across our Edmonton and St. Paul locations.",
          "**What if my claim hasn't been approved yet?** You can still be assessed. If the claim is later accepted, approved treatment is covered by WCB; our team can help you understand the options in the meantime.",
          "**What does treatment focus on?** Function first: the specific lifting, standing, gripping, or driving demands of your job — not just pain scores. That's what return-to-work decisions are based on.",
        ],
      },
      {
        kind: "h2",
        text: "What success looks like",
      },
      {
        kind: "p",
        text: "Return to your role (or modified role) with capacity, confidence, and durability. We track functional milestones, not just pain levels.",
      },
    ],
  },
  {
    slug: "physio-after-surgery",
    title: "Physiotherapy After Surgery: Getting the Most From Recovery",
    description: "Why post-surgical rehab matters, how to time it, how long recovery tends to take, and how to work with your surgeon's plan.",
    category: "Post-Surgical",
    tags: [
      "post-surgical",
      "rehab",
      "recovery",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-06",
    lastUpdated: "2026-07-02",
    readingMinutes: 6,
    relatedConditions: [
      "post-surgical-recovery",
      "knee-pain",
      "shoulder-pain",
      "hip-pain",
    ],
    relatedServices: [
      "post-surgical-rehabilitation",
      "physiotherapy",
    ],
    body: [
      {
        kind: "h2",
        text: "Why timing matters",
      },
      {
        kind: "p",
        text: "Surgery creates a window where tissue is healing and movement patterns reset. Early, well-staged rehab helps you protect the repair, prevent stiffness, and rebuild capacity efficiently.",
      },
      {
        kind: "h2",
        text: "Working with your surgeon's protocol",
      },
      {
        kind: "p",
        text: "If your surgeon has provided a protocol, your physiotherapist should follow it carefully — and adapt to how your tissue is actually responding. Where there's no protocol, evidence-based timelines guide the plan.",
      },
      {
        kind: "h2",
        text: "Phases of recovery",
      },
      {
        kind: "ol",
        items: [
          "**Protect** — manage swelling, pain, and movement within safe ranges.",
          "**Restore** — regain range of motion and basic strength.",
          "**Build** — progressive strengthening and motor control.",
          "**Return** — sport- or task-specific demands, return-to-work or return-to-sport criteria.",
        ],
      },
      {
        kind: "h2",
        text: "How long does post-surgical rehab take?",
      },
      {
        kind: "p",
        text: "There's no single answer — recovery length depends on the procedure, the tissue involved, your starting point, and how consistently the rehab is done. As a rough guide, a soft-tissue or minor arthroscopic procedure might settle over several weeks to a few months, while major reconstructions or joint replacements are usually a matter of many months. A common example is ACL reconstruction, where a return to pivoting sport often falls somewhere in the range of nine to twelve months; our [ACL reconstruction recovery timeline](/resources/acl-recovery-timeline) breaks that down phase by phase. Whatever the surgery, progress is best judged by meeting strength and control milestones rather than by the calendar alone.",
      },
      {
        kind: "h2",
        text: "Common procedures we rehab",
      },
      {
        kind: "p",
        text: "Knee (ACL, meniscus, total knee replacement), hip (total hip replacement, labral repair), shoulder (rotator cuff repair, labral repair, total shoulder), ankle stabilization, spinal procedures, abdominal and pelvic surgeries.",
      },
      {
        kind: "h2",
        text: "Setbacks happen",
      },
      {
        kind: "p",
        text: "A flare or setback isn't a sign you've failed — it's a sign to adjust the plan. We expect some bumps in any recovery.",
      },
      {
        kind: "h2",
        text: "Getting post-surgical rehab in Edmonton",
      },
      {
        kind: "p",
        text: "AIM provides [post-surgical rehabilitation](/services/post-surgical-rehabilitation) and general [physiotherapy](/services/physiotherapy) across our Edmonton-area clinics. Book an assessment to build a staged plan around your procedure and your surgeon's protocol.",
      },
      {
        kind: "hr",
      },
      {
        kind: "p",
        text: "*This article is educational and not a substitute for an individual assessment or your surgeon's instructions. Recovery timelines vary by person and by procedure. Book an assessment with the AIM Clinical Team to get started.*",
      },
    ],
  },
  {
    slug: "massage-for-recovery",
    title: "Massage Therapy as Part of Recovery (Not Instead of It)",
    description:
      "How massage therapy fits into injury recovery alongside physiotherapy and chiropractic care, what integrated care looks like, and how massage coverage works for Alberta patients.",
    category: "Massage",
    tags: [
      "massage therapy for recovery",
      "massage",
      "RMT",
      "recovery",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-06",
    lastUpdated: "2026-11-12",
    readingMinutes: 6,
    relatedConditions: ["back-pain", "neck-pain", "sports-injuries"],
    relatedServices: [
      "massage-therapy",
      "physiotherapy",
      "chiropractic-care",
      "direct-billing",
    ],
    body: [
      {
        kind: "p",
        text: "**Massage therapy for recovery** works best as one part of a plan, not as the whole plan. At AIM, we use massage strategically alongside physiotherapy and chiropractic care for patients in Edmonton and across Alberta — here's where it fits, what good integrated care looks like, and how to get the most out of your visits.",
      },
      { kind: "h2", text: "Where massage fits" },
      {
        kind: "p",
        text: "Massage therapy is a useful tool for soft-tissue recovery, pain management, headache relief, and stress reduction. It's most effective when integrated with active rehab — not used as a stand-alone fix for problems that require loading and movement.",
      },
      {
        kind: "p",
        text: "A helpful way to think about it: massage can make it **easier to move** — by easing tension, reducing pain for a while, and helping you relax — and active rehab uses that window to build strength, mobility and confidence so the improvement lasts.",
      },
      { kind: "h2", text: "What makes integration work" },
      {
        kind: "ul",
        items: [
          "Therapists communicate (RMT, physio, chiro) and align on the goal.",
          "Treatment frequency is set by the goal, not by habit.",
          "Self-care strategies (mobility, breathing, sleep) come along with hands-on care.",
          "Progress is reviewed — if massage isn't moving you toward your goal, the plan changes.",
        ],
      },
      { kind: "h2", text: "Common reasons to add massage" },
      {
        kind: "p",
        text: "Active rehab plans, recovery from injury or surgery, athletes managing training load, office workers with neck and shoulder strain, tension headache management, and pregnancy.",
      },
      { kind: "h2", text: "What a massage visit looks like" },
      {
        kind: "ul",
        items: [
          "**A short intake:** your health history, what's bothering you, and what you want from the session.",
          "**A plan for the session:** which areas will be treated and what techniques will be used.",
          "**Ongoing consent and check-ins:** you can ask for changes in pressure or technique, or stop, at any time.",
          "**Take-home suggestions:** simple stretches, mobility or self-care ideas that support the work.",
        ],
      },
      {
        kind: "p",
        text: "If you're also seeing a physiotherapist, bring along any exercises or notes from your physio so your massage therapist can work toward the same goal. Our [first appointment checklist](/resources/first-appointment-checklist) has a few tips that apply to massage visits too.",
      },
      { kind: "h2", text: "What about \"deep tissue\"?" },
      {
        kind: "p",
        text: "Pressure should be productive, not punishing. Tell your RMT what works — depth and technique should be tuned to your tissue and goals. Feeling some tenderness for a day or so afterward can be normal; sharp pain, bruising or symptoms that get worse are not, and are worth mentioning.",
      },
      { kind: "h2", text: "Massage coverage in Alberta" },
      {
        kind: "p",
        text: "Massage therapy isn't covered by Alberta Health Care Insurance (AHCIP), but many extended health benefit plans include it, usually with an annual maximum and sometimes a per-visit limit. Some plans require a doctor's note to reimburse massage, so it's worth checking your plan before you book. Where possible, AIM can [bill your insurer directly](/services/direct-billing). If your injury is from a motor vehicle collision or a workplace incident, massage may be considered as part of that claim's treatment plan — ask our team how it applies to your situation.",
      },
      { kind: "h2", text: "Quick FAQ" },
      { kind: "h3", text: "Should I get massage or physiotherapy?" },
      {
        kind: "p",
        text: "It depends on the goal. If you have an injury or a problem that needs assessment, start with [physiotherapy](/services/physiotherapy); massage can be added to support recovery. For general tension and stress, massage on its own may be all you need.",
      },
      { kind: "h3", text: "How often should I get a massage during recovery?" },
      {
        kind: "p",
        text: "There's no single right answer. Frequency should be set by your goal and reviewed as you improve — often more frequent early on, then tapering as active rehab takes over.",
      },
      { kind: "hr" },
      {
        kind: "p",
        text: "Want to add massage to your recovery plan? Learn more about [massage therapy](/services/massage-therapy) and [chiropractic care](/services/chiropractic-care) at AIM, [book an appointment](/book), or [find a location](/locations).",
      },
    ],
  },
  {
    slug: "referrals-in-alberta",
    title: "Do You Need a Referral for Physiotherapy in Alberta?",
    description:
      "Do you need a referral for physiotherapy in Alberta? Usually no — but some insurers, WCB-Alberta and motor vehicle accident claims have their own steps. How to check before your visit.",
    category: "Patient Information",
    tags: ["referral", "insurance", "alberta", "direct billing", "physiotherapy", "edmonton"],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-06",
    lastUpdated: "2026-10-08",
    readingMinutes: 6,
    relatedConditions: [],
    relatedServices: ["physiotherapy", "direct-billing", "wcb-rehabilitation", "mva-rehabilitation"],
    body: [
      { kind: "h2", text: "The short answer" },
      {
        kind: "p",
        text: "Physiotherapy, massage therapy, and chiropractic are primary care services in Alberta. You can typically book without a doctor's referral. A few extended health plans request a referral for reimbursement — that's an insurer requirement, not a clinical one.",
      },
      { kind: "h2", text: "How to check your plan" },
      {
        kind: "ol",
        items: [
          "Call your insurer or check your member portal.",
          "Ask about coverage limits (per-visit max, annual cap).",
          "Ask whether a physician referral is required for reimbursement.",
          "Confirm whether direct billing is supported.",
        ],
      },
      { kind: "h2", text: "What an insurer may still ask for" },
      {
        kind: "p",
        text: "Even when no referral is needed, plans differ on paperwork. Some ask for the provider's registration details on the receipt, a stated diagnosis or treatment reason, or pre-approval above a certain number of visits. Your clinic can supply receipts in the format your plan needs — ask at booking. For a walk-through of how billing works, see [Direct Billing for Physiotherapy in Alberta](/resources/direct-billing-physiotherapy-alberta) and [How Much Does Physiotherapy Cost in Alberta?](/resources/physiotherapy-cost-alberta-insurance).",
      },
      { kind: "h2", text: "When a referral does help" },
      {
        kind: "p",
        text: "WCB-Alberta and motor vehicle accident claims have their own intake processes — your assessor or referring physician usually starts these. AIM can help you navigate paperwork. See [WCB rehabilitation](/services/wcb-rehabilitation), [MVA rehabilitation](/services/mva-rehabilitation), and the guides on [reporting a workplace injury in Alberta](/resources/how-to-report-workplace-injury-alberta) and [what to do after a car accident in Alberta](/resources/what-to-do-after-a-car-accident-alberta).",
      },
      { kind: "h2", text: "When it's worth seeing a physician first" },
      {
        kind: "p",
        text: "Direct access doesn't mean every problem belongs in a physio clinic first. If you have severe pain after a fall or accident, new weakness or numbness, loss of bladder or bowel control, unexplained fever with pain, or chest pain, seek medical care promptly. Otherwise, a physiotherapist can assess you and refer you onward if something needs a physician's attention.",
      },
      { kind: "h2", text: "What to bring to your first visit" },
      {
        kind: "p",
        text: "Your insurance card or member ID, plan and group number, date of birth, and any relevant imaging or medical reports. Our [first appointment checklist](/resources/first-appointment-checklist) covers the rest.",
      },
      { kind: "h2", text: "Common questions" },
      { kind: "h3", text: "Do I need a referral to see a physiotherapist in Edmonton?" },
      {
        kind: "p",
        text: "Generally no. You can book directly. Check with your insurer only if you plan to claim and want to confirm whether they require a referral.",
      },
      { kind: "h3", text: "Will my plan cover physiotherapy without a referral?" },
      {
        kind: "p",
        text: "Many plans do, subject to their annual and per-visit limits. Coverage varies by plan, so confirm your own before booking.",
      },
      { kind: "h3", text: "Can the clinic bill my insurer directly?" },
      {
        kind: "p",
        text: "Often yes, depending on your insurer. Ask when booking and we can confirm what is supported. See [direct billing at AIM](/services/direct-billing).",
      },
      {
        kind: "p",
        text: "Ready to book? [Find an AIM location](/locations) or learn more about [physiotherapy at AIM](/services/physiotherapy). This article is general information, not insurance or medical advice.",
      },
    ],
  },
  {
    slug: "what-to-do-after-a-car-accident-alberta",
    title: "What to Do After a Car Accident in Alberta: Injury and Physio Claim Steps",
    description: "A clear, step-by-step guide to what to do after a car accident in Alberta — documenting injuries, starting physiotherapy, and how MVA injury coverage works.",
    category: "Insurance & Claims",
    tags: [
      "car accident",
      "MVA",
      "alberta",
      "whiplash",
      "physiotherapy",
      "DTPR",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-25",
    lastUpdated: "2026-05-25",
    readingMinutes: 7,
    relatedConditions: [
      "whiplash",
      "neck-pain",
      "back-pain",
      "concussion",
    ],
    relatedServices: [
      "mva-rehabilitation",
      "physiotherapy",
      "concussion-rehabilitation",
    ],
    body: [
      {
        kind: "h2",
        text: "The short version",
      },
      {
        kind: "p",
        text: "After a car accident in Alberta, the priorities are simple: stay safe, get any injuries documented in the medical record early, report the collision to your auto insurer, and start physiotherapy sooner rather than later. Most accident-related soft tissue injuries are covered directly by the auto insurer under Alberta's Diagnostic and Treatment Protocols — usually at no out-of-pocket cost to you. Early, structured care tends to shorten recovery. *This is general information, not legal or insurance advice — your individual claim is governed by the regulation, your insurer, and your treating clinician.*",
      },
      {
        kind: "h2",
        text: "At the scene",
      },
      {
        kind: "ol",
        items: [
          "Check for injuries and move to safety if the vehicles are blocking traffic and it is safe to do so.",
          "Call 911 if anyone is hurt, or if damage looks significant.",
          "Exchange names, license, insurance, and plate details with the other driver.",
          "Photograph the vehicles, the scene, and any visible injuries.",
          "Get the names and contact info of any witnesses.",
        ],
      },
      {
        kind: "p",
        text: "Even a low-speed collision can cause whiplash and soft tissue injury — symptoms often do not show up until hours or days later, so don't assume you're fine just because you feel okay at the scene.",
      },
      {
        kind: "h2",
        text: "In the first 48 hours",
      },
      {
        kind: "ul",
        items: [
          "**See a medical provider** — your family doctor, urgent care, or an emergency department if warranted — so any injuries are documented in your medical record.",
          "**Report the accident to your auto insurer** and get a claim number.",
          "**Note your symptoms** as they appear — neck stiffness, headache, dizziness, back pain, reduced movement.",
          "**Book a physiotherapy assessment.** Most clinics, including AIM, can begin treatment with just your claim number, your adjuster's name, and the date of the accident.",
        ],
      },
      {
        kind: "h2",
        text: "Why starting physiotherapy early matters",
      },
      {
        kind: "p",
        text: "Alberta's Diagnostic and Treatment Protocols Regulation (DTPR) provides an initial period of insurer-funded rehabilitation for common accident injuries — typically with no out-of-pocket cost. You don't need to figure out which injury category you fit; your physiotherapist assesses and documents that. Beginning gentle, guided movement early generally leads to better outcomes than waiting and resting. AIM direct-bills most major auto insurers, so you can focus on recovery rather than paperwork. See our [MVA Rehabilitation](/services/mva-rehabilitation) service for how this works.",
      },
      {
        kind: "h2",
        text: "Common injuries after a collision",
      },
      {
        kind: "ul",
        items: [
          "**Whiplash** — neck pain and stiffness from rapid back-and-forth motion. See [whiplash](/conditions/whiplash).",
          "**Neck and back strains** — soft tissue injuries that respond well to graded movement and manual therapy.",
          "**Concussion** — headaches, fogginess, dizziness, or light sensitivity warrant [concussion rehabilitation](/services/concussion-rehabilitation).",
          "**Dizziness and balance issues** — accident-related vestibular symptoms often improve with targeted rehab.",
        ],
      },
      {
        kind: "h2",
        text: "What AIM handles for you",
      },
      {
        kind: "ul",
        items: [
          "Direct billing to the auto insurer wherever permitted",
          "DTPR documentation and injury-category assessment",
          "Coordination with your family physician and any other health professionals",
          "Progress updates to your adjuster",
          "Referral within AIM to massage, chiropractic, vestibular, or concussion rehab where indicated",
        ],
      },
      {
        kind: "h2",
        text: "When to seek urgent care",
      },
      {
        kind: "ul",
        items: [
          "Severe or worsening headache, repeated vomiting, or increasing drowsiness",
          "Numbness, weakness, or pins-and-needles in the arms or legs",
          "Loss of consciousness at any point, even briefly",
          "Severe neck pain with fever, or trouble controlling bladder or bowel",
        ],
      },
      {
        kind: "p",
        text: "These are uncommon but warrant immediate medical assessment rather than waiting for a physiotherapy visit.",
      },
      {
        kind: "hr",
      },
      {
        kind: "p",
        text: "*This article is general information about recovering from a motor vehicle accident in Alberta. It is not legal or insurance advice. Coverage, timeframes, and approvals are governed by the DTPR, your insurer, and your treating clinician's documentation.*",
      },
    ],
  },
  {
    slug: "direct-billing-physiotherapy-alberta",
    title: "Direct Billing for Physiotherapy in Alberta: How It Works",
    description: "How direct billing for physiotherapy works in Alberta — which insurers can be billed directly, what you need at your first visit, and what to do when direct billing isn't available.",
    category: "Insurance & Claims",
    tags: [
      "direct billing",
      "physiotherapy",
      "alberta",
      "insurance",
      "extended health benefits",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-28",
    lastUpdated: "2026-05-28",
    readingMinutes: 6,
    relatedConditions: [],
    relatedServices: [
      "direct-billing",
      "physiotherapy",
      "mva-rehabilitation",
      "wcb-rehabilitation",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "**Direct billing for physiotherapy in Alberta** means your clinic submits the claim straight to your insurer and only collects from you what isn't covered — instead of you paying the full visit and waiting weeks for reimbursement. Most major Alberta extended health plans, plus auto insurers (for motor vehicle accident claims) and WCB-Alberta (for approved workplace injuries), can be billed this way. At AIM, direct billing is offered wherever the insurer permits it. See [Direct Billing](/services/direct-billing) for the current list of plans supported at your clinic.",
      },
      {
        kind: "h2",
        text: "How direct billing actually works",
      },
      {
        kind: "p",
        text: "When you book a physiotherapy visit, the clinic gathers your policy details up front. After the visit, the clinic submits the claim electronically to your insurer using the provider's portal (TELUS eClaims, Provider Connect, or the insurer's direct system). The insurer responds, often in real time, with how much is covered for that visit. You pay only the remainder — the deductible, co-payment, or anything beyond your annual maximum.",
      },
      {
        kind: "p",
        text: "Three things are happening behind the scenes: eligibility verification (are you covered today), benefit checking (how much per visit and per year), and adjudication (the insurer's decision on this claim). Most happen within seconds. If the insurer's system is down, the clinic may need to submit the claim manually and follow up — you would not be charged the full amount in that case if the plan is normally direct-billable.",
      },
      {
        kind: "h2",
        text: "Which insurers can be direct-billed in Alberta",
      },
      {
        kind: "p",
        text: "Most major Canadian extended health insurers support direct billing for physiotherapy. Common ones in Alberta include Alberta Blue Cross, Canada Life (formerly Great-West Life), Sun Life, Manulife, Desjardins, Green Shield, Industrial Alliance, Equitable Life, SSQ, ClaimSecure, Beneva, and Johnston Group. Coverage and direct-billing eligibility vary by employer plan even within the same insurer, so the clinic confirms your specific plan when you book.",
      },
      {
        kind: "p",
        text: "Two important Alberta-specific pathways:",
      },
      {
        kind: "ul",
        items: [
          "**Motor vehicle accident (MVA) claims** — Alberta's Diagnostic and Treatment Protocols Regulation (DTPR) provides insurer-funded physiotherapy for common accident injuries. AIM direct-bills the auto insurer; see [MVA Rehabilitation](/services/mva-rehabilitation) and [What to Do After a Car Accident in Alberta](/resources/what-to-do-after-a-car-accident-alberta).",
          "**WCB-Alberta workplace injuries** — if your claim is accepted, AIM bills WCB directly with no out-of-pocket cost to you. See [WCB Workplace Injury Rehabilitation](/services/wcb-rehabilitation).",
        ],
      },
      {
        kind: "h2",
        text: "What you need at your first visit",
      },
      {
        kind: "ol",
        items: [
          "Your **insurer name** and **policy/group number** (on your benefits card or in your insurer's app)",
          "Your **certificate or member ID**",
          "**Date of birth** of the policyholder (often your spouse if you're a dependent on their plan)",
          "For MVA: your **claim number**, **adjuster's name**, and **date of accident**",
          "For WCB: your **WCB claim number** and the **employer's name** if known",
          "A backup **credit or debit card** in case the system is offline or your plan turns out to require pay-and-claim",
        ],
      },
      {
        kind: "h3",
        text: "If you're covered by two plans (coordination of benefits)",
      },
      {
        kind: "p",
        text: "Many clinics in Alberta can direct-bill a primary plan in real time, then submit the remainder to a secondary plan — but some secondary insurers still require you to submit a receipt. The clinic will tell you what's possible for your specific plan combination. Either way, you only pay the final unpaid balance.",
      },
      {
        kind: "h2",
        text: "When direct billing isn't available",
      },
      {
        kind: "p",
        text: "A few situations where you may need to pay at the visit and submit the claim yourself:",
      },
      {
        kind: "ul",
        items: [
          "Your insurer doesn't participate in direct billing, or your specific employer plan opts out",
          "You've reached your annual physiotherapy maximum (the insurer would decline the claim)",
          "The insurer's portal is temporarily down at the time of the visit",
          "Your plan requires a doctor's referral the clinic hasn't received yet",
        ],
      },
      {
        kind: "p",
        text: "In those cases the clinic provides an itemized receipt with everything your insurer needs (provider name, registration number, date of service, fee code, amount paid). Submission through your insurer's app or web portal usually takes a few minutes and reimbursement arrives by direct deposit within a week or two.",
      },
      {
        kind: "h2",
        text: "Common questions",
      },
      {
        kind: "h3",
        text: "Does direct billing cost more?",
      },
      {
        kind: "p",
        text: "No. The visit fee is the same whether you direct-bill, pay-and-claim, or pay out of pocket. Direct billing is a convenience the clinic provides at no charge.",
      },
      {
        kind: "h3",
        text: "What if my plan only covers part of the visit?",
      },
      {
        kind: "p",
        text: "Many extended health plans cover a percentage (often 80–100%) of the physiotherapy fee, up to an annual maximum. The clinic collects only the unpaid portion from you. Once your annual maximum is reached, subsequent visits become out-of-pocket until your plan renews.",
      },
      {
        kind: "h3",
        text: "Do I need a doctor's referral?",
      },
      {
        kind: "p",
        text: "Physiotherapists in Alberta are primary care providers — you can book directly. **Some insurance plans** still require a referral to release benefits, even though the profession doesn't. The clinic checks this when verifying your coverage. See [Do You Need a Referral for Physiotherapy in Alberta?](/resources/referrals-in-alberta).",
      },
      {
        kind: "hr",
      },
      {
        kind: "p",
        text: "*Plan coverage, direct-billing eligibility, and annual maximums vary by employer and policy. Confirm details with the clinic when you book — AIM verifies coverage before your first visit so there are no surprises.*",
      },
    ],
  },
  {
    slug: "physiotherapy-cost-alberta-insurance",
    title: "How Much Does Physiotherapy Cost in Alberta? (Insurance Explained)",
    description: "What physiotherapy actually costs in Alberta, how extended health insurance and Alberta Health Care coverage work, and the situations where you pay nothing out of pocket.",
    category: "Insurance & Claims",
    tags: [
      "physiotherapy cost",
      "alberta",
      "insurance",
      "extended health benefits",
      "AHCIP",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-05-28",
    lastUpdated: "2026-05-28",
    readingMinutes: 7,
    relatedConditions: [],
    relatedServices: [
      "physiotherapy",
      "direct-billing",
      "mva-rehabilitation",
      "wcb-rehabilitation",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "**Physiotherapy cost in Alberta** varies by clinic, visit type, and how much time the clinician spends with you. As of 2026, private-pay rates for an adult physiotherapy session at private clinics typically sit in roughly the **$95–$140** range for a standard follow-up, with **initial assessments** usually higher because they're longer. The good news: most patients don't pay the full amount. Extended health benefits, motor vehicle accident insurance, and WCB-Alberta cover physiotherapy for many Albertans. AIM verifies your coverage before your first visit so you know what to expect.",
      },
      {
        kind: "h2",
        text: "What typically determines the price of a visit",
      },
      {
        kind: "ul",
        items: [
          "**Visit length** — initial assessments (usually 45–60 minutes) cost more than follow-up treatments (usually 30 minutes).",
          "**Specialty** — vestibular, pelvic floor, and concussion rehab sessions are often slightly higher because they require advanced training and longer assessments.",
          "**Modalities included** — shockwave therapy and IMS/dry needling may be priced separately at some clinics.",
          "**Clinic overhead and location** — urban Edmonton clinics tend to price similarly to one another; specialty-only clinics can be higher.",
        ],
      },
      {
        kind: "p",
        text: "AIM publishes current fees on the [Direct Billing](/services/direct-billing) page and confirms your specific out-of-pocket cost when you book.",
      },
      {
        kind: "h2",
        text: "Does Alberta Health Care (AHCIP) cover physiotherapy?",
      },
      {
        kind: "p",
        text: "For most adults, **no.** AHCIP-funded physiotherapy in Alberta is limited and is delivered through hospital outpatient programs, home care, continuing care, and specific publicly-funded clinics — usually with strict eligibility (recent surgery, hospital discharge, low-income seniors, children, or certain chronic conditions). For routine outpatient physiotherapy at a private clinic, AHCIP does not pay the fee.",
      },
      {
        kind: "p",
        text: "Two practical exceptions where you usually pay nothing at a private clinic:",
      },
      {
        kind: "ul",
        items: [
          "**Motor vehicle accident injuries** — covered by your auto insurer under the DTPR. See [MVA Rehabilitation](/services/mva-rehabilitation) and [What to Do After a Car Accident in Alberta](/resources/what-to-do-after-a-car-accident-alberta).",
          "**Approved WCB-Alberta workplace injuries** — covered by WCB. See [WCB Workplace Injury Rehabilitation](/services/wcb-rehabilitation).",
        ],
      },
      {
        kind: "h2",
        text: "How extended health benefits work",
      },
      {
        kind: "p",
        text: "If you have benefits through your employer, a spouse's employer, or a private plan, physiotherapy is almost always part of the package. Plans vary, but the structure is usually similar:",
      },
      {
        kind: "ul",
        items: [
          "An **annual maximum** for physiotherapy (often somewhere between $300 and $1,500, sometimes more for richer plans).",
          "A **co-insurance percentage** (commonly 80% or 100% of the visit fee until the maximum is reached).",
          "Sometimes a **per-visit cap** (the plan pays up to a set dollar amount per session, even if the fee is higher).",
          "Occasionally a **deductible** that you pay each year before benefits begin.",
        ],
      },
      {
        kind: "p",
        text: "Add those four numbers together for your plan and you have a realistic picture of what you'll spend. For example: a plan paying 100% up to a $90 per-visit cap with a $700 annual maximum, against a $120 visit fee, means you'd pay $30 per visit until you reach the annual cap.",
      },
      {
        kind: "h2",
        text: "Direct billing — why it changes the experience, not the price",
      },
      {
        kind: "p",
        text: "Direct billing doesn't make a visit cheaper — the fee is the same. What it changes is the **cash flow**: you only pay the unpaid portion at the visit, instead of paying the full amount and waiting weeks for reimbursement. Most major Alberta insurers can be direct-billed (Blue Cross, Canada Life, Sun Life, Manulife, Green Shield, Desjardins, and others). See our full guide: [Direct Billing for Physiotherapy in Alberta](/resources/direct-billing-physiotherapy-alberta).",
      },
      {
        kind: "h2",
        text: "Situations where you usually pay nothing out of pocket",
      },
      {
        kind: "ol",
        items: [
          "**You were injured in a car accident** and the auto insurer covers DTPR-eligible treatment.",
          "**You were injured at work** and WCB-Alberta has accepted the claim.",
          "**Your extended health plan covers 100% of the visit fee** and you're below the annual maximum.",
          "**Coordination of benefits between two plans** absorbs the remainder after the primary plan pays.",
        ],
      },
      {
        kind: "h2",
        text: "Cost-saving ideas that don't compromise care",
      },
      {
        kind: "ul",
        items: [
          "**Use direct billing** so a paperwork error doesn't cost you a reimbursement.",
          "**Front-load your visits before year-end** if you'll otherwise lose unused annual maximum benefits.",
          "**Coordinate with a spouse's plan** if you have access to one — it can dramatically reduce out-of-pocket cost.",
          "**Ask about a home exercise program early** — a good rehab plan reduces total visits needed by building independence between appointments, not by stretching visits out.",
          "**Bundle modalities thoughtfully** — combining physio with massage or chiropractic is genuinely useful for some conditions; it's not always necessary.",
        ],
      },
      {
        kind: "h2",
        text: "What AIM does up front",
      },
      {
        kind: "p",
        text: "Before your first visit, AIM verifies your coverage — insurer, plan, annual maximum used to date, co-insurance percentage, and per-visit cap. You're told what direct billing will cover and what you'd pay at the visit, with no surprises at the desk. If you don't have benefits, the team can usually suggest a visit cadence that gets the best clinical outcome for the budget you have. Book at any AIM location through [our booking page](/book).",
      },
      {
        kind: "hr",
      },
      {
        kind: "p",
        text: "*Fees and coverage details change. The figures above are general ranges as of 2026 and are not a quote — confirm current pricing and your specific benefits with the clinic and your insurer.*",
      },
    ],
  },
  {
    slug: "how-to-report-workplace-injury-alberta",
    title: "How to Report a Workplace Injury in Alberta (WCB Steps)",
    description: "A clear, step-by-step guide to reporting a workplace injury in Alberta — what to tell your employer, how WCB-Alberta claims start, the reporting deadlines, and how physiotherapy fits in.",
    category: "WCB",
    tags: [
      "WCB",
      "workplace injury",
      "alberta",
      "report injury",
      "return to work",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-06-04",
    lastUpdated: "2026-06-04",
    readingMinutes: 6,
    relatedConditions: [
      "back-pain",
      "shoulder-pain",
    ],
    relatedServices: [
      "wcb-rehabilitation",
      "physiotherapy",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "To **report a workplace injury in Alberta**, tell your employer right away, get medical attention, and make sure a WCB-Alberta claim is started. Three reports usually feed one claim: yours (the worker report), your employer's, and your treating provider's. Reporting promptly protects your access to covered treatment and wage benefits — and lets physiotherapy begin without you paying out of pocket once the claim is accepted. This article is general information, not legal or claims advice; WCB-Alberta and your employer determine how your specific claim is handled.",
      },
      {
        kind: "h2",
        text: "Step 1 — Tell your employer as soon as you can",
      },
      {
        kind: "p",
        text: "Report the injury to your supervisor or employer promptly, even if it seems minor at first. Many workplace injuries (a strained back from lifting, a shoulder injury from repetitive work) feel manageable on day one and worsen over the following days. Reporting early creates a record from the start, which makes everything downstream smoother.",
      },
      {
        kind: "p",
        text: "Give the basics: what happened, when and where, what part of your body is affected, and any witnesses. Your employer is responsible for completing their own **Employer Report of Injury** to WCB-Alberta, typically within 72 hours of becoming aware of a reportable injury.",
      },
      {
        kind: "h2",
        text: "Step 2 — Get the medical attention you need",
      },
      {
        kind: "p",
        text: "See a physician, urgent care, or emergency department if the injury warrants it. Tell the provider it happened at work — that flag is what prompts them to file a physician's report with WCB. You can also start physiotherapy directly; in Alberta you don't need a referral to see a physiotherapist. Bring any claim details you already have to your first visit.",
      },
      {
        kind: "h2",
        text: "Step 3 — Report the workplace injury to WCB-Alberta",
      },
      {
        kind: "p",
        text: "As the injured worker, you file a **Worker Report of Injury** with WCB-Alberta. You can do this online through myWCB, by phone, or on paper. As a general guideline, workers are expected to report within a reasonable window after the injury — don't wait, because delays can complicate a claim. Once filed, WCB assigns a **claim number**, which is the key that unlocks covered treatment.",
      },
      {
        kind: "p",
        text: "Have this ready when you file:",
      },
      {
        kind: "ol",
        items: [
          "Your employer's name and the work site where it happened",
          "The date, time, and a plain description of how the injury occurred",
          "The body part(s) affected and your current symptoms",
          "Names of any witnesses or coworkers who were present",
          "Details of any first aid or medical care you've already received",
        ],
      },
      {
        kind: "h2",
        text: "Step 4 — Start treatment under your claim",
      },
      {
        kind: "p",
        text: "Once you have a claim number, book a physiotherapy assessment and bring it with you. For accepted claims, WCB-Alberta covers approved physiotherapy and rehabilitation, and clinics like AIM bill WCB directly — so there's typically no out-of-pocket cost for approved treatment. Your physiotherapist documents your function, builds a rehab plan, and reports progress to WCB. For more on what that looks like, see [Physiotherapy and WCB-Alberta: How It Works](/resources/wcb-physio) and our [WCB Workplace Injury Rehabilitation](/services/wcb-rehabilitation) service.",
      },
      {
        kind: "h2",
        text: "Step 5 — Plan your return to work",
      },
      {
        kind: "p",
        text: "Return-to-work is part of the claim, not an afterthought. With your consent, your physiotherapist shares modified-work recommendations so your employer can offer suitable duties while you recover. Modified duties are a normal part of most plans and often help recovery rather than delay it. The goal is a realistic, supported return to your role — full or modified — built around what your body can currently tolerate.",
      },
      {
        kind: "h2",
        text: "Common questions",
      },
      {
        kind: "h3",
        text: "What if I didn't report right away?",
      },
      {
        kind: "p",
        text: "Report as soon as you realize the injury is work-related, even if some time has passed. Late reporting can make a claim harder to process, but it doesn't automatically disqualify you. Document what you can and be straightforward about the timeline.",
      },
      {
        kind: "h3",
        text: "Do I need my employer's permission to file a claim?",
      },
      {
        kind: "p",
        text: "No. Filing a worker report is your right, and WCB-Alberta adjudicates the claim independently. Your employer files their own report, but you don't need their sign-off to start yours.",
      },
      {
        kind: "h3",
        text: "Can I choose my own physiotherapy clinic?",
      },
      {
        kind: "p",
        text: "Generally yes — you can usually choose a WCB-approved provider. AIM works with WCB-Alberta claims and handles the billing and progress reporting for you. See [Do You Need a Referral for Physiotherapy in Alberta?](/resources/referrals-in-alberta) for how intake works.",
      },
      {
        kind: "hr",
      },
      {
        kind: "p",
        text: "Injured at an Edmonton-area workplace and not sure where to start? [Book an assessment](/book) at an AIM clinic or [find a location](/locations) near you — we'll help you navigate the WCB process and get treatment moving.",
      },
      {
        kind: "p",
        text: "*Reporting requirements, deadlines, and coverage are set by WCB-Alberta and may change. Confirm current details with WCB-Alberta and your employer; this article is educational and not a substitute for advice from WCB or a qualified professional.*",
      },
    ],
  },
  {
    slug: "post-concussion-dizziness",
    title: "Dizziness After a Concussion: Why It Happens and What Helps",
    description: "Dizziness after a concussion is common and usually treatable. Why it happens, the systems involved, what post-concussion dizziness treatment looks like, and when to seek further care.",
    category: "Concussion",
    tags: [
      "concussion",
      "dizziness",
      "vestibular",
      "post-concussion",
      "vertigo",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-06-04",
    lastUpdated: "2026-06-04",
    readingMinutes: 6,
    relatedConditions: [
      "concussion",
      "vertigo-dizziness",
      "neck-pain",
    ],
    relatedServices: [
      "concussion-rehabilitation",
      "vestibular-rehabilitation",
      "physiotherapy",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "**Dizziness after a concussion** is one of the most common symptoms people experience, and for most it improves with the right rehabilitation. The dizziness usually isn't coming from one place — concussion can affect the inner-ear (vestibular) system, the way your eyes and balance systems work together, and the neck, all at once. Sorting out which systems are involved is what makes **post-concussion dizziness treatment** effective. Care is educational and assessment-led, not a one-size-fits-all protocol.",
      },
      {
        kind: "h2",
        text: "Why concussion makes you dizzy",
      },
      {
        kind: "p",
        text: "Staying oriented in space relies on three streams of information working together: your inner-ear balance organs, your vision, and the position sensors in your neck and body. A concussion can disrupt how the brain processes and integrates those streams. When the signals don't line up, the result can feel like spinning, swaying, light-headedness, a foggy off-balance sensation, or feeling overwhelmed in busy visual environments like grocery stores or scrolling on a phone.",
      },
      {
        kind: "h2",
        text: "The systems an assessment looks at",
      },
      {
        kind: "ul",
        items: [
          "**Vestibular (inner-ear) system** — the balance organs themselves, including positional vertigo such as BPPV that can be triggered by the same impact.",
          "**Visual–vestibular integration** — how your eyes and balance system coordinate (the reflex that keeps vision stable when you move your head).",
          "**Cervical (neck) contribution** — whiplash-type neck irritation often accompanies a concussion and can drive its own dizziness and headaches.",
          "**Exertion tolerance** — how your symptoms respond to increasing heart rate, which guides safe aerobic progression.",
        ],
      },
      {
        kind: "p",
        text: "Because the neck is so often involved alongside the brain injury, dizziness after a car accident frequently needs both concussion and neck-focused care — see [Whiplash Recovery Timeline](/resources/whiplash-recovery-timeline) if a collision was involved.",
      },
      {
        kind: "h2",
        text: "What post-concussion dizziness treatment looks like",
      },
      {
        kind: "p",
        text: "Modern concussion care is active, not dark-room rest. Once the early days have passed, treatment is built around the specific systems your assessment flagged, and may include:",
      },
      {
        kind: "ul",
        items: [
          "**Gaze stabilization exercises** to retrain the reflex that keeps vision clear during head movement",
          "**Habituation training** — controlled, repeated exposure to the movements or environments that provoke symptoms, so the brain re-learns to tolerate them",
          "**Repositioning maneuvers** if positional vertigo (BPPV) is present, which often settles in a small number of visits",
          "**Balance and gait work** progressed from simple to more challenging",
          "**Neck (cervical) treatment** — manual therapy and exercise where the neck is contributing",
          "**Graded aerobic exercise** below your symptom threshold, advanced as tolerance improves",
        ],
      },
      {
        kind: "p",
        text: "Some habituation exercises temporarily bring on mild symptoms — that's expected, and it's part of how the brain re-calibrates. A clinician keeps that within a tolerable range. For the bigger picture on recovery, see [What to Expect After a Concussion](/resources/what-to-expect-after-a-concussion) and [What Vestibular Rehabilitation Actually Treats](/resources/what-vestibular-rehab-treats).",
      },
      {
        kind: "h2",
        text: "How long does it usually take?",
      },
      {
        kind: "p",
        text: "Many people notice meaningful improvement within a few weeks of starting targeted rehab, though timelines vary with the systems involved and how long symptoms were present before treatment began. Dizziness that's lingered for months can still improve once the right drivers are addressed — it's rarely something you simply have to wait out passively.",
      },
      {
        kind: "h2",
        text: "When to seek further care",
      },
      {
        kind: "p",
        text: "Most post-concussion dizziness is benign and treatable, but some symptoms warrant prompt medical assessment. Seek care if you have a worsening or severe headache, repeated vomiting, escalating drowsiness or confusion, weakness or numbness, double vision, fainting, or new neurological changes. These are uncommon but should be checked without delay.",
      },
      {
        kind: "hr",
      },
      {
        kind: "p",
        text: "Dealing with dizziness after a concussion in the Edmonton area? [Book a concussion and vestibular assessment](/book) at AIM or [find a location](/locations) near you — we'll identify which systems are driving your symptoms and build a plan to address them.",
      },
      {
        kind: "p",
        text: "*This article is educational and does not replace an individual assessment. Concussion presentations vary; a qualified clinician should guide your specific care.*",
      },
    ],
  },
  {
    slug: "bppv-explained",
    title: "BPPV Explained: The Most Common Cause of Vertigo — and How Treatment Works",
    description: "BPPV is the most common cause of vertigo. What it is, why it makes the room spin, and how BPPV treatment — repositioning maneuvers in vestibular physiotherapy — usually settles it quickly.",
    category: "Vestibular",
    tags: [
      "BPPV",
      "vertigo",
      "dizziness",
      "vestibular rehabilitation",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-06-11",
    lastUpdated: "2026-06-11",
    readingMinutes: 6,
    relatedConditions: [
      "vertigo-dizziness",
    ],
    relatedServices: [
      "vestibular-rehabilitation",
      "concussion-rehabilitation",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "**BPPV (benign paroxysmal positional vertigo) is the most common cause of vertigo**, and it responds well to a specific kind of treatment. It happens when tiny calcium crystals in your inner ear move out of place and end up in one of the balance canals, so certain head movements send a false 'you're spinning' signal to your brain. The good news: BPPV treatment is hands-on and usually quick — a trained physiotherapist guides your head through a sequence of positions (a repositioning maneuver) to move the crystals back where they belong. For many people, symptoms ease within one to three visits.",
      },
      {
        kind: "h2",
        text: "What BPPV feels like",
      },
      {
        kind: "p",
        text: "The hallmark of BPPV is **brief, intense vertigo triggered by a change in head position** — rolling over in bed, lying down, sitting up, looking up to a shelf, or tipping your head back at the sink. The spinning is usually short (seconds to under a minute) but can feel violent, and it often comes with nausea or a brief loss of balance afterward. Between triggers you may feel completely normal, or a little 'off' and unsteady.",
      },
      {
        kind: "p",
        text: "Because the dizziness is so position-dependent, many people start avoiding the movements that set it off — which is understandable, but it doesn't fix the underlying problem. If your dizziness is constant rather than triggered by movement, or comes with new hearing loss, severe headache, weakness, or trouble speaking, that points away from simple BPPV and should be assessed promptly.",
      },
      {
        kind: "h2",
        text: "Why the crystals matter",
      },
      {
        kind: "p",
        text: "Your inner ear contains small calcium-carbonate crystals (otoconia) that normally sit in a part of the ear that senses gravity and head movement. In BPPV, some of these crystals dislodge and drift into one of the semicircular canals — the loops that sense rotation. Now, when you move your head, the loose crystals slosh the fluid in the canal and your brain reads it as spinning, even though you're not. That mismatch is the vertigo. Nothing is 'broken' — the crystals are simply in the wrong compartment, which is why repositioning them is so effective.",
      },
      {
        kind: "h2",
        text: "How BPPV treatment works",
      },
      {
        kind: "p",
        text: "Assessment comes first. A physiotherapist trained in [vestibular rehabilitation](/services/vestibular-rehabilitation) will move your head into specific positions (most commonly the Dix-Hallpike test) and watch your eyes for a characteristic flicker called nystagmus. This confirms BPPV and, importantly, tells them **which ear and which canal** is involved — which determines the right maneuver.",
      },
      {
        kind: "p",
        text: "Treatment is then a **canalith repositioning maneuver** — a guided sequence of head and body positions that uses gravity to walk the crystals out of the canal and back into the chamber where they don't cause symptoms. The Epley maneuver is the best known; there are variations for different canals. It's not exercise and it's not forceful — it's slow, deliberate positioning. You may feel a wave of vertigo during the maneuver as the crystals move; that's expected and brief.",
      },
      {
        kind: "ul",
        items: [
          "**Confirm and locate:** positional testing identifies the affected ear and canal",
          "**Reposition:** a maneuver (e.g., Epley) guides the crystals out of the canal",
          "**Re-check:** testing is repeated to see whether the vertigo response has settled",
          "**Home follow-up:** sometimes a few positional exercises or simple after-care advice to reduce the chance of the crystals slipping back",
        ],
      },
      {
        kind: "p",
        text: "Repositioning maneuvers resolve symptoms for most people, often within one to three sessions, though some cases need a few more or can recur later. BPPV can come back months or years down the line, and if it does, the same treatment generally works again. A clinician can also teach you to recognize a recurrence early.",
      },
      {
        kind: "h2",
        text: "BPPV, concussions, and other causes of dizziness",
      },
      {
        kind: "p",
        text: "Not all dizziness is BPPV. Inner-ear infections, migraine, blood-pressure changes, and concussion can all cause dizziness, and they're treated differently — which is why an assessment matters before assuming. BPPV is also common **after a head injury or whiplash**, so it frequently shows up alongside concussion symptoms. If you're recovering from a knock to the head, see [what to expect after a concussion](/resources/what-to-expect-after-a-concussion) and our [concussion rehabilitation](/services/concussion-rehabilitation) service, and read [what vestibular rehab actually treats](/resources/what-vestibular-rehab-treats) for the bigger picture on dizziness and balance.",
      },
      {
        kind: "h2",
        text: "When to get it checked in Edmonton",
      },
      {
        kind: "p",
        text: "If position-triggered spinning is disrupting your sleep, driving, or daily routine, it's worth an assessment — BPPV is very treatable and you don't need to wait it out. AIM offers vestibular physiotherapy across our Edmonton-area clinics. Learn more about our approach to [dizziness and vertigo](/conditions/vertigo-dizziness), or book an assessment to find out which ear is involved and start the right maneuver.",
      },
      {
        kind: "hr",
      },
      {
        kind: "p",
        text: "*This article is educational and not a substitute for an individual assessment. New, severe, or persistent dizziness — especially with hearing changes, severe headache, or neurological symptoms — should be evaluated promptly. Book an assessment with the AIM Clinical Team to find the right plan for you.*",
      },
    ],
  },
  {
    slug: "return-to-sport-after-injury",
    title: "Return to Sport After Injury: How Clearance Actually Works",
    description: "Return to sport isn't about the calendar — it's about meeting objective criteria. How return-to-sport clearance works, the tests that matter, and why rushing back raises re-injury risk.",
    category: "Sports Rehabilitation",
    tags: [
      "return to sport",
      "sports injury",
      "rehabilitation",
      "re-injury prevention",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-06-18",
    lastUpdated: "2026-06-18",
    readingMinutes: 6,
    relatedConditions: [
      "sports-injuries",
      "knee-pain",
    ],
    relatedServices: [
      "sports-injury-rehabilitation",
      "post-surgical-rehabilitation",
      "physiotherapy",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "**Return to sport is a decision based on criteria, not the calendar.** Being pain-free is a starting point, not a green light — the more important question is whether the injured area can handle the speed, load, and unpredictability of your sport without breaking down. Good return-to-sport clearance uses objective tests (strength, hop and movement quality, sport-specific drills) to compare the injured side to where it needs to be, and progresses you in stages. The goal is simple: get you back to what you love **and** lower the chance you end up back on the sidelines.",
      },
      {
        kind: "h2",
        text: "Why \"it doesn't hurt anymore\" isn't enough",
      },
      {
        kind: "p",
        text: "Pain usually settles long before the tissue and the movement system are ready for full demand. After an ankle sprain, a hamstring strain, or knee surgery, you can feel fine walking around while still carrying a meaningful strength deficit, slower reaction time, or a movement pattern that protects the injured side. Sport doesn't ask for walking — it asks for sprinting, cutting, landing, and reacting to other people. Returning on the basis of comfort alone is one of the most common reasons an injury comes back.",
      },
      {
        kind: "p",
        text: "Re-injury risk is real, and it's highest when people skip the bridge between \"healed\" and \"ready.\" That bridge is what a structured return-to-sport progression builds.",
      },
      {
        kind: "h2",
        text: "What return-to-sport criteria actually look at",
      },
      {
        kind: "p",
        text: "Rather than a single test, clinicians use a battery of measures and look for the injured side to come close to the healthy side (or to your own pre-injury baseline where it's known). Depending on the injury, that often includes:",
      },
      {
        kind: "ul",
        items: [
          "**Strength symmetry** — comparing the injured limb to the other side (commonly looking for the gap to close to within roughly 10%), since lingering weakness is easy to miss by feel",
          "**Hop and jump tests** — single-leg hop for distance, triple hop, and timed hops to check power and control under load",
          "**Movement quality** — how you land, decelerate, and change direction, not just whether you can do it",
          "**Endurance and fatigue** — symptoms and control should hold up when you're tired, because that's when injuries happen",
          "**Confidence and readiness** — psychological readiness genuinely affects performance and re-injury risk, so it's part of the picture",
        ],
      },
      {
        kind: "p",
        text: "Which tests matter depends on the injury and the sport. A return to running after a calf strain is assessed differently than a return to soccer after [knee](/conditions/knee-pain) surgery — but the principle of measuring before clearing is the same.",
      },
      {
        kind: "h2",
        text: "The staged progression",
      },
      {
        kind: "p",
        text: "Return to sport is usually built in overlapping phases rather than one big jump back to competition:",
      },
      {
        kind: "ol",
        items: [
          "**Return to participation** — controlled training and modified drills, often before you're cleared for everything",
          "**Return to sport** — full, unrestricted training and then competition once criteria are met",
          "**Return to performance** — back to your previous level (or beyond), with load and confidence rebuilt",
        ],
      },
      {
        kind: "p",
        text: "Each phase has entry criteria, so you earn the next step rather than guessing at it. This is also where load is managed deliberately — ramping training volume and intensity gradually, the same load-management thinking covered in [knee pain: when to rest, when to train](/resources/knee-pain-when-to-rest-when-to-train).",
      },
      {
        kind: "h2",
        text: "After surgery, criteria matter even more",
      },
      {
        kind: "p",
        text: "For procedures like ACL reconstruction, timelines and criteria work together: a surgeon's protocol protects the repair, and objective testing decides when you're actually ready for the next demand. Clearing too early after a reconstruction is associated with higher re-injury rates, which is why most evidence-informed programs hold athletes to specific strength and hop benchmarks before full sport. Our [post-surgical rehabilitation](/services/post-surgical-rehabilitation) approach and the overview in [physiotherapy after surgery](/resources/physio-after-surgery) walk through how the phases fit together.",
      },
      {
        kind: "h2",
        text: "Getting cleared in Edmonton",
      },
      {
        kind: "p",
        text: "If you're an Alberta athlete trying to get back to your sport — whether it's a recreational league, school team, or a return after surgery — a structured assessment gives you a clear, criteria-based plan instead of a guess. AIM offers [sports injury rehabilitation](/services/sports-injury-rehabilitation) across our Edmonton-area clinics, including return-to-sport testing and graded progressions. Book an assessment to find out where your injured side stands and what's left between you and full clearance.",
      },
      {
        kind: "hr",
      },
      {
        kind: "p",
        text: "*This article is educational and not a substitute for an individual assessment. Return-to-sport timelines and criteria vary by injury, sport, and person, and should be guided by your treating clinician and, where relevant, your surgeon's protocol. Book an assessment with the AIM Clinical Team to build a plan that fits you.*",
      },
    ],
  },
  {
    slug: "runners-knee-treatment",
    title: "Runner's Knee: Causes and How Physiotherapy Treats It",
    description: "Runner's knee (patellofemoral pain) is one of the most common running injuries. What causes it, what runner's knee treatment involves, and when to see a physiotherapist in Edmonton.",
    category: "Sports Rehabilitation",
    tags: [
      "runners knee",
      "patellofemoral pain",
      "knee pain",
      "running injury",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-06-25",
    lastUpdated: "2026-06-25",
    readingMinutes: 6,
    relatedConditions: [
      "knee-pain",
      "sports-injuries",
    ],
    relatedServices: [
      "sports-injury-rehabilitation",
      "physiotherapy",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "**Runner's knee** — known clinically as patellofemoral pain — is one of the most common overuse complaints in active people. It usually shows up as a dull ache around or behind the kneecap that's worse with running, stairs, squatting, or sitting with the knee bent for a long stretch. The encouraging part: most cases respond well to conservative care. Effective **runner's knee treatment** centres on load management and progressive strengthening rather than rest alone, and most people return to running without surgery or injections.",
      },
      {
        kind: "h2",
        text: "What runner's knee feels like",
      },
      {
        kind: "p",
        text: "The hallmark is pain at the front of the knee, around or under the kneecap, that builds with activity rather than arriving as a single sharp injury. Common triggers include downhill running, descending stairs, deep squats, and the so-called \"moviegoer's sign\" — an ache after sitting with the knee bent for a while. Some people notice mild grinding or a feeling of the knee being \"tight.\" It's typically an irritation of how the kneecap loads against the thigh bone, not a sign that something is torn.",
      },
      {
        kind: "h2",
        text: "What actually causes it",
      },
      {
        kind: "p",
        text: "Runner's knee is usually a load problem more than a structural one. The tissue around the kneecap is being asked to handle more than it's currently prepared for. The common contributors we look at include:",
      },
      {
        kind: "ul",
        items: [
          "**Training spikes** — a sudden jump in mileage, pace, hills, or frequency without enough adaptation time",
          "**Strength gaps** — hips, glutes, and quadriceps that aren't yet strong enough to control the knee under repeated impact",
          "**Movement habits** — how you land, how your knee tracks, and how fatigue changes your form late in a run",
          "**Footwear or surface changes** — new shoes, worn-out shoes, or a sudden switch to harder surfaces",
        ],
      },
      {
        kind: "p",
        text: "It often isn't a single cause but a combination — which is why a generic \"just rest it\" plan tends to disappoint. For a broader look at the rest-versus-train question, see our guide on [knee pain: when to rest and when to keep training](/resources/knee-pain-when-to-rest-when-to-train).",
      },
      {
        kind: "h2",
        text: "How physiotherapy treats runner's knee",
      },
      {
        kind: "p",
        text: "Evidence-informed runner's knee treatment is built around restoring tolerance, not just calming symptoms. A typical plan includes:",
      },
      {
        kind: "ul",
        items: [
          "**Load management** — temporarily adjusting volume, pace, and hills to a level the knee tolerates, then rebuilding gradually rather than stopping entirely",
          "**Progressive strengthening** — targeted work for the quadriceps, hips, and glutes, which is the most consistently supported piece of the puzzle",
          "**Movement and running retraining** — small tweaks to cadence, step width, or landing where assessment suggests they'll help",
          "**Manual therapy and symptom relief** — used as a bridge to keep you moving while the strength work does the lasting work",
          "**Footwear and orthotics** — considered case by case; they can help some runners but aren't a universal fix",
        ],
      },
      {
        kind: "p",
        text: "The aim is to give you a specific, progressive plan rather than a generic stretch sheet. A physiotherapist sorts the likely drivers in your case and builds the program around them.",
      },
      {
        kind: "h2",
        text: "A realistic timeline",
      },
      {
        kind: "p",
        text: "Many cases of runner's knee improve meaningfully within about 6–12 weeks of consistent rehab, though this varies with how long symptoms have been present, training demands, and how the strength work progresses. Some runners feel better sooner; longer-standing cases can take more time. The pattern that tends to work is staying active within tolerance while steadily rebuilding capacity — not waiting for the pain to vanish before doing anything.",
      },
      {
        kind: "h2",
        text: "Things that usually don't help on their own",
      },
      {
        kind: "ul",
        items: [
          "**Complete rest** — symptoms often return once running resumes, because the underlying capacity gap hasn't changed",
          "**Stretching alone** — it may feel good briefly but rarely resolves a loading problem by itself",
          "**Pushing through sharp or worsening pain** — discomfort that climbs week over week is a signal to reassess, not to grind harder",
        ],
      },
      {
        kind: "h2",
        text: "When to get it assessed in Edmonton",
      },
      {
        kind: "p",
        text: "If front-of-knee pain has stuck around for more than a couple of weeks, is interfering with training, or keeps coming back each time you ramp up, an assessment is worth it. It's also worth ruling out other causes if you had a clear injury moment, swelling, locking, or the knee giving way — those behave differently from typical runner's knee. AIM offers [sports injury rehabilitation](/services/sports-injury-rehabilitation) and general [physiotherapy](/services/physiotherapy) across our Edmonton-area clinics, and our [knee pain](/conditions/knee-pain) resources cover related concerns. Book an assessment to get a clear, criteria-based plan to return to running.",
      },
      {
        kind: "hr",
      },
      {
        kind: "p",
        text: "*This article is educational and not a substitute for an individual assessment. Causes and recovery timelines for knee pain vary by person, and front-of-knee pain can occasionally reflect other conditions. A physiotherapist or physician can confirm what's going on and tailor a plan. Book an assessment with the AIM Clinical Team to get started.*",
      },
    ],
  },
  {
    slug: "acl-recovery-timeline",
    title: "ACL Reconstruction Recovery Timeline: What to Expect",
    description: "A realistic ACL recovery timeline after reconstruction surgery — the typical phases, rough milestones, and how physiotherapy in Edmonton guides a criteria-based return to sport.",
    category: "Post-Surgical",
    tags: [
      "acl recovery timeline",
      "acl reconstruction",
      "knee surgery",
      "return to sport",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-07-02",
    lastUpdated: "2026-07-02",
    readingMinutes: 7,
    relatedConditions: [
      "knee-pain",
      "post-surgical-recovery",
      "sports-injuries",
    ],
    relatedServices: [
      "post-surgical-rehabilitation",
      "sports-injury-rehabilitation",
      "physiotherapy",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "The **ACL recovery timeline** after reconstruction surgery is best thought of in phases rather than a single fixed date. Full rehabilitation commonly runs somewhere in the range of **9 to 12 months** before return to pivoting sport, though this varies widely with the surgical technique, the graft used, whether other structures were injured, and how your knee responds along the way. The goal isn't to hit the calendar — it's to meet strength, control, and confidence **criteria** at each stage. Rushing the process is one of the more consistent risk factors for re-injury.",
      },
      {
        kind: "h2",
        text: "Why the timeline is a range, not a promise",
      },
      {
        kind: "p",
        text: "Two people who have the same operation on the same day can progress at different rates. A graft needs time to mature and integrate, and that biology can't be hurried. On top of that, factors like meniscus or cartilage involvement, pre-surgery strength, age, activity goals, and how consistently the rehab is done all shift the picture. That's why a good plan tracks how your knee is actually responding — swelling, range of motion, strength, and control — rather than simply counting weeks.",
      },
      {
        kind: "h2",
        text: "The phases of ACL rehab",
      },
      {
        kind: "p",
        text: "Most evidence-informed programs move through four broad phases. The week ranges below are rough guides that many people fall into — your surgeon's protocol and your physiotherapist's assessment take priority over any generic timeline.",
      },
      {
        kind: "h3",
        text: "Phase 1 — Protect and restore motion (roughly weeks 0–6)",
      },
      {
        kind: "p",
        text: "The early focus is calming swelling, protecting the graft, restoring full knee extension, waking up the quadriceps, and getting comfortable with walking (often progressing off crutches as cleared). Full, symmetrical extension early on matters a great deal for the phases that follow.",
      },
      {
        kind: "h3",
        text: "Phase 2 — Rebuild strength and control (roughly weeks 6–16)",
      },
      {
        kind: "p",
        text: "As motion and swelling settle, the work shifts to progressive strengthening of the quadriceps, hamstrings, hips, and calves, plus balance and single-leg control. This is the foundation everything later is built on, so it's rarely worth rushing.",
      },
      {
        kind: "h3",
        text: "Phase 3 — Load, power, and running (roughly months 3–6+)",
      },
      {
        kind: "p",
        text: "Once strength benchmarks are being met, rehab typically introduces running, heavier resistance training, and early hopping and landing work. Return to running is usually guided by strength and movement quality, not just the date on the calendar.",
      },
      {
        kind: "h3",
        text: "Phase 4 — Return to sport (commonly around months 9–12+)",
      },
      {
        kind: "p",
        text: "The final phase layers in cutting, pivoting, agility, and sport-specific drills, leading toward a criteria-based return-to-sport decision. Many clinicians favour clearing this stage no earlier than around nine months, because returning too soon is associated with higher re-injury risk.",
      },
      {
        kind: "h2",
        text: "Milestones matter more than dates",
      },
      {
        kind: "p",
        text: "Rather than \"Am I at week 20 yet?\", the more useful questions are whether you've hit the markers that make the next step safe. Common checkpoints along an ACL recovery include:",
      },
      {
        kind: "ul",
        items: [
          "**Full, symmetrical knee extension** and minimal swelling early on",
          "**Strong, well-controlled quadriceps** — often measured against the other leg",
          "**Confident single-leg strength and balance** before progressing to impact",
          "**Quality running mechanics** before adding speed and change of direction",
          "**Hop-test symmetry, strength benchmarks, and confidence** before return-to-sport clearance",
        ],
      },
      {
        kind: "p",
        text: "This criteria-based approach is why two people can be at very different points at the same number of weeks — and why that's completely normal. For more on how clearance decisions are actually made, our guide on [knee pain: when to rest and when to keep training](/resources/knee-pain-when-to-rest-when-to-train) covers the load-management thinking that underpins each stage.",
      },
      {
        kind: "h2",
        text: "How physiotherapy supports an ACL recovery",
      },
      {
        kind: "p",
        text: "Structured rehab is a core part of ACL recovery, not an optional add-on. A physiotherapist follows your surgeon's protocol where one exists, adapts it to how your knee is responding, and progresses the load in stages — from early motion and quad activation through to sport-specific testing. The same phased principles apply to other operations too; our overview of [physiotherapy after surgery](/resources/physio-after-surgery) walks through how post-surgical rehab is staged in general.",
      },
      {
        kind: "h2",
        text: "Getting ACL rehab support in Edmonton",
      },
      {
        kind: "p",
        text: "If you're preparing for or recovering from ACL reconstruction, AIM offers [post-surgical rehabilitation](/services/post-surgical-rehabilitation) and [sports injury rehabilitation](/services/sports-injury-rehabilitation) across our Edmonton-area clinics, alongside general [physiotherapy](/services/physiotherapy) and [knee pain](/conditions/knee-pain) support. Book an assessment to get a staged, criteria-based plan built around your surgery and your goals.",
      },
      {
        kind: "hr",
      },
      {
        kind: "p",
        text: "*This article is educational and not a substitute for an individual assessment or your surgeon's instructions. Recovery timelines after ACL reconstruction vary by person and by procedure, and the ranges above are general guides rather than guarantees. Always follow your surgical team's protocol, and work with a physiotherapist or physician to tailor your plan. Book an assessment with the AIM Clinical Team to get started.*",
      },
    ],
  },
  {
    slug: "frozen-shoulder-treatment",
    title: "Frozen Shoulder: Stages and Treatment",
    description: "Frozen shoulder treatment explained — the three stages of adhesive capsulitis, what physiotherapy can do at each stage, and realistic timelines for Edmonton patients.",
    category: "Physiotherapy",
    tags: [
      "frozen shoulder treatment",
      "adhesive capsulitis",
      "shoulder pain",
      "physiotherapy",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-07-09",
    lastUpdated: "2026-07-09",
    readingMinutes: 6,
    relatedConditions: [
      "shoulder-pain",
    ],
    relatedServices: [
      "physiotherapy",
      "chronic-pain-rehabilitation",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "Frozen shoulder treatment depends on the stage you're in. Frozen shoulder — the medical name is **adhesive capsulitis** — is a condition where the capsule around the shoulder joint becomes inflamed and tight, causing pain first and stiffness later. It usually resolves, but slowly: most people improve over months, not weeks. Physiotherapy can't skip the stages, but stage-appropriate treatment typically reduces pain, protects the motion you have, and helps you recover range faster once the shoulder starts to thaw.",
      },
      {
        kind: "h2",
        text: "What is frozen shoulder?",
      },
      {
        kind: "p",
        text: "The shoulder joint sits inside a flexible capsule of connective tissue. In frozen shoulder, that capsule becomes irritated, thickened, and contracted. The result is a shoulder that hurts — often badly at night — and progressively loses motion in a characteristic pattern (reaching overhead, behind the back, and out to the side become difficult). It most often affects people between about 40 and 65, is more common in women and in people with diabetes or thyroid conditions, and sometimes follows a period of immobilization after injury or surgery. It's one of several possible causes of a painful, stiff shoulder — our guide to [common causes of shoulder pain](/resources/shoulder-pain-causes) covers how it differs from rotator cuff problems.",
      },
      {
        kind: "h2",
        text: "The three stages",
      },
      {
        kind: "ol",
        items: [
          "**Freezing (painful) stage** — pain builds gradually and motion starts to shrink. Often the most uncomfortable stage, commonly lasting roughly 2–9 months.",
          "**Frozen (stiff) stage** — pain often eases, but the shoulder stays markedly stiff. Daily tasks like reaching a seatbelt or doing up a bra strap are limited. Commonly around 4–12 months.",
          "**Thawing (recovery) stage** — motion gradually returns. This can take anywhere from about 6 months to 2 years.",
        ],
      },
      {
        kind: "p",
        text: "These ranges overlap and vary a lot between people — they're a map, not a promise. The full course from onset to recovery is often 1–3 years, though many people regain comfortable, functional motion well before the end of that range.",
      },
      {
        kind: "h2",
        text: "Frozen shoulder treatment: what helps at each stage",
      },
      {
        kind: "p",
        text: "The key principle is matching treatment to stage — pushing hard into a freezing, irritable shoulder tends to flare it, while being too cautious with a thawing shoulder slows recovery.",
      },
      {
        kind: "ul",
        items: [
          "**Freezing stage:** the priority is calming pain. Gentle range-of-motion work within comfort, positioning and sleep strategies, activity modification, and education about the condition's course. Your physician may also discuss anti-inflammatory options or a corticosteroid injection, which some evidence suggests can help pain in this stage.",
          "**Frozen stage:** graded stretching and joint mobilization to maintain and slowly recover capsule mobility, plus strengthening the muscles around the shoulder blade so the whole shoulder complex keeps working.",
          "**Thawing stage:** progressively loaded stretching and strengthening to convert returning motion into usable, confident function — reaching, lifting, carrying, sport.",
        ],
      },
      {
        kind: "p",
        text: "A physiotherapist's role also includes ruling out look-alikes (rotator cuff tears, arthritis, referred neck pain) and coordinating with your physician if injections or imaging are worth discussing. Learn more about how assessment and treatment work on our [physiotherapy service page](/services/physiotherapy).",
      },
      {
        kind: "h2",
        text: "How long until it gets better?",
      },
      {
        kind: "p",
        text: "Honest answer: months. Most people see pain settle first and stiffness improve later. Consistency matters more than intensity — short, frequent, comfortable movement sessions usually beat occasional aggressive stretching. If your shoulder has been painful and stiff for more than a few weeks, an assessment is worthwhile, because early stage-appropriate management tends to make the whole course more manageable.",
      },
      {
        kind: "h2",
        text: "Getting assessed in Edmonton",
      },
      {
        kind: "p",
        text: "If reaching overhead or behind your back is becoming harder week by week, don't wait it out alone. AIM's physiotherapists across our Edmonton and St. Paul clinics can assess whether it's frozen shoulder or something else, and build a stage-matched plan. You don't need a physician referral to book — see our [shoulder pain condition page](/conditions/shoulder-pain) or book an assessment at the clinic nearest you.",
      },
    ],
  },
  {
    slug: "desk-setup-for-back-and-neck-pain",
    title: "Ergonomic Desk Setup to Reduce Back and Neck Pain",
    description: "An ergonomic desk setup can reduce back and neck pain from long workdays. A physiotherapist's practical guide to chair, monitor, keyboard — and the habit that matters more than any of them.",
    category: "Physiotherapy",
    tags: [
      "ergonomic desk setup",
      "back pain",
      "neck pain",
      "office ergonomics",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-07-16",
    lastUpdated: "2026-07-16",
    readingMinutes: 6,
    relatedConditions: [
      "neck-pain",
      "back-pain",
    ],
    relatedServices: [
      "physiotherapy",
      "massage-therapy",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "An **ergonomic desk setup** won't cure back pain on its own — but it removes a steady, repeated irritant, and for many desk workers that's the difference between a neck that settles and one that flares every week. The two principles that matter: set the desk up so a relaxed, supported posture is the *easy* default, and then change position often. Your next posture is your best posture.",
      },
      {
        kind: "h2",
        text: "Why desk setup affects back and neck pain",
      },
      {
        kind: "p",
        text: "Sitting itself isn't dangerous, and there's no single \"perfect posture\" that prevents pain. The problem is *unchanging* load: hours in one position, often with the head carried forward of the shoulders and the low back unsupported. Muscles and joints tolerate this for a while, then start to complain — typically as neck tension, headaches at the end of the day, or a low back that aches when you finally stand up. If that sounds familiar, the pages on [neck pain](/conditions/neck-pain) and [back pain](/conditions/back-pain) explain the common patterns we see in clinic.",
      },
      {
        kind: "h2",
        text: "A practical setup checklist",
      },
      {
        kind: "h3",
        text: "Chair and low back",
      },
      {
        kind: "ul",
        items: [
          "**Feet flat** on the floor (or a footrest), knees roughly level with hips.",
          "**Hips all the way back** in the chair so the backrest actually supports you.",
          "**Low-back support** filling the curve of your lumbar spine — a rolled towel works if your chair has none.",
          "Recline slightly (100–110°) rather than sitting bolt upright; a supported lean is easier to sustain.",
        ],
      },
      {
        kind: "h3",
        text: "Monitor and screen height",
      },
      {
        kind: "ul",
        items: [
          "**Top of the screen at about eye level**, roughly an arm's length away — this is the single biggest fix for forward-head posture.",
          "Laptop users: a stand (or a stack of books) plus an external keyboard and mouse. A laptop on the desk forces you to choose between your neck and your wrists.",
          "Dual monitors: put the primary screen directly in front of you, not off to one side.",
        ],
      },
      {
        kind: "h3",
        text: "Keyboard, mouse, and arms",
      },
      {
        kind: "ul",
        items: [
          "Elbows bent about 90° and close to your body, shoulders relaxed — not shrugged.",
          "Keyboard and mouse close enough that you're not reaching forward for them.",
          "Wrists roughly neutral; drop the keyboard's feet if you find yourself cocking your wrists back.",
        ],
      },
      {
        kind: "h2",
        text: "The habit that beats any equipment: move",
      },
      {
        kind: "p",
        text: "Research on desk-related pain keeps pointing the same direction: variation matters more than any single position. A reasonable rhythm is to **change position every 30–45 minutes** — stand for a phone call, refill your water, do 30 seconds of neck rolls or a doorway stretch. A sit-stand desk helps because it makes changing position easy, not because standing is inherently better than sitting. Set a recurring reminder for the first two weeks; after that it tends to become automatic.",
      },
      {
        kind: "h2",
        text: "When a better desk setup isn't enough",
      },
      {
        kind: "p",
        text: "If you've fixed the setup and you're moving regularly but pain keeps returning — or it's spreading, waking you at night, or coming with numbness or tingling into an arm or leg — it's worth getting assessed rather than continuing to rearrange furniture. Our guide on [when to see a physiotherapist for back pain](/resources/when-to-see-a-physio-for-back-pain) covers the signals. A physiotherapist can identify what's actually irritated, build a targeted strengthening plan, and use hands-on treatment where it helps; many desk workers also find [massage therapy](/services/massage-therapy) useful for the muscular-tension side of the picture.",
      },
      {
        kind: "h2",
        text: "Working from home in Edmonton?",
      },
      {
        kind: "p",
        text: "Many of the desk workers we see at our Edmonton and St. Paul clinics are working from kitchen tables and couches at least part of the week — setups that were fine for a month and are now a daily ache. Most extended health plans cover physiotherapy, and AIM offers [direct billing](/services/physiotherapy) at all locations. If your neck or back has been nagging for more than a few weeks, book an assessment and get a plan that fits your actual workday.",
      },
    ],
  },
  {
    slug: "is-bed-rest-bad-for-back-pain",
    title: "Is Bed Rest Bad for Back Pain? What the Evidence Says",
    description: "Bed rest for back pain feels intuitive but usually slows recovery. What decades of evidence say about rest vs movement, what to do in the first week, and when to get assessed.",
    category: "Physiotherapy",
    tags: [
      "bed rest",
      "back pain",
      "myth-busting",
      "physiotherapy",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-07-23",
    lastUpdated: "2026-07-23",
    readingMinutes: 5,
    relatedConditions: [
      "back-pain",
      "sciatica",
    ],
    relatedServices: [
      "physiotherapy",
      "chronic-pain-rehabilitation",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "For most episodes of low back pain, **bed rest is not helpful — and more than a day or two of it tends to slow recovery**. That's been the consistent finding across decades of research and it's reflected in every major clinical guideline: stay as active as your pain allows, keep moving in a gentle, graded way, and use rest as a short pause, not a treatment plan. If lying down is the only thing you feel you *can* do, that's a reason to get [back pain](/conditions/back-pain) assessed, not a reason to stay in bed longer.",
      },
      {
        kind: "h2",
        text: "Why bed rest feels right but works against you",
      },
      {
        kind: "p",
        text: "When your back hurts, the instinct to protect it is completely understandable — pain is your body asking you to pay attention. And for the first day or so, taking it easy is reasonable. The problem is what extended rest does next: muscles that support the spine lose conditioning quickly, joints stiffen, sleep and mood often worsen, and the nervous system can become *more* protective — meaning the same movement produces more pain, not less. People who stay generally active through an episode tend to recover faster and are less likely to have long-lasting symptoms than those who rest in bed.",
      },
      {
        kind: "h2",
        text: "What to do instead in the first week",
      },
      {
        kind: "ul",
        items: [
          "**Keep moving, gently.** Short, frequent walks are the single most useful thing for most acute back pain — even five to ten minutes at a time helps.",
          "**Modify, don't stop.** Trim the activities that clearly flare things (heavy lifting, long unbroken sitting), but keep the ones you can tolerate.",
          "**Change positions often.** No single position is 'safe' or 'dangerous'; staying in any one of them for hours is what backs tend to dislike.",
          "**Use short rest strategically.** Lying down for 20–30 minutes to settle a flare is fine — it's the all-day version that causes trouble.",
          "**Expect gradual, not instant, improvement.** Most episodes start easing within days and improve substantially over a few weeks.",
        ],
      },
      {
        kind: "h2",
        text: "When rest genuinely is the right call",
      },
      {
        kind: "p",
        text: "There are exceptions, and they matter. Back pain with new bowel or bladder changes, numbness in the saddle area, progressive leg weakness, fever, unexplained weight loss, or after significant trauma needs prompt medical assessment — not a walking program. And when back pain comes with leg pain, numbness, or tingling, it may involve an irritated nerve ([sciatica](/conditions/sciatica)), which still responds well to graded movement but benefits from a guided plan rather than trial and error.",
      },
      {
        kind: "h2",
        text: "How physiotherapy fits in",
      },
      {
        kind: "p",
        text: "A physiotherapist's job in an acute episode isn't to hand you a lecture about staying active — it's to work out *which* movement your back tolerates right now, build from there, and use hands-on treatment and education where they help. Our guide on [when to see a physiotherapist for back pain](/resources/when-to-see-a-physio-for-back-pain) covers the signs it's time to book: pain not trending down after about a week, disrupted sleep, leg symptoms, or a second or third episode in a year. Repeat episodes especially are worth a proper plan — see our [physiotherapy](/services/physiotherapy) page for what assessment involves.",
      },
      {
        kind: "h2",
        text: "Getting help in Edmonton",
      },
      {
        kind: "p",
        text: "If your back has you weighing a day in bed against a day at work, that's usually the point where a plan beats guesswork. AIM's Edmonton and St. Paul clinics see acute back pain daily, no physician referral is needed for physiotherapy in Alberta, and most extended health plans are billed directly. Book an assessment and get moving with a plan that fits where your back actually is this week.",
      },
    ],
  },
  {
    slug: "pelvic-floor-during-pregnancy",
    title: "Pelvic Floor Physiotherapy During Pregnancy: What It Involves and When to Start",
    description: "Pelvic floor physiotherapy during pregnancy can help with leaking, pelvic girdle pain, and birth preparation. What prenatal pelvic health care involves, when to start, and what's worth knowing before delivery.",
    category: "Pelvic Health",
    tags: [
      "pelvic floor",
      "pregnancy",
      "prenatal",
      "pelvic health",
      "physiotherapy",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-07-30",
    lastUpdated: "2026-07-30",
    readingMinutes: 6,
    relatedConditions: [
      "pelvic-pain",
    ],
    relatedServices: [
      "pelvic-floor-physiotherapy",
      "physiotherapy",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "**Pelvic floor physiotherapy during pregnancy** isn't only for people who already have symptoms. It can help manage common issues like bladder leaking and pelvic girdle pain, teach you how to work *with* your pelvic floor before delivery, and set up an easier starting point for postpartum recovery. You don't need a physician referral in Alberta, and care is adapted to each trimester. If you're pregnant and wondering whether it's worth a visit — for most people, one assessment answers that question better than months of guessing.",
      },
      {
        kind: "h2",
        text: "What the pelvic floor is doing during pregnancy",
      },
      {
        kind: "p",
        text: "The pelvic floor is a group of muscles slung across the base of the pelvis. It supports the bladder, bowel, and uterus, helps control continence, and works with the deep abdominals and diaphragm as part of your core. Pregnancy asks a lot of it: the load it supports grows steadily, hormonal changes soften connective tissue, and posture shifts change how the whole system shares work. None of that is a malfunction — it's adaptation — but it explains why symptoms often show up now even in people who've never had them.",
      },
      {
        kind: "h2",
        text: "Why see a pelvic floor physiotherapist while pregnant?",
      },
      {
        kind: "p",
        text: "The most common reasons Edmonton patients book prenatal pelvic health visits:",
      },
      {
        kind: "ul",
        items: [
          "**Bladder leaking** with coughing, sneezing, laughing, or exercise. Common during pregnancy — and usually improvable with targeted training, not just accepted.",
          "**Pelvic girdle pain** — pain at the pubic bone, sacroiliac joints, groin, or hips, often worse with stairs, rolling in bed, or single-leg tasks. See our [pelvic pain](/conditions/pelvic-pain) page for the broader picture.",
          "**Low back pain** that isn't settling as the pregnancy progresses.",
          "**Birth preparation** — learning to relax and lengthen the pelvic floor (not just strengthen it), perineal preparation options, and positions and pushing strategies to discuss with your birth team.",
          "**Staying active safely** — adapting running, lifting, or fitness classes trimester by trimester rather than stopping everything.",
        ],
      },
      {
        kind: "h2",
        text: "What a prenatal appointment actually involves",
      },
      {
        kind: "p",
        text: "A first visit starts with a conversation: your symptoms, history, activity goals, and any concerns about delivery. Assessment can include posture and movement, breathing patterns, abdominal wall and hip strength, and — only with your consent and where appropriate — an internal pelvic floor examination, which remains the most direct way to assess how those muscles contract, relax, and coordinate. If an internal exam isn't right for you at any stage, your physiotherapist can adapt; external assessment and symptom-guided training still provide plenty to work with. From there you'll get a plan: usually a mix of specific exercises, strategies for symptoms, and education about what to expect as pregnancy progresses. Our [pelvic floor physiotherapy](/services/pelvic-floor-physiotherapy) page covers the service in more detail.",
      },
      {
        kind: "h2",
        text: "When to start",
      },
      {
        kind: "p",
        text: "There's no single right week. If you have symptoms — leaking, pelvic pain, pressure or heaviness — book whenever they show up; earlier tends to be easier. If you're symptom-free and thinking about prevention and birth prep, many people find the second trimester a practical starting point, with a birth-preparation focus in the third. Pelvic floor physiotherapy is generally considered safe throughout an uncomplicated pregnancy, and your physiotherapist will coordinate around any conditions your physician or midwife is monitoring.",
      },
      {
        kind: "h2",
        text: "It doesn't end at delivery",
      },
      {
        kind: "p",
        text: "Prenatal care sets up the next chapter. The same team can guide your recovery after birth — including the standard postpartum pelvic floor check many people are never told about. We've covered what's normal and what isn't in [Postpartum pelvic floor recovery](/resources/postpartum-pelvic-floor-recovery).",
      },
      {
        kind: "h2",
        text: "Booking in Edmonton",
      },
      {
        kind: "p",
        text: "AIM offers pelvic floor physiotherapy with clinicians who have post-graduate pelvic health training. No referral is needed in Alberta, most extended health plans are billed directly, and appointments are available across our Edmonton locations. If you're pregnant and unsure whether an assessment would help, that uncertainty is itself a good reason to book one — you'll leave with answers either way.",
      },
    ],
  },
  {
    slug: "tennis-elbow-treatment",
    title: "Tennis Elbow: What It Is and How Physiotherapy Treats It",
    description: "Tennis elbow treatment rarely requires surgery — and rest alone usually isn't enough. What lateral elbow tendinopathy actually is, why it lingers, and what evidence-based rehab looks like in Edmonton.",
    category: "Physiotherapy",
    tags: [
      "tennis elbow",
      "elbow pain",
      "tendinopathy",
      "physiotherapy",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-08-06",
    lastUpdated: "2026-08-06",
    readingMinutes: 6,
    relatedConditions: [
      "sports-injuries",
    ],
    relatedServices: [
      "physiotherapy",
      "sports-injury-rehabilitation",
      "massage-therapy",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "**Tennis elbow treatment** is mostly about progressive loading — gradually strengthening the tendon that's struggling — not about resting until the pain disappears. Tennis elbow (lateral epicondylalgia) is an overload problem in the tendons that anchor your wrist and finger extensor muscles to the outside of the elbow. Most cases improve well with a structured rehab program; complete rest often just delays the timeline. And despite the name, most people who get it have never picked up a racquet — in Edmonton we see it far more often in tradespeople, office workers, and anyone whose hands grip and lift all day.",
      },
      {
        kind: "h2",
        text: "What's actually going on in the tendon",
      },
      {
        kind: "p",
        text: "Tennis elbow isn't primarily inflammation — which is why anti-inflammatories and waiting often disappoint. It's a tendinopathy: the tendon's structure has changed after more load than it could recover from, usually a spike in gripping, lifting, or repetitive wrist work. Common triggers include a new job task, a renovation weekend, a return to the gym, or long stretches of mouse-and-keyboard work. The tendon becomes sensitive to gripping, twisting (doorknobs, jar lids), and lifting with the palm facing down.",
      },
      {
        kind: "h2",
        text: "Why rest alone usually isn't enough",
      },
      {
        kind: "p",
        text: "Tendons adapt to the load they're given. Full rest settles symptoms temporarily, but a rested tendon is also a weaker tendon — so pain frequently returns as soon as normal activity does. The evidence consistently favours the middle path: calm the tendon down by modifying the aggravating activities, then build its capacity back up with progressive resistance exercise. That's the core of physiotherapy care for this condition.",
      },
      {
        kind: "h2",
        text: "What tennis elbow treatment looks like at AIM",
      },
      {
        kind: "ul",
        items: [
          "**Assessment first.** Elbow pain isn't always tennis elbow — the neck, nerves, and other elbow structures can mimic it. A [physiotherapy](/services/physiotherapy) assessment confirms what's driving your pain before anything is prescribed.",
          "**Load management.** Identifying which daily tasks are spiking the tendon and adjusting how you grip, lift, and work — often small technique and setup changes rather than stopping work altogether.",
          "**Progressive strengthening.** A staged program for the wrist extensors and grip, progressing from isometric holds to heavier resistance as the tendon adapts. This is the engine of recovery.",
          "**Symptom-relief adjuncts.** Manual therapy, bracing (a counterforce strap can make work tolerable), and [massage therapy](/services/massage-therapy) for the surrounding forearm muscles can reduce symptoms while the strengthening does the long-term work.",
          "**Return-to-activity planning.** For athletes and physical jobs, a graded return guided by our [sports injury rehabilitation](/services/sports-injury-rehabilitation) approach helps prevent the re-flare cycle.",
        ],
      },
      {
        kind: "h2",
        text: "How long does it take to heal?",
      },
      {
        kind: "p",
        text: "Tendinopathy recovery is measured in weeks to months, not days. Many people notice meaningful improvement within 6–12 weeks of consistent rehab, though longstanding cases can take longer. The pattern matters more than the pace: gradually more capacity, gradually less irritability. Flare-ups along the way are common and manageable — they're a cue to adjust load, not evidence the plan has failed.",
      },
      {
        kind: "h2",
        text: "When to get it assessed",
      },
      {
        kind: "p",
        text: "If outer-elbow pain has lingered more than a couple of weeks, is affecting your grip at work, or keeps returning every time you get busy, an assessment is worth it — earlier care usually means a shorter road. You don't need a physician referral for physiotherapy in Alberta (see [our referral guide](/resources/referrals-in-alberta)), most extended health plans are billed directly, and appointments are available at all AIM locations across Edmonton and St. Paul. Book an assessment and start with answers, not guesswork.",
      },
    ],
  },
  {
    slug: "plantar-fasciitis-treatment",
    title: "Plantar Fasciitis: Causes and How Physiotherapy Treats It",
    description: "Plantar fasciitis treatment works best when it targets load, not just pain. What causes that first-step heel pain, what actually helps, and when to get assessed in Edmonton.",
    category: "Physiotherapy",
    tags: [
      "plantar fasciitis",
      "heel pain",
      "foot pain",
      "tendinopathy",
      "physiotherapy",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-08-13",
    lastUpdated: "2026-08-13",
    readingMinutes: 7,
    relatedConditions: [
      "sports-injuries",
    ],
    relatedServices: [
      "physiotherapy",
      "sports-injury-rehabilitation",
      "massage-therapy",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "Plantar fasciitis treatment is mostly about **load management plus progressive strengthening** — not rest alone, and rarely surgery. The classic sign is sharp heel pain with your first few steps in the morning or after sitting, easing as you move and often returning later in the day. Most people improve with a structured plan, though it commonly takes several months rather than several weeks. This article explains what's happening in the tissue, what tends to help, and when it's worth getting assessed.",
      },
      {
        kind: "h2",
        text: "What plantar fasciitis actually is",
      },
      {
        kind: "p",
        text: "The plantar fascia is a thick band of connective tissue running from the heel bone to the base of the toes. It acts like a spring and a tension cable, helping the arch store and return energy each step. When the demand placed on it outpaces its capacity to adapt, the tissue near the heel attachment becomes irritated and sensitive.",
      },
      {
        kind: "p",
        text: "Despite the \"-itis\" in the name, the tissue changes seen in longer-standing cases look more like a **degenerative tendinopathy** than a classic inflammatory condition — which is part of why anti-inflammatory measures alone often don't resolve it. Clinicians increasingly use the term *plantar heel pain* or *plantar fasciopathy* for this reason.",
      },
      {
        kind: "h2",
        text: "Why it happens",
      },
      {
        kind: "p",
        text: "It's usually a load problem, not a structural flaw. Common contributors we see:",
      },
      {
        kind: "ul",
        items: [
          "**A sudden jump in load** — a new running program, a return to sport after a layoff, a job change that adds hours on your feet.",
          "**Prolonged standing or walking on hard surfaces**, especially in unsupportive footwear.",
          "**Limited ankle dorsiflexion or calf tightness**, which increases tension through the fascia at push-off.",
          "**Reduced foot and calf strength**, so the tissue absorbs load the muscles should be sharing.",
          "**Body-weight changes** and reduced overall activity tolerance.",
          "**Footwear that's worn out** or a rapid switch to a very different shoe or drop height.",
        ],
      },
      {
        kind: "p",
        text: "Heel spurs show up on imaging in plenty of people with no pain at all, so a spur on an X-ray doesn't by itself explain symptoms or change the plan much.",
      },
      {
        kind: "h2",
        text: "How physiotherapy treats plantar fasciitis",
      },
      {
        kind: "p",
        text: "A physiotherapy plan for plantar heel pain generally works on four fronts at once:",
      },
      {
        kind: "ol",
        items: [
          "**Settle the irritation.** Temporarily reduce the aggravating load — not stopping entirely, but dialling volume and surface back to a level the tissue tolerates. Short-term footwear changes, heel cushioning, or taping can offload the area while you rebuild.",
          "**Load the tissue deliberately.** Progressive, slow, heavy calf and foot-intrinsic strengthening is the core of modern care. Heel raises performed with the toes extended over a rolled towel (a \"high-load\" variation) are a common starting point, progressed by adding weight rather than repetitions.",
          "**Restore what's limiting you.** Calf and ankle mobility work where dorsiflexion is restricted; hip and knee strength where the whole limb is offloading poorly; soft-tissue work and [massage therapy](/services/massage-therapy) as an adjunct when tightness is limiting your ability to train.",
          "**Rebuild capacity for your actual goal.** Walking tolerance, standing shifts, or a graded return to running — the endpoint drives the last phase of the plan. Our [sports injury rehabilitation](/services/sports-injury-rehabilitation) programs handle the return-to-running side of this.",
        ],
      },
      {
        kind: "p",
        text: "Orthotics can help some people in the short term by changing how load is distributed, but they work best alongside strengthening rather than instead of it.",
      },
      {
        kind: "h2",
        text: "How long does it take?",
      },
      {
        kind: "p",
        text: "Honest answer: often longer than people expect. Many cases improve meaningfully over **3 to 6 months** with consistent loading, and some resolve faster. Recovery is rarely linear — good weeks and flare weeks are normal, and a flare doesn't mean you've undone progress. What most reliably slows things down is stopping the strengthening work as soon as the pain eases.",
      },
      {
        kind: "h2",
        text: "When to get it assessed",
      },
      {
        kind: "ul",
        items: [
          "Heel pain that hasn't improved after **4–6 weeks** of self-management.",
          "Pain that's changing your gait, or starting to bother your knee, hip, or back.",
          "**Numbness, tingling, or burning** in the foot — that points more toward a nerve involvement than the fascia.",
          "Heel pain after a specific traumatic event, or pain that's severe at rest and at night.",
          "You're training for something with a fixed date and need a plan that doesn't cost you the whole season.",
        ],
      },
      {
        kind: "h2",
        text: "Common questions about plantar fasciitis",
      },
      {
        kind: "ul",
        items: [
          "**Should I stretch or strengthen?** Both, but strengthening does the heavier lifting. Plantar-fascia-specific stretching can help with morning symptoms; progressive calf and foot loading is what builds tolerance.",
          "**Is walking bad for it?** Not inherently. Walking within a tolerable dose is usually part of the plan — it's the sudden spikes in volume that provoke symptoms.",
          "**Do I need a referral to see a physiotherapist in Alberta?** No. You can book an assessment directly. See [Do you need a referral for physiotherapy in Alberta?](/resources/referrals-in-alberta) for how coverage and referrals actually interact.",
          "**Will I need imaging?** Usually not. The history and a hands-on assessment are typically enough; imaging is reserved for cases that don't behave as expected.",
          "**Does it come back?** It can, most often when load ramps up again quickly. Keeping a maintenance dose of calf and foot strengthening is the most practical way to reduce that risk.",
        ],
      },
      {
        kind: "hr",
      },
      {
        kind: "h2",
        text: "Getting assessed in Edmonton",
      },
      {
        kind: "p",
        text: "If heel pain is dictating how you start your morning or how far you'll walk, an assessment can identify what's driving the load problem and give you a plan with actual progressions in it. AIM offers [physiotherapy](/services/physiotherapy) across our Edmonton and St. Paul clinics, with direct billing to most extended health plans. [Find a location](/locations) or book an assessment to get started.",
      },
    ],
  },
  {
    slug: "ankle-sprain-rehab",
    title: "Ankle Sprain Recovery: Why Rehab Matters More Than Rest",
    description: "Ankle sprain recovery is where most people stop too early — and why re-spraining is so common. What the healing stages look like, what rehab should include, and when to get assessed in Edmonton.",
    category: "Sports Injury",
    tags: [
      "ankle sprain",
      "ankle injury",
      "sports injury",
      "rehabilitation",
      "physiotherapy",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-08-27",
    lastUpdated: "2026-08-27",
    readingMinutes: 7,
    relatedConditions: [
      "sports-injuries",
    ],
    relatedServices: [
      "sports-injury-rehabilitation",
      "physiotherapy",
      "massage-therapy",
    ],
    body: [
      {
        kind: "h2",
        text: "The short answer",
      },
      {
        kind: "p",
        text: "**Ankle sprain recovery** usually feels finished long before it actually is. The swelling settles, walking stops hurting, and the ankle gets treated as healed — but the strength, balance and confidence that protect the joint take considerably longer to come back. That mismatch is one reason a previous ankle sprain is among the strongest known risk factors for spraining the same ankle again. Structured rehab is what closes the gap.",
      },
      {
        kind: "h2",
        text: "What actually happens when you roll an ankle",
      },
      {
        kind: "p",
        text: "The classic mechanism is an inversion sprain — the foot rolls inward under you, stressing the ligaments on the outside of the ankle. Most commonly affected is the anterior talofibular ligament (ATFL). Sprains are usually described in grades: a mild stretch with minimal instability, a partial tear with more swelling and difficulty weight-bearing, or a complete tear with marked instability. Grading is a clinical judgement, not something you can reliably self-assess.",
      },
      {
        kind: "p",
        text: "Less common but important: a **high ankle sprain**, which involves the ligaments joining the two shin bones above the joint. These tend to be more painful with push-off and rotation, and generally take longer to recover than a standard lateral sprain. If pain sits above the ankle rather than below the bony bump, that's worth mentioning at your assessment.",
      },
      {
        kind: "h2",
        text: "Should you get it x-rayed?",
      },
      {
        kind: "p",
        text: "Not every ankle sprain needs imaging. Clinicians commonly use the Ottawa Ankle Rules — a validated screening tool — to decide whether an x-ray is warranted, based on where the bony tenderness sits and whether you can bear weight. Seek prompt medical assessment if you can't put weight through the foot at all, if there's an obvious deformity, if the ankle looks clearly out of shape, or if there's numbness in the foot.",
      },
      {
        kind: "h2",
        text: "The rehab stages",
      },
      {
        kind: "p",
        text: "Timelines vary a lot with sprain severity, your sport, and your general health — so treat these as typical ranges rather than a schedule you're behind on.",
      },
      {
        kind: "ol",
        items: [
          "**Early days (roughly the first week).** Protect the joint, manage swelling, and start gentle pain-free movement. Prolonged complete rest is generally not recommended for simple sprains — early, controlled motion tends to help rather than hurt.",
          "**Restoring motion (weeks 1–3).** Getting the ankle bending upward (dorsiflexion) again is a priority. Losing that range is a common cause of lingering stiffness and altered walking or squatting mechanics.",
          "**Strength (weeks 2–6+).** Calf raises, resisted work for the muscles on the outside of the ankle, and progressive loading. Calf strength is often noticeably behind on the injured side and is easy to overlook.",
          "**Balance and proprioception (weeks 2–8+).** Single-leg balance work, progressing to unstable surfaces and eyes-closed variations. This is the piece most often skipped — and it targets exactly the control that failed when the ankle rolled.",
          "**Return to sport (weeks 6–12+, sometimes longer).** Hopping, cutting, landing and sport-specific drills, built up gradually. Clearance should be based on what the ankle can actually do, not just how it feels.",
        ],
      },
      {
        kind: "h2",
        text: "Why re-spraining is so common",
      },
      {
        kind: "p",
        text: "After a sprain, two things tend to lag behind pain relief: mechanical stability from the healing ligament, and the nervous system's ability to sense and correct ankle position quickly. If you return to sport when the pain has gone but the balance work never happened, the ankle can be structurally healed and still poorly protected. Repeated sprains can progress to chronic ankle instability — recurring giving-way, ongoing swelling, and reduced confidence on uneven ground.",
      },
      {
        kind: "p",
        text: "This matters in Edmonton, where a lot of ankles get rolled on icy sidewalks in winter and on trail runs and slo-pitch fields in summer. The pattern is the same either way: it settles, you get back to it, and it happens again.",
      },
      {
        kind: "h2",
        text: "What physiotherapy adds",
      },
      {
        kind: "ul",
        items: [
          "A clinical assessment to grade the sprain, screen for fracture risk, and check whether a high ankle sprain or other structure is involved.",
          "A staged loading plan so you're progressing at the right rate rather than guessing.",
          "Hands-on work and range-of-motion techniques to restore dorsiflexion.",
          "Balance and proprioceptive retraining — the part most home recoveries miss.",
          "Objective return-to-sport testing, so clearance is based on measured hop, strength and balance performance rather than how the ankle feels on a good day. See [sports injury rehabilitation](/services/sports-injury-rehabilitation) for how that testing works.",
          "Guidance on bracing or taping, which some people find useful during the return-to-sport window.",
        ],
      },
      {
        kind: "h2",
        text: "Common questions",
      },
      {
        kind: "h3",
        text: "How long does an ankle sprain take to heal?",
      },
      {
        kind: "p",
        text: "A mild sprain often settles enough for daily activity within a couple of weeks, while a more significant sprain can take several months to return to full sport. Feeling better is not the same as being ready — strength and balance typically trail pain relief by weeks.",
      },
      {
        kind: "h3",
        text: "Should I walk on it?",
      },
      {
        kind: "p",
        text: "For most simple sprains, moving within comfortable limits is generally encouraged over strict rest. If you can't bear weight at all, get assessed before pushing through.",
      },
      {
        kind: "h3",
        text: "Do I need a referral to see a physiotherapist in Alberta?",
      },
      {
        kind: "p",
        text: "No referral is required to book physiotherapy in Alberta, though some insurance plans ask for one before reimbursing. See [Do You Need a Referral for Physiotherapy in Alberta?](/resources/referrals-in-alberta) for the details.",
      },
      {
        kind: "h3",
        text: "Is it still worth starting rehab on an old sprain?",
      },
      {
        kind: "p",
        text: "Often yes. If an ankle sprained months or years ago still feels unreliable on uneven ground, strength and balance deficits are frequently still present and still trainable.",
      },
      {
        kind: "hr",
      },
      {
        kind: "p",
        text: "If your ankle still feels unsteady, keeps swelling, or has rolled more than once, an assessment can identify what's lagging and what to load. Book at any AIM clinic — see [our Edmonton and area locations](/locations) or read more about [sports injury rehabilitation](/services/sports-injury-rehabilitation) and [physiotherapy](/services/physiotherapy) at AIM. This article is educational and isn't a substitute for an individual assessment.",
      },
    ],
  },
  {
    slug: "massage-vs-physio",
    title: "Massage Therapy vs Physiotherapy: Which Do You Need?",
    description:
      "Massage therapy vs physiotherapy: how they differ, what each is best suited to, and how to decide which to book first in Edmonton — or whether combining them makes sense.",
    category: "Patient Information",
    tags: [
      "massage vs physiotherapy",
      "massage therapy",
      "physiotherapy",
      "which therapist",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-10-08",
    lastUpdated: "2026-10-08",
    readingMinutes: 5,
    relatedConditions: ["back-pain", "neck-pain"],
    relatedServices: ["massage-therapy", "physiotherapy", "chiropractic-care"],
    body: [
      { kind: "h2", text: "The short answer" },
      {
        kind: "p",
        text: "When people compare massage therapy vs physiotherapy, they are usually asking one question: will hands-on soft-tissue work be enough, or do I need someone to work out why this keeps happening? In general, massage therapy focuses on soft-tissue comfort — muscle tension, tightness and relaxation — while physiotherapy assesses how you move, identifies what is driving a problem, and builds a plan around exercise, education and hands-on care. Many people benefit from both, and neither is a \"better\" choice in every situation.",
      },
      { kind: "h2", text: "How massage therapy and physiotherapy differ" },
      {
        kind: "ul",
        items: [
          "**Massage therapy** is primarily hands-on. The aim is usually to ease muscle tension, support comfort and relaxation, and help you tolerate activity while you recover.",
          "**Physiotherapy** starts with an assessment of your joints, muscles, nerves and movement patterns. Treatment typically combines manual therapy with progressive exercise, load management and advice, so the underlying cause is addressed rather than only the symptoms.",
          "**Scope:** physiotherapists in Alberta are regulated health professionals who can assess and work with a wide range of injuries and conditions. A massage session is more focused on soft tissue and symptom relief.",
        ],
      },
      { kind: "h2", text: "When massage therapy is a good first choice" },
      {
        kind: "p",
        text: "Massage is often a reasonable place to start when the main issue is muscular tightness or stress-related tension — for example, a stiff neck and shoulders after long days at a desk, tension-type headaches, or soreness after a heavy training block. If you are otherwise well and simply need relief, [massage therapy](/services/massage-therapy) may be all you need.",
      },
      { kind: "h2", text: "When physiotherapy is a good first choice" },
      {
        kind: "ul",
        items: [
          "A new injury (a sprain, strain or a sudden onset of pain) where you are unsure what is injured.",
          "Pain that keeps coming back, or that has lasted more than a few weeks.",
          "Pain that travels into an arm or leg, or comes with numbness or tingling.",
          "Recovery after surgery, or a return to sport after injury.",
          "Pain from a motor vehicle accident or workplace injury, where an assessment and documentation are often needed.",
        ],
      },
      {
        kind: "p",
        text: "An assessment gives you a working explanation of what is going on and a plan for what to do next. You can read more about what that looks like in [your first appointment checklist](/resources/first-appointment-checklist) or explore [physiotherapy at AIM](/services/physiotherapy).",
      },
      { kind: "h2", text: "Do you need a doctor's referral for either?" },
      {
        kind: "p",
        text: "In Alberta you can generally book physiotherapy or massage therapy directly. Some extended health plans ask for a referral before they reimburse — that is an insurer rule rather than a clinical one. See [Do You Need a Referral for Physiotherapy in Alberta?](/resources/referrals-in-alberta) for how to check your plan.",
      },
      { kind: "h2", text: "Combining massage and physiotherapy" },
      {
        kind: "p",
        text: "The two work well together when they share a goal. A common pattern is physiotherapy to assess, treat and build a strengthening plan, with massage added to help manage muscle tension while you load the area again. Treatment frequency should be set by your goal, not by habit — and it helps when your clinicians communicate. At AIM, [massage therapy](/services/massage-therapy) and physiotherapy are delivered under one roof so your plan stays coordinated. See also [Massage Therapy as Part of Recovery](/resources/massage-for-recovery).",
      },
      { kind: "h2", text: "A simple way to decide" },
      {
        kind: "ol",
        items: [
          "Do you know what the problem is, and is it mostly muscle tightness? Massage may be enough.",
          "Is it new, recurring, worsening, or limiting work or sport? Start with a physiotherapy assessment.",
          "Not sure? Book an assessment — it can tell you whether hands-on care alone is appropriate.",
        ],
      },
      { kind: "h2", text: "When to seek prompt medical care" },
      {
        kind: "p",
        text: "Sudden severe pain after a fall or accident, loss of bladder or bowel control, progressive weakness, fever with back pain, or chest pain are reasons to seek urgent medical attention rather than book a routine appointment.",
      },
      { kind: "h2", text: "Book an assessment in Edmonton" },
      {
        kind: "p",
        text: "If you are weighing your options, [find an AIM location](/locations) near you and book an assessment — we will help you work out the right starting point. This article is educational and is not a substitute for an individual assessment. Related reading: [neck pain](/conditions/neck-pain) and [back pain](/conditions/back-pain).",
      },
    ],
  },
  {
    slug: "chiropractor-vs-physiotherapist",
    title: "Chiropractor vs Physiotherapist: What's the Difference?",
    description:
      "Chiropractor vs physiotherapist in Alberta: how the two professions differ, where they overlap, and how to decide which to see first for back, neck or joint pain in Edmonton.",
    category: "Patient Information",
    tags: [
      "chiropractor vs physiotherapist",
      "chiropractic care",
      "physiotherapy",
      "which practitioner",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-10-15",
    lastUpdated: "2026-10-15",
    readingMinutes: 5,
    relatedConditions: ["back-pain", "neck-pain"],
    relatedServices: ["chiropractic-care", "physiotherapy", "massage-therapy"],
    body: [
      { kind: "h2", text: "The short answer" },
      {
        kind: "p",
        text: "If you are weighing a chiropractor vs a physiotherapist for back, neck or joint pain, the honest answer is that both are regulated health professionals in Alberta, their work overlaps, and the right choice depends on your problem and your preferences. In general, chiropractic care is centred on the spine and joints and often uses hands-on joint techniques, while physiotherapy is centred on movement and function and usually builds a plan around exercise, education and graded return to activity, with manual therapy as one part of it.",
      },
      { kind: "h2", text: "How the two professions are set up" },
      {
        kind: "ul",
        items: [
          "**Chiropractors** are regulated in Alberta by the Alberta College of Chiropractors. Care commonly focuses on the spine and joints, and often includes joint manipulation or mobilization, soft-tissue work and advice.",
          "**Physiotherapists** are regulated by the College of Physiotherapists of Alberta. Assessment looks at joints, muscles, nerves and movement patterns, and treatment typically combines manual therapy, progressive exercise, load management and education.",
          "**Both** can assess a new problem, explain what is likely going on, and tell you when something needs a physician rather than a treatment plan.",
        ],
      },
      { kind: "h2", text: "Where chiropractic care is often a good fit" },
      {
        kind: "p",
        text: "Many people choose chiropractic care when pain feels joint-related and stiff, such as a locked-feeling low back or a tight, restricted neck, and when they would like a hands-on approach to start. Joint techniques may help some people feel looser and move more comfortably, which can make it easier to stay active. Response varies from person to person, and a good practitioner will review your progress after a few visits rather than continuing indefinitely.",
      },
      { kind: "h2", text: "Where physiotherapy is often a good fit" },
      {
        kind: "p",
        text: "Physiotherapy tends to suit problems where the question is not only \"what hurts\" but \"why does this keep happening\": recurring strains, tendon problems, post-surgical recovery, sports injuries, balance or dizziness issues, and pain that changes with load or activity. Because a large part of care is progressive exercise, a physiotherapist will usually give you a plan to continue between visits. Some physiotherapists also use joint mobilization and manipulation within their training, so the two professions are not mutually exclusive.",
      },
      { kind: "h2", text: "Does the chiropractor vs physiotherapist choice affect cost or referrals?" },
      {
        kind: "p",
        text: "In Alberta you generally do not need a physician referral to see either a physiotherapist or a chiropractor, although some insurers, WCB claims and motor vehicle accident claims have their own paperwork. Our guide to [referrals for physiotherapy in Alberta](/resources/referrals-in-alberta) covers when a referral matters. Coverage differs between plans, and many extended health plans list chiropractic and physiotherapy as separate benefits with separate annual limits, so check your plan before you book. See [direct billing](/services/direct-billing) for how claims can be handled at the clinic.",
      },
      { kind: "h2", text: "How to decide which to see first" },
      {
        kind: "ol",
        items: [
          "**Recent, clear-cut stiffness or a \"locked\" joint:** chiropractic care is a reasonable first stop.",
          "**Recurring problem, sports injury, post-surgical recovery or a long-standing ache:** physiotherapy is often the better starting point because of the emphasis on exercise and load.",
          "**Not sure:** book whichever is easier to access. A good assessment should tell you whether you are in the right place, and a collaborative clinic can redirect you.",
          "**You have a preference for hands-on versus exercise-led care:** say so at the first visit; it genuinely shapes the plan.",
        ],
      },
      { kind: "h2", text: "Can you combine them?" },
      {
        kind: "p",
        text: "Yes. Many people use hands-on joint care to settle symptoms while a physiotherapy plan builds strength and movement control, and some add [massage therapy](/services/massage-therapy) for muscle tension. The key is a shared goal and a clear review point, so you are not simply stacking appointments. At AIM, [chiropractic care](/services/chiropractic-care) and [physiotherapy](/services/physiotherapy) are offered side by side across our Edmonton and area clinics, which makes coordinating care easier.",
      },
      { kind: "h2", text: "When to see a physician first" },
      {
        kind: "ul",
        items: [
          "Pain after significant trauma such as a fall or car accident",
          "New numbness, weakness, or loss of bowel or bladder control",
          "Unexplained fever, weight loss, or pain that is constant and worse at night",
          "Symptoms that are rapidly worsening",
        ],
      },
      { kind: "hr" },
      {
        kind: "p",
        text: "Not sure where to start? [Book an assessment](/book) or [find your nearest clinic](/locations) and our team will help you choose a sensible first step. This article is educational and is not a substitute for an individual assessment.",
      },
    ],
  },
  {
    slug: "how-many-physio-sessions",
    title: "How Many Physiotherapy Sessions Will I Need?",
    description:
      "How many physiotherapy sessions will you need? What shapes the answer, typical ranges by problem, how progress is reviewed, and what to expect at AIM in Edmonton and Alberta.",
    category: "Patient Information",
    tags: [
      "how many physiotherapy sessions",
      "physiotherapy treatment plan",
      "physio visits",
      "recovery timeline",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-10-29",
    lastUpdated: "2026-10-29",
    readingMinutes: 5,
    relatedConditions: ["back-pain", "knee-pain", "shoulder-pain"],
    relatedServices: ["physiotherapy", "direct-billing", "post-surgical-rehabilitation"],
    body: [
      { kind: "h2", text: "The short answer" },
      {
        kind: "p",
        text: "People often ask how many physiotherapy sessions they will need before they book, and the honest answer is: it depends. A simple, recent strain may settle in a handful of visits, while a long-standing problem, a surgery or a complex injury can take several weeks to months of structured care. A good physiotherapist will give you a working estimate after your first assessment and revisit it as you progress, rather than quoting a fixed number up front.",
      },
      { kind: "h2", text: "What shapes how many sessions you need" },
      {
        kind: "ul",
        items: [
          "**How long the problem has been there.** Recent, uncomplicated injuries generally respond faster than pain that has built up over months or years.",
          "**The type of problem.** A mild muscle strain, a tendon problem, a post-surgical recovery and a concussion each follow a different course.",
          "**Your goals.** Walking comfortably, returning to a recreational league, and getting back to heavy physical work ask different things of your body.",
          "**What you do between visits.** Much of physiotherapy is exercise and load management you carry out on your own, so consistency matters as much as the number of appointments.",
          "**Other health factors.** General health, sleep, stress and other conditions can all influence recovery speed.",
          "**Funding and coverage rules.** Some insurers, including auto and workers' compensation plans, set their own treatment frameworks. See our guides on [MVA physiotherapy in Alberta](/resources/mva-physio-claim-guide-alberta) and [WCB physiotherapy](/resources/wcb-physio).",
        ],
      },
      { kind: "h2", text: "Rough ranges, not promises" },
      {
        kind: "p",
        text: "These are general illustrations only, not guarantees, and your own plan may be shorter or longer.",
      },
      {
        kind: "ul",
        items: [
          "**Minor, recent strains or sprains:** often a small number of visits over a few weeks, supported by a home program.",
          "**Persistent back, neck or shoulder pain:** commonly a course of visits spread over several weeks, with visits tapering as you become more independent. See [when to see a physio for back pain](/resources/when-to-see-a-physio-for-back-pain).",
          "**Tendon and overuse problems:** these often need patient, gradual loading, so rehab can run for a number of weeks to a few months.",
          "**After surgery:** care usually follows a surgeon's protocol and can span months. See [physiotherapy after surgery](/resources/physio-after-surgery).",
        ],
      },
      { kind: "h2", text: "How your physiotherapist decides when you are done" },
      {
        kind: "p",
        text: "Sessions are not meant to continue indefinitely. A well-run plan uses clear checkpoints: a baseline at your first visit, a reassessment after the first few visits, and agreed goals such as pain levels, range of motion, strength, or a specific activity you want back. If you are improving, visits usually space out. If you are not improving as expected, your physiotherapist should change the approach or refer you back to your physician, not simply add more appointments.",
      },
      { kind: "h2", text: "Signs your plan is working" },
      {
        kind: "ol",
        items: [
          "You understand what is going on and why each exercise is in your program.",
          "Everyday tasks, sleep or work are getting gradually easier, even if progress is uneven.",
          "You are building confidence to move and need less hands-on help over time.",
          "Your physiotherapist reviews goals with you and adjusts the plan as you go.",
        ],
      },
      { kind: "h2", text: "Getting the most out of each visit" },
      {
        kind: "ul",
        items: [
          "Do the home program as prescribed, and tell your physiotherapist honestly what is and is not realistic.",
          "Bring questions and note what flares symptoms up or settles them.",
          "Share your real goals, including the sport, job or hobby you want to return to.",
          "Ask what a reasonable number of visits looks like for you and when you will review it together.",
        ],
      },
      { kind: "h2", text: "Cost, coverage and Alberta specifics" },
      {
        kind: "p",
        text: "In Alberta you do not need a physician referral to see a physiotherapist for most private care (see [do you need a referral](/resources/referrals-in-alberta)), though some insurers may ask for one. Many extended health plans cover a set number of visits per year, so it helps to check your plan's limits early. AIM can [direct bill](/services/direct-billing) where your insurer allows it. For a cost overview see [how much physiotherapy costs in Alberta](/resources/physiotherapy-cost-alberta-insurance).",
      },
      { kind: "hr" },
      {
        kind: "p",
        text: "This article is general education, not a diagnosis or treatment advice for your situation. If you are in Edmonton or elsewhere in Alberta and want a realistic plan, [book an assessment](/book) or [find a location](/locations) near you. Learn more about our [physiotherapy services](/services/physiotherapy).",
      },
    ],
  },
  {
    slug: "snow-shovelling-back-pain-prevention",
    title: "Snow Shovelling and Back Pain: How to Protect Your Back This Winter",
    description:
      "Snow shovelling back pain is common in Edmonton winters. Practical technique, pacing and warm-up tips, what to do if your back flares up, and when to see a physiotherapist in Alberta.",
    category: "Back Pain",
    tags: [
      "snow shovelling back pain",
      "winter back pain",
      "lifting technique",
      "low back pain",
      "edmonton",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-11-12",
    lastUpdated: "2026-11-12",
    readingMinutes: 5,
    relatedConditions: ["back-pain", "sciatica", "shoulder-pain"],
    relatedServices: ["physiotherapy", "chronic-pain-rehabilitation"],
    body: [
      {
        kind: "p",
        text: "In Edmonton and across Alberta, the first heavy snowfall tends to bring a wave of sore backs. **Snow shovelling back pain** usually isn't caused by one dramatic moment — it's the combination of cold muscles, heavy wet snow, repeated bending and twisting, and doing a whole driveway in one go after months of not doing anything similar. The good news: a few changes to how you prepare, lift and pace yourself make a real difference.",
      },
      { kind: "h2", text: "Why snow shovelling causes back pain" },
      {
        kind: "p",
        text: "Shovelling is a repetitive lifting task done in a bent-forward position, often while twisting to throw the load. Your back can handle bending and lifting well — what tends to overload it is **volume and speed without preparation**:",
      },
      {
        kind: "ul",
        items: [
          "**Load:** wet, packed snow is much heavier than fresh powder, and a full shovel held out at arm's length increases the strain on your back and shoulders.",
          "**Twisting under load:** tossing snow over your shoulder combines bending, twisting and lifting at once.",
          "**Sudden volume:** most people go from zero shovelling to 30–60 minutes of it overnight.",
          "**Cold and stiffness:** heading out first thing in the morning, without warming up, on slippery footing.",
        ],
      },
      { kind: "h2", text: "How to shovel snow without hurting your back" },
      {
        kind: "ol",
        items: [
          "**Warm up for 5 minutes.** Walk around the house or on the spot, do some gentle hip hinges, squats and arm swings. Warm tissue tolerates load better.",
          "**Push, don't lift, when you can.** A wide pusher-style shovel moves snow to the edge of the driveway without lifting it at all.",
          "**Take smaller loads.** A half-full shovel, lifted more often, is easier on your back than a full one.",
          "**Keep the load close.** Hold the shovel with your hands spread apart and the blade close to your body.",
          "**Hinge from the hips and bend your knees.** Let your legs do the work; keep your chest up rather than rounding over.",
          "**Turn your feet, not your back.** Step and pivot toward where you're throwing the snow instead of twisting through your spine. Avoid tossing snow over your shoulder.",
          "**Pace yourself.** Take a short break every 10–15 minutes, and after a big storm, consider clearing in two or three shorter sessions rather than one long one.",
          "**Watch your footing.** Wear boots with good grip and spread ice melt or grit — slips on ice cause their own share of back, wrist and shoulder injuries.",
        ],
      },
      {
        kind: "p",
        text: "Shovelling is also hard work for your heart. If you have a heart condition, high blood pressure or haven't been active in a while, check with your doctor before heavy shovelling. **Stop immediately and call 911 for chest pain, pressure or unusual shortness of breath.**",
      },
      { kind: "h2", text: "Get your back ready before the snow flies" },
      {
        kind: "p",
        text: "Backs that are regularly asked to bend, lift and carry cope better with a snowy morning. A few sessions a week of simple strength work — squats or sit-to-stands, hip hinges, glute bridges, carrying groceries or a bag in one hand — helps build capacity in the muscles that shovelling relies on. If you're not sure where to start, a physiotherapist can put together a short program that matches your fitness and history.",
      },
      { kind: "h2", text: "What to do if your back flares up after shovelling" },
      {
        kind: "p",
        text: "Most back strains from shovelling settle on their own within days to a few weeks. Some practical steps:",
      },
      {
        kind: "ul",
        items: [
          "**Keep moving gently.** Short walks and normal day-to-day activity, within comfort, usually help more than staying in bed.",
          "**Use heat or cold** for comfort — whichever feels better for you.",
          "**Change positions often** rather than sitting or lying still for long periods.",
          "**Ease back into shovelling** — ask for help, or use a pusher, while your back settles.",
        ],
      },
      {
        kind: "p",
        text: "Our article on [when to see a physio for back pain](/resources/when-to-see-a-physio-for-back-pain) covers this in more detail. If pain is travelling down your leg, you may also find our page on [sciatica](/conditions/sciatica) useful.",
      },
      { kind: "h2", text: "When to get your back checked" },
      {
        kind: "p",
        text: "Book an assessment if your pain isn't improving after a week or two, keeps coming back every time it snows, is stopping you from working or sleeping, or comes with pain, pins and needles or numbness down a leg. A physiotherapist will assess how your back is moving, look for what's driving the flare-ups, and build a plan to get you back to normal activity — including shovelling.",
      },
      {
        kind: "p",
        text: "**Seek emergency care right away** if back pain comes with numbness around the groin or inner thighs, new difficulty controlling your bladder or bowels, progressive weakness in your legs, or follows a significant fall or trauma.",
      },
      { kind: "h2", text: "Snow shovelling and back pain: quick FAQ" },
      { kind: "h3", text: "Is it better to shovel a little at a time?" },
      {
        kind: "p",
        text: "Usually, yes. Clearing a few times during a long snowfall means lighter loads and shorter sessions, which is easier on your back than one big session at the end.",
      },
      { kind: "h3", text: "Should I wear a back brace to shovel?" },
      {
        kind: "p",
        text: "For most people, technique, pacing and lighter loads matter more than a brace. If you've been advised to use one for a specific condition, follow that advice.",
      },
      { kind: "h3", text: "Can I shovel with existing back pain?" },
      {
        kind: "p",
        text: "Often you can, with lighter loads, more breaks and a pusher-style shovel. If shovelling consistently makes your pain worse for more than a day afterward, it's worth getting assessed.",
      },
      { kind: "hr" },
      {
        kind: "p",
        text: "Sore back after the first big snowfall in Edmonton? [Book an assessment](/book) or [find a location](/locations) near you. Learn more about how we treat [back pain](/conditions/back-pain) with [physiotherapy](/services/physiotherapy).",
      },
    ],
  },
  {
    slug: "winter-slips-and-falls-injuries-edmonton",
    title: "Winter Slips and Falls in Edmonton: How to Prevent Injury and Recover Well",
    description:
      "Icy sidewalks make winter slips and falls a common cause of injury in Edmonton. How to lower your risk, what to do right after a fall, common fall injuries, and when physiotherapy helps.",
    category: "Injury Prevention",
    tags: [
      "winter slips and falls",
      "ice fall injury",
      "winter injury prevention edmonton",
      "fall recovery",
      "physiotherapy",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-11-26",
    lastUpdated: "2026-11-26",
    readingMinutes: 6,
    relatedConditions: ["back-pain", "concussion", "hip-pain", "shoulder-pain"],
    relatedServices: ["physiotherapy", "concussion-rehabilitation", "post-surgical-rehabilitation"],
    body: [
      {
        kind: "p",
        text: "Freeze-thaw cycles, packed snow and black ice make **winter slips and falls** one of the most common ways people in Edmonton and across Alberta get hurt between November and March. Most falls end with nothing worse than a bruise and a bruised ego — but some lead to wrist, shoulder, tailbone, back or head injuries that deserve proper attention. This guide covers how to lower your risk this winter, what to do in the first minutes and days after a fall, and when it's worth seeing a physiotherapist.",
      },
      { kind: "h2", text: "Winter injury prevention in Edmonton: lowering your risk of falling" },
      {
        kind: "p",
        text: "You can't control the weather, but a few habits make a real difference on icy days:",
      },
      {
        kind: "ul",
        items: [
          "**Wear footwear with grip.** Boots with a deep, soft rubber tread hold better than smooth or hard soles. Slip-on ice cleats or grips add traction on sidewalks and parking lots (take them off before walking on smooth indoor floors).",
          "**Walk like a penguin.** On ice, shorten your stride, keep your feet a little wider apart, point your toes slightly out, bend your knees a bit and keep your weight over your front foot. Go slower than feels necessary.",
          "**Keep your hands free.** Use a backpack instead of carrying bags, and keep hands out of your pockets so you can balance — and catch yourself — if you need to.",
          "**Watch the transition zones.** Car doors, curbs, building entrances, stairs and the bottom of driveways are where many falls happen. Hold a railing or the car frame when getting in and out.",
          "**Clear and grit your own space.** Shovel early before snow packs into ice, and spread ice melt, sand or grit on steps and walkways. When you shovel, take smaller loads, push rather than lift where you can, and pivot your feet instead of twisting your back.",
          "**Light the way.** Short winter days mean many falls happen in the dark. A headlamp or phone light helps you spot ice on early-morning or evening walks.",
        ],
      },
      {
        kind: "p",
        text: "**Strength and balance matter too.** People with stronger legs and better balance tend to recover from a slip before it becomes a fall. Simple exercises — sit-to-stands from a chair, heel raises, standing on one leg while holding a counter — done a few times a week can help. A physiotherapist can assess your balance and build a program that suits you, which is especially worthwhile for older adults or anyone who has fallen before.",
      },
      { kind: "h2", text: "What to do right after a fall on ice" },
      {
        kind: "ol",
        items: [
          "**Pause before you get up.** Take a breath and check for pain, numbness or anything that feels wrong before moving.",
          "**Get up carefully if you can.** Roll onto your side, come onto your hands and knees, and use something stable to help you stand. If you can't get up, or getting up causes severe pain, stay put and call for help.",
          "**Look after minor bumps simply.** For bruises and mild strains, relative rest, gentle movement as comfort allows, and ice or heat for comfort are reasonable for the first few days.",
          "**Keep an eye on things for the next 24–72 hours.** Some injuries — especially head injuries and some fractures — become more obvious once the initial adrenaline wears off.",
        ],
      },
      { kind: "h3", text: "Get medical care urgently if you notice" },
      {
        kind: "ul",
        items: [
          "You hit your head and have a worsening headache, repeated vomiting, confusion, increasing drowsiness, weakness, or slurred speech — call 911 or go to emergency",
          "Obvious deformity, inability to bear weight, or severe swelling around a wrist, ankle or hip",
          "Numbness, tingling or weakness in the arms or legs, or new loss of bladder or bowel control",
          "Any fall while taking blood thinners, especially if you hit your head",
        ],
      },
      {
        kind: "p",
        text: "If you're unsure whether you need to be seen, Health Link Alberta (811) can help you decide.",
      },
      { kind: "h2", text: "Common winter fall injuries" },
      {
        kind: "ul",
        items: [
          "**Wrist injuries** — from reaching out to break a fall, ranging from sprains to fractures that need imaging and sometimes casting or surgery.",
          "**Shoulder injuries** — strains, rotator cuff injuries or dislocations from landing on an outstretched arm. See our page on [shoulder pain](/conditions/shoulder-pain).",
          "**Tailbone, hip and low back pain** — from landing on your backside or side. Most low back strains settle with time and gentle activity; see [back pain](/conditions/back-pain) and [hip pain](/conditions/hip-pain).",
          "**Knee and ankle sprains** — from a foot sliding out or twisting on uneven ice.",
          "**Concussion** — from the head striking the ground, even without losing consciousness. See [concussion](/conditions/concussion).",
        ],
      },
      { kind: "h2", text: "How physiotherapy helps after a fall" },
      {
        kind: "p",
        text: "Once serious injury has been ruled out — or after a fracture has been treated — physiotherapy focuses on getting you moving confidently again. Depending on the injury, that may include:",
      },
      {
        kind: "ul",
        items: [
          "Restoring range of motion and strength after a wrist, shoulder or ankle injury, including rehab after a cast comes off or after surgery ([post-surgical rehabilitation](/services/post-surgical-rehabilitation))",
          "A graded plan for back, hip or tailbone pain so you can stay active while it settles",
          "Assessment and a stepwise return-to-activity plan after a head injury ([concussion rehabilitation](/services/concussion-rehabilitation))",
          "Balance and strength training to reduce your risk of another fall",
          "Rebuilding confidence — a fear of falling can quietly limit how much people move in winter, which in turn affects strength and balance",
        ],
      },
      { kind: "h2", text: "Frequently asked questions" },
      { kind: "h3", text: "Should I see a physio after a fall even if nothing is broken?" },
      {
        kind: "p",
        text: "Not every fall needs treatment. But if pain, stiffness or weakness isn't clearly improving after a week or two, if you're avoiding normal activities, or if you're worried about falling again, an assessment is worthwhile. You don't need a physician referral to see a physiotherapist in Alberta.",
      },
      { kind: "h3", text: "I fell at work or on a work site. Does that change anything?" },
      {
        kind: "p",
        text: "If you slipped and fell while working, report it to your employer as soon as possible — it may be covered by WCB-Alberta. Our [WCB rehabilitation](/services/wcb-rehabilitation) page explains how physiotherapy works under a WCB claim.",
      },
      { kind: "h3", text: "Will my insurance cover physio after a fall?" },
      {
        kind: "p",
        text: "Many extended health plans include physiotherapy coverage, and AIM offers [direct billing](/services/direct-billing) with many insurers. Check your plan for your annual limit and any requirements.",
      },
      { kind: "hr" },
      {
        kind: "p",
        text: "**Hurt in a fall this winter, or want to work on balance before the ice sets in?** Our physiotherapists can assess what's going on and build a plan that fits your goals. [Book an assessment](/book) or [find an AIM location](/locations) near you in Edmonton and across Alberta.",
      },
    ],
  },
  {
    slug: "hockey-injuries-edmonton",
    title: "Common Hockey Injuries in Edmonton and How Physiotherapy Helps You Recover",
    description:
      "From concussions to groin strains and shoulder separations, a guide to common hockey injuries for Edmonton players: what they feel like, when to stop playing, and how hockey injury physiotherapy gets you back on the ice.",
    category: "Sports Injuries",
    tags: [
      "hockey injury physiotherapy",
      "hockey injuries",
      "edmonton hockey",
      "concussion",
      "groin strain",
      "sports injury rehab",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-12-03",
    lastUpdated: "2026-12-03",
    readingMinutes: 6,
    relatedConditions: ["sports-injuries", "concussion", "hip-pain", "shoulder-pain", "knee-pain"],
    relatedServices: ["sports-injury-rehabilitation", "concussion-rehabilitation", "physiotherapy"],
    body: [
      {
        kind: "p",
        text: "From minor hockey to beer leagues and outdoor rinks, Edmonton plays a lot of hockey, and injuries come with it. This guide covers the most common hockey injuries we see, how to tell when to stop playing, and what **hockey injury physiotherapy** looks like. That way a tweak doesn't turn into a lost season. It's general education, not a diagnosis. If something doesn't feel right, get it assessed.",
      },
      {
        kind: "h2",
        text: "Why hockey injuries happen",
      },
      {
        kind: "p",
        text: "Hockey combines high speed, sudden stops and turns, a hard playing surface, boards, sticks, pucks and, in many leagues, body contact. Injuries tend to fall into two groups: **contact injuries** (collisions, falls, hits into the boards) and **overuse or strain injuries** from repeated skating, striding and shooting. Skating puts heavy, repeated load on the hips and groin.",
      },
      {
        kind: "h2",
        text: "Common hockey injuries and what they feel like",
      },
      {
        kind: "h3",
        text: "Concussion",
      },
      {
        kind: "p",
        text: "A concussion can follow a hit to the head, or a hit to the body that snaps the head. You don't need to lose consciousness to have one. Watch for headache, dizziness, feeling foggy or slowed down, sensitivity to light or noise, nausea, or changes in mood or sleep. **Anyone suspected of a concussion should be removed from play and not return that day.** This is the core principle of current Canadian concussion-in-sport guidance. Our article on [what to expect after a concussion](/resources/what-to-expect-after-a-concussion) explains the recovery process.",
      },
      {
        kind: "h3",
        text: "Groin (adductor) and hip flexor strains",
      },
      {
        kind: "p",
        text: "The skating stride puts a lot of load on the inner thigh and the front of the hip. A strain usually feels like sudden pain in the groin during a hard stride or a quick change of direction. Afterward it hurts to squeeze the knees together or to lift the leg. Pain that keeps returning at the front of the hip may also involve the hip joint itself. Players who spend a lot of time in deep flexed positions, such as goalies, often notice this. More on that in our [hip pain](/conditions/hip-pain) overview.",
      },
      {
        kind: "h3",
        text: "Shoulder injuries",
      },
      {
        kind: "p",
        text: "A fall onto the point of the shoulder or a hit into the boards can sprain the joint at the top of the shoulder (the AC joint, often called a \"separated shoulder\"). Falls onto an outstretched arm can cause other injuries, including dislocation. If the shoulder looks deformed, won't move, or you notice numbness down the arm, get urgent care. See our [shoulder pain](/conditions/shoulder-pain) page for more.",
      },
      {
        kind: "h3",
        text: "Other common problems",
      },
      {
        kind: "ul",
        items: [
          "**Knee (MCL) sprains**: inner-knee pain and instability after the knee is pushed inward. A twist with a \"pop\" and fast swelling needs prompt assessment. See [knee pain](/conditions/knee-pain).",
          "**High ankle sprains**: often from a twist while the skate is locked in place. These usually take longer to settle than an ordinary rolled ankle.",
          "**Low back pain**: the bent-forward skating posture and shooting rotation load the lower back. See [back pain](/conditions/back-pain).",
          "**Bruises and \"charley horses\"**: thigh contusions from pucks, sticks or knees. A large, painful one should be assessed before deep massage or hard stretching.",
        ],
      },
      {
        kind: "h2",
        text: "When to stop playing and get checked",
      },
      {
        kind: "ul",
        items: [
          "Any suspected concussion: stop for the day and get assessed before returning",
          "A visible deformity, severe pain, or being unable to bear weight or use the arm",
          "Numbness, tingling or weakness down an arm or leg",
          "A knee or ankle that gives way, locks, or swells quickly",
          "Pain that changes your stride or shot, or hasn't eased after a week or two of modified activity",
        ],
      },
      {
        kind: "p",
        text: "For emergencies, call 911 or go to an emergency department. For non-urgent health advice in Alberta, you can call Health Link at 811.",
      },
      {
        kind: "h2",
        text: "How hockey injury physiotherapy helps",
      },
      {
        kind: "p",
        text: "A physiotherapist starts with an assessment to work out what's injured, how irritable it is, and what your season and position demand. From there, [sports injury rehabilitation](/services/sports-injury-rehabilitation) typically includes:",
      },
      {
        kind: "ul",
        items: [
          "**Settling things down**: managing pain and swelling and keeping you moving without making it worse.",
          "**Progressive strengthening**: for groin and hip strains, this usually means adductor and hip strength work built up over several weeks, not rest alone.",
          "**Skating-specific progressions**: moving from off-ice drills to stride, crossover, stop-start and shooting work, so the injured area is tested the way the game tests it.",
          "**Graded return to play**: clear, criteria-based steps rather than a fixed date, ideally coordinated with your coach or trainer. For concussion, this follows a stepwise return-to-sport plan through our [concussion rehabilitation](/services/concussion-rehabilitation) service.",
          "**Reducing the chance of a repeat**: strength, mobility and workload habits for the rest of the season.",
        ],
      },
      {
        kind: "p",
        text: "Recovery time varies a lot with the injury and the person. Mild strains may settle in a couple of weeks. More significant sprains, separations or concussions can take longer. Your physiotherapist will give you a realistic range and update it as you progress.",
      },
      {
        kind: "h2",
        text: "Staying on the ice: simple prevention habits",
      },
      {
        kind: "ul",
        items: [
          "Warm up properly before cold-rink games. A few minutes of dynamic movement beats a couple of lazy laps.",
          "Build adductor and hip strength in the off-season and keep it going during the season. It's one of the most practical ways to protect the groin.",
          "Ramp up gradually after time off. Early-season and post-holiday spikes in ice time are classic setups for strains.",
          "Wear well-fitted, certified equipment, including a helmet that fits snugly and a mouthguard.",
          "Play by the rules on head contact, and report concussion symptoms instead of playing through them.",
        ],
      },
      {
        kind: "h2",
        text: "Hockey injury FAQ",
      },
      {
        kind: "h3",
        text: "Do I need a doctor's referral to see a physiotherapist in Alberta?",
      },
      {
        kind: "p",
        text: "No. You can book directly with a physiotherapist in Alberta. Some extended health plans ask for a referral before they reimburse, so check your plan.",
      },
      {
        kind: "h3",
        text: "Is hockey injury physio covered by insurance?",
      },
      {
        kind: "p",
        text: "Many extended health benefit plans include physiotherapy coverage. AIM offers [direct billing](/services/direct-billing) to many insurers, so you may not have to pay the full cost up front. Coverage depends on your plan.",
      },
      {
        kind: "h3",
        text: "Should I play through a groin strain?",
      },
      {
        kind: "p",
        text: "Playing through a sharp groin strain usually makes it worse and slower to heal. If striding or squeezing your knees together is clearly painful, back off and get an assessment. Most players can stay active with modified training while the strain recovers.",
      },
      { kind: "hr" },
      {
        kind: "p",
        text: "**Hurt on the ice this season?** [Book a sports injury assessment](/book) or [find an AIM location](/locations) in Edmonton and across Alberta.",
      },
    ],
  },
  {
    slug: "chronic-pain-and-movement",
    title: "Chronic Pain Physiotherapy: How Movement Helps When Pain Won't Go Away",
    description:
      "Pain that has lasted more than three months? Learn how chronic pain physiotherapy uses pain education, graded movement and pacing to help you get back to the things that matter, with support in Edmonton and across Alberta.",
    category: "Physiotherapy",
    tags: [
      "chronic pain physiotherapy",
      "persistent pain",
      "graded movement",
      "pain science",
      "activity pacing",
      "edmonton physiotherapy",
    ],
    author: "AIM Clinical Team",
    publishedAt: "2026-12-10",
    lastUpdated: "2026-12-10",
    readingMinutes: 6,
    relatedConditions: ["back-pain", "neck-pain"],
    relatedServices: ["chronic-pain-rehabilitation", "physiotherapy", "direct-billing"],
    body: [
      {
        kind: "p",
        text: "If you've had pain for months, you've probably been told to rest, to push through, or that there's nothing more to be done. **Chronic pain physiotherapy** takes a different approach. Instead of chasing a single cause or a quick fix, it focuses on understanding how persistent pain works and gradually rebuilding what you can do: work, sleep, time with family, the activities you've been avoiding. This guide explains what that looks like for people in Edmonton and across Alberta.",
      },
      {
        kind: "h2",
        text: "What counts as chronic pain?",
      },
      {
        kind: "p",
        text: "Pain is generally called chronic or persistent when it lasts longer than about three months, which is past the time most tissues are expected to heal. It can start with an injury, a car accident, surgery or a flare of back or neck pain. It can also build gradually with no clear starting point.",
      },
      {
        kind: "p",
        text: "Persistent pain is real pain. It is not \"all in your head.\" Over time, though, the nervous system can become more sensitive, so pain may be felt more easily and last longer, even when scans show little change. Understanding this is often the first step toward moving more confidently.",
      },
      {
        kind: "h2",
        text: "How chronic pain physiotherapy works",
      },
      {
        kind: "p",
        text: "Modern care for persistent pain is active, paced and built around your goals. A physiotherapist will usually combine several approaches:",
      },
      {
        kind: "ul",
        items: [
          "**Pain education.** Learning how pain works, why it can persist after healing, and why hurt doesn't always mean harm. Many people find this reduces fear and makes movement feel safer.",
          "**Graded movement and exposure.** Starting below the level that triggers a big flare, then building up in small, planned steps. The aim is steady progress, not pushing through.",
          "**Activity pacing.** Spreading activity across the day and week to avoid the \"boom and bust\" cycle of overdoing it on good days and paying for it afterwards.",
          "**Strength and mobility work.** Exercises chosen to match your tolerance and goals, whether that's lifting your grandchild, sitting through a workday or getting back to the gym.",
          "**Self-management coaching.** Practical strategies for flare-ups, sleep and daily routines, so you feel more in control between appointments.",
        ],
      },
      {
        kind: "p",
        text: "Hands-on treatment may be used for short-term comfort, but in persistent pain the long-term focus is on what you can do yourself. You can read more about our approach on the [chronic pain rehabilitation](/services/chronic-pain-rehabilitation) page.",
      },
      {
        kind: "h2",
        text: "What a typical plan looks like",
      },
      {
        kind: "ol",
        items: [
          "**Assessment.** Your physiotherapist asks about your pain history, what makes it better and worse, how it affects your life, and what you most want to get back to. They also screen for anything that needs medical follow-up.",
          "**Shared goals.** Together you choose a few meaningful, specific goals, such as walking for 20 minutes or getting through a full shift.",
          "**A starting baseline.** You find a level of activity you can manage on most days, even a bad one, and build from there.",
          "**Gradual progression.** Activity increases in small steps over weeks. Flare-ups are expected and planned for, not treated as failure.",
          "**Review and adjust.** Progress is tracked against your goals, not just pain scores, and the plan changes as you do.",
        ],
      },
      {
        kind: "p",
        text: "Recovery from persistent pain is rarely a straight line, and timelines vary widely from person to person. Many people find that function and confidence improve before pain does.",
      },
      {
        kind: "h2",
        text: "Managing chronic pain through an Alberta winter",
      },
      {
        kind: "p",
        text: "Cold weather, icy sidewalks and shorter days often mean less movement, and many people notice their pain feels worse in winter. A few ideas can help keep your routine going:",
      },
      {
        kind: "ul",
        items: [
          "Move indoors when it's icy: walking laps in a mall or community centre, a stationary bike, or a short home exercise routine.",
          "Warm up before shovelling or heading out, and break chores into shorter blocks with rests in between.",
          "Keep your sleep and daily schedule as steady as you can, since poor sleep and pain often feed each other.",
        ],
      },
      {
        kind: "h2",
        text: "When to see a doctor first",
      },
      {
        kind: "p",
        text: "Physiotherapy is educational and assessment-based, and it works alongside your family physician. Seek medical care promptly if your pain comes with unexplained weight loss, fever, a history of cancer, new numbness or weakness, changes in bladder or bowel control, or severe pain at night that doesn't ease with any position. In Alberta you can call **Health Link at 811** for advice, or 911 in an emergency.",
      },
      {
        kind: "h2",
        text: "Frequently asked questions",
      },
      {
        kind: "h3",
        text: "Can physiotherapy help if I've had pain for years?",
      },
      {
        kind: "p",
        text: "Often, yes. Many people with long-standing pain make meaningful gains in activity, confidence and quality of life with education and graded movement, even when earlier treatments haven't helped. Results vary, and your physiotherapist will be honest with you about what to expect.",
      },
      {
        kind: "h3",
        text: "Will exercise make my pain worse?",
      },
      {
        kind: "p",
        text: "Some temporary soreness is common when you start doing more. A well-paced plan starts at a level you can manage and builds slowly, so flare-ups are smaller and settle sooner. If a flare happens, the plan is adjusted rather than abandoned.",
      },
      {
        kind: "h3",
        text: "Do I need a referral or new imaging?",
      },
      {
        kind: "p",
        text: "You don't need a referral to see a physiotherapist in Alberta, although some insurance plans ask for one before they reimburse. New imaging is usually not needed for persistent pain unless something in your assessment suggests it. See our guide to [referrals in Alberta](/resources/referrals-in-alberta) for details.",
      },
      {
        kind: "h3",
        text: "Is chronic pain physiotherapy covered by insurance?",
      },
      {
        kind: "p",
        text: "Many extended health plans cover physiotherapy, and claims related to a car accident or workplace injury may be covered through those systems. AIM offers [direct billing](/services/direct-billing) to many insurers. Check your plan for the details of your coverage.",
      },
      { kind: "hr" },
      {
        kind: "p",
        text: "**Ready to start moving with more confidence?** [Book a physiotherapy assessment](/book) or [find an AIM location](/locations) in Edmonton and across Alberta. You can also learn about [persistent pain physiotherapy in Edmonton](/persistent-pain-physiotherapy).",
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((p) => p.slug);
}
