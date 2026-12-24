import { FREE_SESSIONS, getFreeSession, type FreeSession } from './catalog.ts';

export const QUIZ_CONCERNS = [
  { id: 'back_spine', label: 'Back & Spine' },
  { id: 'knees_hips', label: 'Knees & Hips' },
  { id: 'workplace_mva', label: 'Workplace or MVA Injury' },
  { id: 'pelvic_health', label: 'Pelvic Health' },
  { id: 'persistent_pain_concussion', label: 'Persistent Pain & Concussion' },
] as const;

export const QUIZ_DURATIONS = [
  { id: 'under_2_weeks', label: 'Less than 2 weeks' },
  { id: '2_to_6_weeks', label: '2–6 weeks' },
  { id: '6_weeks_to_3_months', label: '6 weeks to 3 months' },
  { id: 'over_3_months', label: 'More than 3 months' },
] as const;

export const QUIZ_GOALS = [
  { id: 'understand', label: 'Understand what is going on' },
  { id: 'daily_comfort', label: 'Move more comfortably at work or home' },
  { id: 'return_activity', label: 'Return to activity, work, or sport' },
  { id: 'prepare_assessment', label: 'Prepare for a 1-on-1 assessment' },
] as const;

export const QUIZ_DEMANDS = [
  { id: 'desk', label: 'Desk or computer work' },
  { id: 'trades', label: 'Standing, lifting, or trades' },
  { id: 'household', label: 'Caregiving or household load' },
  { id: 'sport', label: 'Sport or higher activity' },
] as const;

export const QUIZ_FORMATS = [
  { id: 'in_clinic', label: 'In-clinic at Centre 87' },
  { id: 'live_online', label: 'Live online' },
  { id: 'either', label: 'Either hybrid option' },
  { id: 'guide_first', label: 'Self-paced guide first' },
] as const;

export type QuizConcern = (typeof QUIZ_CONCERNS)[number]['id'];
export type QuizDuration = (typeof QUIZ_DURATIONS)[number]['id'];
export type QuizGoal = (typeof QUIZ_GOALS)[number]['id'];
export type QuizDemand = (typeof QUIZ_DEMANDS)[number]['id'];
export type QuizFormat = (typeof QUIZ_FORMATS)[number]['id'];

export type QuizAnswers = {
  concern: QuizConcern;
  duration: QuizDuration;
  goal: QuizGoal;
  demand: QuizDemand;
  format: QuizFormat;
};

export type QuizRecommendation = {
  guideId: string;
  guideTitle: string;
  summary: string;
  tips: string[];
  session: FreeSession;
  paidNextStep: string | null;
};

const SESSION_BY_CONCERN: Record<QuizConcern, string> = {
  back_spine: 'back-pain-without-guesswork',
  knees_hips: 'back-pain-without-guesswork',
  workplace_mva: 'desk-trades-return-to-work',
  pelvic_health: 'pelvic-health-core-recovery',
  persistent_pain_concussion: 'living-beyond-persistent-pain',
};

const GUIDE_BY_CONCERN: Record<QuizConcern, { id: string; title: string }> = {
  back_spine: { id: 'guide-back-spine', title: 'Back & Spine Recovery Guide' },
  knees_hips: { id: 'guide-knees-hips', title: 'Knees & Hips Mobility Guide' },
  workplace_mva: { id: 'guide-workplace-mva', title: 'Workplace & MVA Recovery Guide' },
  pelvic_health: { id: 'guide-pelvic-health', title: 'Pelvic Health Education Guide' },
  persistent_pain_concussion: {
    id: 'guide-persistent-pain',
    title: 'Persistent Pain & Concussion Education Guide',
  },
};

