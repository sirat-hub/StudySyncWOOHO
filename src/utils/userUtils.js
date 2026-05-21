/**
 * Checks if an email belongs to an educational institute.
 */
export const isInstitutionalEmail = (email) => {
  const institutionalDomains = ['.edu', '.ac.uk', '.edu.pk', '.edu.in', '.edu.au'];
  return institutionalDomains.some(domain => email.toLowerCase().endsWith(domain));
};

/**
 * Calculates compatibility percentage between two users.
 */
export const calculateCompatibility = (userA, userB) => {
  let score = 50; // Base score
  if (userA.level === userB.level) score += 10;
  if (userA.isVerified && userB.isVerified) score += 15;
  const commonSubjects = userA.subjects?.filter(s => userB.subjects?.includes(s)) || [];
  score += (commonSubjects.length * 10);
  return Math.min(score, 100);
};

/**
 * Calculates the user level based on credits and ratings.
 */
export const calculateUserLevel = (credits, rating) => {
  if (credits > 1000 && rating >= 4.5) return 'Master';
  if (credits > 500 && rating >= 4.0) return 'Tutor';
  return 'JR';
};
