import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Skill } from '../../../models/skill.model';

@Component({
  selector: 'app-skill-badge',
  imports: [],
  templateUrl: './skill-badge.html',
  styleUrl: './skill-badge.css',
})
export class SkillBadgeComponent {
  @Input() skill!: Skill;
  @Input() showProficiency: boolean = true;
}
