
const WEIGHTS = {
  skills: 0.5,
  experience: 0.2,
  education: 0.1,
  projects: 0.1,
  relevance: 0.1,
};

export { WEIGHTS };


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

  return Math.round(total * 10) / 10;
}
