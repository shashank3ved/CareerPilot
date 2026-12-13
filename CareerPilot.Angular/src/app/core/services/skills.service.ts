import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API_ENDPOINTS } from '../config/api.config';
import {
  AddStudentSkillRequest,
  ProficiencyLevel,
  Skill,
  StudentSkill,
  UpdateStudentSkillRequest,
} from '../../shared/models';

/**
 * Supports either flattened backend DTOs (`skillName`) or nested (`skill: { name, category }`).
 */
interface RawStudentSkillDto {
  id: string;
  skillId?: string;
  skillName?: string;
  name?: string;
  category?: string;
  proficiencyLevel: ProficiencyLevel;
  updatedAt?: string;
  skill?: {
    id?: string;
    name?: string;
    category?: string;
  };
}

@Injectable({ providedIn: 'root' })
export class SkillsService {
  private readonly http = inject(HttpClient);

  getAllSkills(): Observable<Skill[]> {
    return this.http
      .get<Skill[] | { items: Skill[] }>(API_ENDPOINTS.skills.catalog)
      .pipe(map((res) => (Array.isArray(res) ? res : (res.items ?? []))));
  }

  getStudentSkills(): Observable<StudentSkill[]> {
    return this.http
      .get<RawStudentSkillDto[] | { items: RawStudentSkillDto[] }>(
        API_ENDPOINTS.skills.studentSkills,
      )
      .pipe(
        map((res) => {
          const rows = Array.isArray(res) ? res : (res.items ?? []);
          return rows.map((row) => this.normalizeStudentSkill(row));
        }),
      );
  }

  addStudentSkill(payload: AddStudentSkillRequest): Observable<StudentSkill> {
    return this.http
      .post<RawStudentSkillDto>(API_ENDPOINTS.skills.studentSkills, payload)
      .pipe(map((row) => this.normalizeStudentSkill(row)));
  }

  updateStudentSkill(id: string, payload: UpdateStudentSkillRequest): Observable<StudentSkill> {
    return this.http
      .put<RawStudentSkillDto>(API_ENDPOINTS.skills.studentSkillById(id), payload)
      .pipe(map((row) => this.normalizeStudentSkill(row)));
  }

  deleteStudentSkill(id: string): Observable<void> {
    return this.http.delete<void>(API_ENDPOINTS.skills.studentSkillById(id));
  }

  private normalizeStudentSkill(dto: RawStudentSkillDto): StudentSkill {
    return {
      id: String(dto.id),
      skillId: String(dto.skillId ?? dto.skill?.id ?? dto.id),
      skillName: dto.skillName ?? dto.skill?.name ?? dto.name ?? 'Unnamed Skill',
      category: dto.category ?? dto.skill?.category,
      proficiencyLevel: dto.proficiencyLevel,
      updatedAt: dto.updatedAt,
    };
  }
}
