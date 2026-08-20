// how much each category counts towards the final score
// these have to add up to 1 (i.e 100%)
const WEIGHTS = {
  skills: 0.5,
  experience: 0.2,
  education: 0.1,
  projects: 0.1,
  relevance: 0.1,
};

export { WEIGHTS };

// takes the category scores the AI gave us and calculates one final score
// we do this ourselves in plain JS instead of asking the AI to do the math,
// that way it's always consistent and we can explain exactly how it works
export function calculateOverallScore(categoryScores) {
  const skillsScore = categoryScores.skills.score;
  const experienceScore = categoryScores.experience.score;
  const educationScore = categoryScores.education.score;
  const projectsScore = categoryScores.projects.score;
  const relevanceScore = categoryScores.relevance.score;

  let total = 0;
  total += skillsScore * WEIGHTS.skills;
  total += experienceScore * WEIGHTS.experience;
  total += educationScore * WEIGHTS.education;
  total += projectsScore * WEIGHTS.projects;
  total += relevanceScore * WEIGHTS.relevance;

  // round to 1 decimal place
  return Math.round(total * 10) / 10;
}
