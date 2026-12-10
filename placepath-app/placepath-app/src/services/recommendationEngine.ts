import type { StudentProfile, RecommendationItem, Company, ResourceItem, CourseItem } from '../types';

export class RecommendationEngine {
  public static generateRecommendations(
    profile: StudentProfile,
    companies: Company[],
    _resources: ResourceItem[],
    _courses: CourseItem[] = []
  ): RecommendationItem[] {
    const { onboarding, weakTopics, interestScores } = profile;
    const activeInterests = onboarding.careerInterests || [];

    const recommendations: RecommendationItem[] = [];

    // 1. Weak Topics Boost Recommendations (Highest Priority)
    if (weakTopics.length > 0) {
      weakTopics.forEach((topic) => {
        recommendations.push({
          id: `rec_weak_${topic}`,
          title: `${topic} Weak-Topic Practice Quiz`,
          type: 'quiz',
          topic,
          difficulty: 'Beginner',
          description: `You recently scored under 60% in ${topic}. Take this targeted quiz to strengthen your accuracy.`,
          reason: `Recommended because your ${topic} accuracy needs improvement based on recent quiz performance.`,
          score: 95,
          badge: 'Weak Area Fix',
          link: 'quiz',
          targetId: topic
        });
      });
    }

    // 2. Multi-Career Interest Course & Resource Recommendations
    activeInterests.forEach((interest) => {
      if (interest === 'Software Development' || interest === 'Testing / QA') {
        recommendations.push({
          id: `rec_interest_dsa_${interest}`,
          title: 'Data Structures & Algorithmic Practice',
          type: 'coding',
          topic: 'DSA',
          difficulty: 'Intermediate',
          description: 'Master Arrays, Linked Lists, Trees, and DP problem-solving for top tech roles.',
          reason: `Recommended because you selected "${interest}" as one of your target career domains.`,
          score: 90,
          badge: 'Core Skill',
          link: 'coding',
          targetId: 'DSA'
        });
      }

      if (interest === 'Data Analytics' || interest === 'Business Analysis' || interest === 'Finance') {
        recommendations.push({
          id: `rec_interest_sql_${interest}`,
          title: 'Advanced SQL & Data Analytics Bootcamp',
          type: 'course',
          topic: 'SQL',
          difficulty: 'Intermediate',
          description: 'Master GROUP BY, Window Functions, CTEs, and database query optimization.',
          reason: `Recommended because you selected "${interest}" as one of your target career domains.`,
          score: 88,
          badge: 'Domain Match',
          link: 'courses',
          targetId: 'course_sql_analytics'
        });
      }

      if (interest === 'AI/ML' || interest === 'Data Science') {
        recommendations.push({
          id: `rec_interest_ml_${interest}`,
          title: 'Python for Machine Learning & Data Science',
          type: 'course',
          topic: 'Python',
          difficulty: 'Intermediate',
          description: 'Practice Pandas, NumPy, Scikit-Learn model building, and evaluation metrics.',
          reason: `Recommended because you selected "${interest}" as one of your target career domains.`,
          score: 92,
          badge: 'AI Priority',
          link: 'courses',
          targetId: 'course_py_ds'
        });
      }

      if (interest === 'Cloud Computing' || interest === 'DevOps' || interest === 'Cyber Security') {
        recommendations.push({
          id: `rec_interest_cloud_${interest}`,
          title: 'AWS Cloud & DevOps Infrastructure Essentials',
          type: 'course',
          topic: 'Cloud',
          difficulty: 'Intermediate',
          description: 'Learn EC2, Docker containers, IAM security, and CI/CD deployment pipelines.',
          reason: `Recommended because you selected "${interest}" as one of your target career domains.`,
          score: 89,
          badge: 'Cloud Focus',
          link: 'courses',
          targetId: 'course_cloud_aws'
        });
      }
    });

    // 3. User Interest Clicks Boost (Dynamic Interaction History)
    Object.keys(interestScores).forEach((topic) => {
      const clicks = interestScores[topic];
      if (clicks >= 2) {
        recommendations.push({
          id: `rec_click_${topic}`,
          title: `Explore Top ${topic} Resources & Syllabi`,
          type: 'resource',
          topic,
          description: `You frequently explore ${topic} learning materials on PlacePath.`,
          reason: `Recommended because you interacted with ${topic} resources ${clicks} times recently.`,
          score: 85,
          badge: 'High Interest',
          link: 'resources',
          targetId: topic
        });
      }
    });

    // 4. Target Company Specific Preparation
    onboarding.targetCompanies.forEach((compName) => {
      const matchComp = companies.find(c => c.name.toLowerCase() === compName.toLowerCase());
      if (matchComp) {
        recommendations.push({
          id: `rec_company_${matchComp.id}`,
          title: `${matchComp.name} Selection Syllabi & Previous Qs`,
          type: 'company',
          topic: matchComp.name,
          description: `Explore ${matchComp.name} recruitment process, aptitude patterns, and technical questions.`,
          reason: `Recommended because ${matchComp.name} is in your target dream company list.`,
          score: 87,
          badge: 'Dream Company',
          link: 'company-prep',
          targetId: matchComp.id
        });
      }
    });

    // Sort by recommendation score descending and return top items
    return recommendations.sort((a, b) => b.score - a.score);
  }
}
