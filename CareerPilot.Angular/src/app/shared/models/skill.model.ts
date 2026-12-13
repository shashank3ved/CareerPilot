export type ProficiencyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Skill {
  id: string;
  name: string;
  category?: string;
}

/**
 * Represents a skill linked to the student's profile.
 * Assumption: Backend may return either nested `skill` or flattened `skillName`/`category` fields.
 */
export interface StudentSkill {
  id: string;
  skillId: string;
  skillName: string;
  category?: string;
  proficiencyLevel: ProficiencyLevel;
  updatedAt?: string;
}

export interface AddStudentSkillRequest {
  skillId: string;
  proficiencyLevel: ProficiencyLevel;
}

export interface UpdateStudentSkillRequest {
  proficiencyLevel: ProficiencyLevel;
}
