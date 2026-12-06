export interface AtsAnalysisResult {
  score: number; // 1.0 to 10.0
  keywordScore: number; // 0 to 10
  actionVerbScore: number; // 0 to 10
  quantificationScore: number; // 0 to 10
  formattingScore: number; // 0 to 10
  matchedKeywords: string[];
  missingKeywords: string[];
  actionVerbsFound: string[];
  metricsFound: string[];
  flags: {
    type: 'positive' | 'warning' | 'critical';
    title: string;
    description: string;
  }[];
  suggestions: string[];
}

const COMMON_ACTION_VERBS = [
  'architected', 'spearheaded', 'engineered', 'developed', 'deployed', 'optimized',
  'orchestrated', 'implemented', 'designed', 'built', 'reduced', 'increased',
  'accelerated', 'automated', 'streamlined', 'mentored', 'refactored', 'integrated',
  'executed', 'authored', 'scaled', 'debugged', 'configured'
];

const TARGET_ROLE_KEYWORDS: Record<string, string[]> = {
  'Software Engineer': [
    'data structures', 'algorithms', 'python', 'java', 'c++', 'javascript', 'typescript',
    'system design', 'restful', 'git', 'sql', 'nosql', 'docker', 'object-oriented', 'debugging',
    'microservices', 'ci/cd'
  ],
  'Full Stack & Cloud Software Engineer': [
    'react', 'node.js', 'typescript', 'aws', 'docker', 'express', 'postgresql',
    'restful apis', 'cloud', 'system design', 'mongodb', 'redis', 'git', 'microservices',
    'tailwind', 'data structures'
  ],
  'Data Analyst / Scientist': [
    'python', 'sql', 'tableau', 'power bi', 'pandas', 'numpy', 'machine learning',
    'data visualization', 'statistics', 'regression', 'etl', 'r', 'excel', 'bigquery'
  ],
  'Cloud & DevOps Engineer': [
    'aws', 'kubernetes', 'docker', 'terraform', 'ci/cd', 'linux', 'bash', 'monitoring',
    'cloudformation', 'security', 'vpc', 'python', 'networking', 'git'
  ]
};

export function analyzeResumeText(text: string, targetRole: string = 'Full Stack & Cloud Software Engineer'): AtsAnalysisResult {
  const clean = text.toLowerCase();
  
  // 1. Keyword analysis
  const keywords = TARGET_ROLE_KEYWORDS[targetRole] || TARGET_ROLE_KEYWORDS['Software Engineer'];
  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  keywords.forEach(kw => {
    if (clean.includes(kw.toLowerCase())) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  });

  const keywordMatchRatio = keywords.length > 0 ? matchedKeywords.length / keywords.length : 0;
  const keywordScore = Math.min(10, Math.round(keywordMatchRatio * 10 * 10) / 10);

  // 2. Action Verbs analysis
  const actionVerbsFound: string[] = [];
  COMMON_ACTION_VERBS.forEach(verb => {
    const regex = new RegExp(`\\b${verb}\\b`, 'i');
    if (regex.test(text)) {
      actionVerbsFound.push(verb);
    }
  });

  const actionVerbRatio = Math.min(1, actionVerbsFound.length / 5);
  const actionVerbScore = Math.round(actionVerbRatio * 10 * 10) / 10;

  // 3. Quantitative metrics analysis (% or numbers or ms or $)
  const metricRegex = /(\d+%\b|\$\d+|\b\d+\+?\s*(users|requests|ms|seconds|minutes|hours|queries|students|candidates|projects|stars|lpa)\b|\breduced\s+by\s+\d+%|\bincreased\s+by\s+\d+%)/gi;
  const metricsFoundMatches = text.match(metricRegex) || [];
  const metricsFound = Array.from(new Set(metricsFoundMatches)).slice(0, 10);

  const quantificationScore = Math.min(10, Math.round((metricsFound.length / 4) * 10 * 10) / 10);

  // 4. Formatting & structural checks
  let formattingScore = 10;
  const flags: AtsAnalysisResult['flags'] = [];
  const suggestions: string[] = [];

  // Check email
  if (/@/.test(text)) {
    flags.push({
      type: 'positive',
      title: 'Valid Contact Email Detected',
      description: 'ATS parsers successfully identified contact coordinates.'
    });
  } else {
    formattingScore -= 2;
    flags.push({
      type: 'critical',
      title: 'Missing Direct Email',
      description: 'Add a standard corporate or university email address at the top.'
    });
    suggestions.push('Add an easily parseable email address in the header.');
  }

  // Check GitHub or LinkedIn
  if (/linkedin\.com|github\.com/i.test(text)) {
    flags.push({
      type: 'positive',
      title: 'Professional Profiles Linked',
      description: 'GitHub and LinkedIn links provide verifiable proof of code artifacts.'
    });
  } else {
    formattingScore -= 1.5;
    suggestions.push('Include direct hyperlinks to your LinkedIn and GitHub portfolios.');
  }

  // Check Education
  if (/bachelor|degree|cgpa|gpa|b\.tech|computer science/i.test(text)) {
    flags.push({
      type: 'positive',
      title: 'Academic Credentials Present',
      description: 'Degree and CGPA formatting conforms to campus placement standards.'
    });
  } else {
    formattingScore -= 2;
    suggestions.push('Explicitly list your degree, branch, and CGPA/percentage.');
  }

  // Check Project Descriptions & Action Verbs
  if (actionVerbsFound.length < 3) {
    flags.push({
      type: 'warning',
      title: 'Low Action Verb Density',
      description: 'Resume relies on passive phrasing rather than strong impact verbs.'
    });
    suggestions.push('Begin bullet points with strong verbs such as "Architected", "Engineered", "Optimized", or "Automated".');
  }

  // Check Metrics
  if (metricsFound.length < 2) {
    flags.push({
      type: 'warning',
      title: 'Insufficient Quantified Achievements',
      description: 'ATS scoring prioritizes quantifiable outcomes (% improvement, latency drop, scale).'
    });
    suggestions.push('Add numerical metrics to your project bullets (e.g. "Reduced query latency by 35%", "Served 5,000+ users").');
  } else {
    flags.push({
      type: 'positive',
      title: 'Strong Impact Quantification',
      description: `Identified ${metricsFound.length} quantitative metrics validating project outcomes.`
    });
  }

  // Check keyword gaps
  if (missingKeywords.length > 0) {
    suggestions.push(`Consider incorporating relevant target keywords: ${missingKeywords.slice(0, 4).join(', ')}.`);
  }

  formattingScore = Math.max(3, Math.min(10, formattingScore));

  // Composite 1-10 ATS score calculation:
  // Keyword (35%), Action Verbs (25%), Quantification (25%), Formatting (15%)
  const compositeRaw = (keywordScore * 0.35) + (actionVerbScore * 0.25) + (quantificationScore * 0.25) + (formattingScore * 0.15);
  const score = Math.max(1, Math.min(10, Math.round(compositeRaw * 10) / 10));

  return {
    score,
    keywordScore,
    actionVerbScore,
    quantificationScore,
    formattingScore,
    matchedKeywords,
    missingKeywords,
    actionVerbsFound,
    metricsFound,
    flags,
    suggestions: suggestions.slice(0, 4)
  };
}
