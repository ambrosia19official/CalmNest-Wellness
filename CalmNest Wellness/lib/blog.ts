export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  content: string;
};

export const posts: BlogPost[] = [
  {
    slug: "science-behind-mindfulness",
    title: "The Science Behind Mindfulness: What Research Actually Shows",
    excerpt:
      "Mindfulness has moved from meditation retreats into clinical settings. Here's what peer-reviewed research says about how and why it works.",
    category: "Research",
    readTime: "5 min read",
    date: "March 28, 2026",
    content: `
Mindfulness is no longer a fringe concept. Over the past two decades, it has moved from meditation retreats into hospitals, schools, and therapy rooms — backed by a growing body of peer-reviewed research.

## What Mindfulness Actually Is

At its core, mindfulness is the deliberate act of paying attention to the present moment without judgement. This includes noticing thoughts, sensations, and emotions as they arise — without reacting to them automatically.

## What the Research Shows

A landmark meta-analysis published in *JAMA Internal Medicine* reviewed 47 clinical trials involving over 3,500 participants. The findings were significant: mindfulness meditation programmes demonstrated moderate evidence for improving anxiety, depression, and pain.

Neuroimaging studies have shown that consistent mindfulness practice leads to measurable changes in brain structure. Specifically, the amygdala — the brain's primary stress response centre — shows reduced grey matter density in long-term meditators. The prefrontal cortex, associated with self-regulation and decision-making, shows increased activity.

## Clinical Applications

Mindfulness-Based Stress Reduction (MBSR), developed by Dr. Jon Kabat-Zinn at the University of Massachusetts, is one of the most studied therapeutic programmes. With over 700 published studies, MBSR has demonstrated efficacy for chronic pain, anxiety disorders, and burnout.

Mindfulness-Based Cognitive Therapy (MBCT), a derivative of MBSR, has been endorsed by the UK's National Institute for Health and Care Excellence (NICE) as a recommended treatment for recurrent depression.

## The Important Caveats

Research quality varies considerably. Many studies have small sample sizes, lack active control groups, or rely on self-reported outcomes. Mindfulness is not a cure-all, and for many conditions, it works best as a complement to — not a replacement for — evidence-based treatments like CBT or medication.

## What This Means for You

If you are considering mindfulness as part of your mental health approach, a qualified practitioner can help you determine whether a structured programme like MBSR or MBCT is appropriate for your specific needs. The goal is not to empty the mind — it is to develop a different relationship with your thoughts.
    `.trim(),
  },
  {
    slug: "signs-you-might-benefit-from-therapy",
    title: "5 Signs You Might Benefit from Therapy",
    excerpt:
      "Therapy is not only for crisis. Recognising when professional support could help you is itself a form of self-awareness.",
    category: "Wellbeing",
    readTime: "4 min read",
    date: "March 14, 2026",
    content: `
One of the most persistent barriers to seeking therapy is the belief that things are "not bad enough." Many people wait until they are in acute distress before considering professional support — and by then, patterns of thought and behaviour can be deeply entrenched.

Therapy is most effective when approached proactively. Here are five signs that speaking with a professional could be beneficial.

## 1. Your Coping Strategies Are No Longer Working

Everyone has ways of managing stress — exercise, talking to friends, taking time off. When these strategies stop providing relief, or when you notice yourself relying on less healthy alternatives like overworking, substance use, or social withdrawal, it may be time to build new tools with professional guidance.

## 2. The Same Patterns Keep Repeating

If you find yourself in familiar conflicts — in relationships, at work, or in your internal dialogue — despite genuine efforts to change, this is often a signal that something beneath the surface warrants exploration. Patterns that repeat across different contexts rarely resolve on their own.

## 3. Physical Symptoms Without a Medical Cause

Chronic headaches, digestive issues, disrupted sleep, and persistent fatigue are frequently linked to psychological stress. If medical investigations have returned normal results but physical symptoms persist, the mind-body connection is worth examining with a mental health professional.

## 4. You Are Going Through a Major Life Transition

Transitions — starting a new role, ending a relationship, becoming a parent, relocating, experiencing loss — are inherently destabilising even when they are positive. A therapist can provide structure and perspective during periods when the ground feels uncertain.

## 5. You Feel Disconnected from Yourself or Others

A sense of emotional numbness, difficulty caring about things that once mattered, or feeling like an observer of your own life are symptoms worth taking seriously. These experiences can be associated with depression, dissociation, or burnout, and respond well to early intervention.

## A Note on Stigma

Seeking therapy is an act of self-awareness and responsibility — not weakness. The decision to understand yourself better and develop healthier ways of navigating life is one of the most constructive investments you can make.

If any of the above resonates, we encourage you to book a free consultation. There is no obligation, and it is a conversation, not a commitment.
    `.trim(),
  },
  {
    slug: "sleep-and-mental-health",
    title: "Sleep and Mental Health: A Two-Way Relationship",
    excerpt:
      "Poor sleep affects mood, cognition, and emotional regulation. But the relationship runs in both directions — and understanding it changes how we treat both.",
    category: "Research",
    readTime: "4 min read",
    date: "February 22, 2026",
    content: `
For decades, sleep problems were viewed primarily as a symptom of mental health conditions. Anxiety causes insomnia. Depression disrupts sleep. This framing positioned sleep as a downstream effect — something that would improve once the underlying condition was addressed.

Recent research has substantially revised this view.

## Sleep as a Causal Factor

A landmark study from the University of Oxford, involving over 3,700 participants, found that treating insomnia directly led to significant reductions in paranoia, hallucinations, depression, and anxiety — even without targeting those conditions explicitly. Sleep was not merely a symptom. It was a mechanism.

This bidirectional relationship has important clinical implications. Treating sleep as a passive by-product of mental health means missing a significant point of intervention.

## What Happens to the Brain During Sleep

During sleep — particularly during the REM stage — the brain processes emotional memories. Neuroimaging studies show that the prefrontal cortex (responsible for rational thought) regains control over the amygdala (the stress response centre) during adequate sleep. Sleep deprivation disrupts this process, leaving the amygdala 60% more reactive to negative stimuli, according to research from the University of California, Berkeley.

In practical terms: a poor night's sleep does not just make you tired. It makes emotional regulation significantly harder.

## The Role of Sleep Hygiene

Sleep hygiene refers to the behavioural and environmental practices that support consistent, restorative sleep. Evidence-based practices include maintaining a consistent sleep-wake schedule, limiting blue light exposure before bed, keeping the sleep environment cool and dark, and avoiding caffeine after midday.

Cognitive Behavioural Therapy for Insomnia (CBT-I) is currently the most effective long-term treatment for chronic insomnia — more effective than sleep medication over time, with no dependency risk.

## What to Do

If disrupted sleep is affecting your daily functioning, it is worth discussing with a mental health professional. Addressing sleep in the context of broader wellbeing — rather than in isolation — tends to produce the most durable outcomes.
    `.trim(),
  },
  {
    slug: "building-emotional-resilience",
    title: "Building Emotional Resilience: What It Is and What It Is Not",
    excerpt:
      "Resilience is widely misunderstood as toughness or the absence of struggle. The clinical reality is more nuanced — and more achievable.",
    category: "Wellbeing",
    readTime: "5 min read",
    date: "February 5, 2026",
    content: `
Few concepts in mental health are as frequently invoked — and as frequently misunderstood — as resilience. It appears in workplace wellness programmes, parenting literature, and motivational content, often reduced to a single idea: the ability to bounce back.

This framing, while not wrong, is incomplete. And the gap matters clinically.

## What Resilience Is Not

Resilience is not the absence of distress. Resilient individuals experience pain, grief, anxiety, and difficulty — sometimes intensely. The defining characteristic is not immunity to struggle but the capacity to process and recover from it.

Resilience is also not a fixed trait you either have or do not have. Research consistently shows it is a dynamic capacity that can be developed, strengthened, and at times depleted.

## What Resilience Actually Involves

The American Psychological Association identifies several core components of resilience, supported by empirical research:

**Social connection.** Strong relationships are the single most consistent predictor of resilience across the literature. This does not require a large network — the quality of connection matters far more than quantity.

**A sense of meaning and purpose.** Individuals who can contextualise difficulty within a broader sense of purpose tend to recover more effectively. This is not about minimising pain — it is about having something to recover towards.

**Emotional regulation skills.** The ability to notice, name, and work with emotions — rather than suppress or be overwhelmed by them — is central to resilient functioning. These skills are teachable.

**Realistic optimism.** This is distinct from positive thinking. Realistic optimism involves acknowledging difficulties while maintaining a grounded belief that circumstances can improve and that one has some agency in that process.

**Self-compassion.** Research by Dr. Kristin Neff and others has consistently found that self-compassion — treating oneself with the same kindness one would offer a trusted friend — is strongly associated with resilience, and is a more sustainable stance than self-criticism.

## Building Resilience in Practice

Resilience develops through experience — specifically, through navigating difficulty with adequate support. Therapy provides a structured environment in which to develop emotional regulation skills, process past experiences, and build the internal resources that resilience requires.

It is not about eliminating vulnerability. It is about developing the capacity to be with it.
    `.trim(),
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}