export function recommendFromQuiz(answers: QuizAnswers): QuizRecommendation {
  const sessionId =
    answers.demand === 'desk' || answers.demand === 'trades'
      ? answers.concern === 'workplace_mva' || answers.goal === 'return_activity'
        ? 'desk-trades-return-to-work'
        : SESSION_BY_CONCERN[answers.concern]
      : SESSION_BY_CONCERN[answers.concern];

  const session = getFreeSession(sessionId) ?? FREE_SESSIONS[0];
  const guide = GUIDE_BY_CONCERN[answers.concern];

  const durationNote =
    answers.duration === 'over_3_months'
      ? 'Symptoms lasting more than three months often benefit from a structured education plan and, when you are ready, a 1-on-1 assessment.'
      : answers.duration === 'under_2_weeks'
        ? 'Early symptoms often settle with pacing, comfortable movement, and a clear plan for when to seek an assessment.'
        : 'A few weeks of symptoms is a common time to learn practical self-management and decide whether an assessment would help.';

  const formatNote =
    answers.format === 'in_clinic'
      ? 'You asked for in-clinic learning at Centre 87. The monthly hybrid sessions include an in-clinic seat.'
      : answers.format === 'live_online'
        ? 'You asked for live online learning. The monthly hybrid sessions include a live Zoom option.'
        : answers.format === 'guide_first'
          ? 'You asked to start with a self-paced guide. The matching monthly session is still a useful next step if you want live teaching.'
          : 'The monthly sessions run hybrid: in-clinic at Centre 87 and live online.';

  const paidNextStep =
    answers.concern === 'knees_hips' && (answers.duration === 'over_3_months' || answers.duration === '6_weeks_to_3_months')
      ? '4-Week Mobility & Osteoarthritis Cohort'
      : answers.concern === 'back_spine'
        ? 'Back & Core Resilience Hands-On Workshop'
        : null;

  return {
    guideId: guide.id,
    guideTitle: guide.title,
    summary: `${durationNote} ${formatNote}`,
    tips: tipsFor(answers),
    session,
    paidNextStep,
  };
}

export function buildGuideText(answers: QuizAnswers, recommendation: QuizRecommendation): string {
  return [
    recommendation.guideTitle,
    'Alberta Injury Management — general education only',
    '',
    recommendation.summary,
    '',
    'Practical notes:',
    ...recommendation.tips.map((tip) => `• ${tip}`),
    '',
    `Recommended free session: ${recommendation.session.title}`,
    `Presenter: ${recommendation.session.presenter}`,
    `When: ${recommendation.session.monthLabel} · Hybrid (Centre 87 + live Zoom)`,
    recommendation.paidNextStep ? `Optional paid workshop: ${recommendation.paidNextStep}` : null,
    '',
    'This guide is general physiotherapy education. It is not an individual assessment, diagnosis, or treatment.',
    'If you want clinical care, book a 1-on-1 assessment at https://aimphysiotherapy.ca/book',
  ]
    .filter((line): line is string => line !== null)
    .join('\n');
}

function tipsFor(answers: QuizAnswers): string[] {
  const tips: string[] = [];

  if (answers.concern === 'back_spine') {
    tips.push('Change position often and keep walking as comfort allows.');
    tips.push('Avoid long stretches of sitting without a short movement break.');
  } else if (answers.concern === 'knees_hips') {
    tips.push('Use comfortable range-of-motion and sit-to-stand practice through the day.');
    tips.push('Build walking time gradually rather than in one long effort.');
  } else if (answers.concern === 'workplace_mva') {
    tips.push('Match activity to current job or travel demands, then increase in small steps.');
    tips.push('Note which tasks aggravate symptoms so a clinician can review them later if needed.');
  } else if (answers.concern === 'pelvic_health') {
    tips.push('Pelvic health questions are common; a private assessment is the place for individual advice.');
    tips.push('Gentle breathing and comfortable walking are reasonable starting points for many people.');
  } else {
    tips.push('Persistent symptoms often respond better to graded activity than to complete rest.');
    tips.push('Keep sleep, pacing, and a simple daily movement plan in view while you learn more.');
  }

  if (answers.demand === 'desk') {
    tips.push('Set a timer to stand, walk, or reset posture every 30–45 minutes.');
  } else if (answers.demand === 'trades') {
    tips.push('Break lifting and awkward postures into shorter bouts when the job allows.');
  } else if (answers.demand === 'sport') {
    tips.push('Keep easy aerobic activity if it stays comfortable, and skip sudden spikes in load.');
  }

  if (answers.goal === 'prepare_assessment') {
    tips.push('Write down your main goal and the activities you want to resume before a 1-on-1 visit.');
  }

  return tips;
}

export function isQuizAnswers(value: unknown): value is QuizAnswers {
  if (!value || typeof value !== 'object') return false;
  const answers = value as Record<string, unknown>;
  return (
    QUIZ_CONCERNS.some((item) => item.id === answers.concern) &&
    QUIZ_DURATIONS.some((item) => item.id === answers.duration) &&
    QUIZ_GOALS.some((item) => item.id === answers.goal) &&
    QUIZ_DEMANDS.some((item) => item.id === answers.demand) &&
    QUIZ_FORMATS.some((item) => item.id === answers.format)
  );
}
