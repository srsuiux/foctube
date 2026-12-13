// Built-in keyword lists. A trailing "*" means prefix match (stem); otherwise
// the term must match as a whole word or phrase. Matching is local and
// approximate: it can miss items or flag the wrong ones.
export const CATEGORIES = {
  comedy: {
    aliases: ['funny', 'humor', 'humour'],
    terms: ['comedy', 'comedian*', 'funny', 'prank*', 'meme*', 'memes', 'stand-up', 'standup', 'sketch', 'roast*', 'bloopers', 'parody', 'laugh*', 'hilarious', 'try not to laugh'],
  },
  sad: {
    aliases: ['sad content', 'depressing', 'sad or depressing', 'depression'],
    terms: ['sad', 'sadness', 'depress*', 'heartbreak*', 'heartbroken', 'tragic', 'tragedy', 'grief', 'grieving', 'crying', 'tears', 'emotional', 'breakup', 'lonely', 'loneliness', 'suicid*', 'sad songs'],
  },
  crime: {
    aliases: ['crime-related', 'true crime'],
    terms: ['crime', 'crimes', 'criminal*', 'murder*', 'serial killer*', 'killer*', 'true crime', 'robbery', 'heist', 'kidnap*', 'homicide', 'mugshot*', 'arrested', 'police chase', 'cold case', 'manhunt', 'mafia', 'cartel*'],
  },
  programming: {
    aliases: ['coding', 'code'],
    terms: ['programming', 'programmer*', 'coding', 'coder*', 'code', 'developer*', 'javascript', 'typescript', 'python', 'java', 'rust', 'golang', 'c++', 'c#', 'react', 'node.js', 'nodejs', 'html', 'css', 'sql', 'api', 'apis', 'github', 'git', 'leetcode', 'debugging', 'full stack', 'frontend', 'backend', 'web development', 'algorithm*', 'data structure*'],
  },
  'software development': {
    aliases: ['software', 'software engineering', 'software engineer', 'swe'],
    terms: ['software', 'software engineer*', 'software development', 'software architecture', 'system design', 'devops', 'docker', 'kubernetes', 'microservice*', 'clean code', 'design pattern*', 'refactor*', 'code review', 'open source', 'ci/cd', 'unit test*', 'agile', 'scrum'],
  },
  'computer science': {
    aliases: ['cs', 'comp sci', 'compsci'],
    terms: ['computer science', 'cs50', 'algorithm*', 'data structure*', 'operating system*', 'compiler*', 'computer architecture', 'discrete math*', 'automata', 'networking', 'database*', 'big o', 'recursion', 'complexity'],
  },
  technology: {
    aliases: ['tech'],
    terms: ['technology', 'tech', 'ai', 'artificial intelligence', 'machine learning', 'llm', 'llms', 'gadget*', 'smartphone*', 'chip*', 'semiconductor*', 'robot*', 'cybersecurity', 'linux', 'hardware', 'startup*', 'cloud', 'claude', 'chatgpt', 'gpt'],
  },
  educational: {
    aliases: ['education', 'learning', 'educational content', 'tutorial'],
    terms: ['tutorial*', 'course*', 'lecture*', 'lesson*', 'learn*', 'explained', 'explainer', 'how to', 'guide', 'beginner*', 'crash course', 'masterclass', 'documentary', 'introduction', 'fundamentals', 'university', 'study', 'science', 'math*', 'physics', 'history of'],
  },
  'ambient music': {
    aliases: ['ambient'],
    terms: ['ambient', 'atmospheric', 'drone', 'soundscape*', 'meditation music', 'relaxing music', 'calm music', 'sleep music', 'nature sounds', 'rain sounds'],
  },
  'focus music': {
    aliases: ['concentration music', 'instrumental', 'coding music', 'study music'],
    terms: ['focus', 'concentration', 'deep work', 'study music', 'study with me', 'lofi', 'lo-fi', 'instrumental', 'coding music', 'programming music', 'productivity music', 'brain music', 'binaural', 'gamma', 'alpha waves', 'work music', 'background music', 'flow state'],
  },
};
