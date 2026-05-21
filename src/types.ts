export interface ResourceCard {
  id: string;
  category: 'backend' | 'frontend' | 'ai' | 'ops' | 'communications' | 'writing' | 'community' | 'design' | 'general';
  title: string;
  description: string;
  url: string;
}

export interface TechnicalProblem {
  id: string;
  title: string;
  subtitle: string;
  mystery: string;
  visualType: 'otp' | 'traffic' | 'speed' | 'ai-trash';
  codeSnippet: string;
  codeLanguage: string;
  engineeringLesson: string;
  practicalApproach: string;
  references: { title: string; url: string }[];
}

export interface HumanAspect {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  topicType: 'communication' | 'ux' | 'sharing' | 'participation' | 'questions';
  lesson: string;
  interactiveChallenge: string;
}
