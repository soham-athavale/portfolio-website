import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../../models/project.model';
import { ButtonComponent } from '../button/button';

@Component({
  selector: 'app-project-card',
  imports: [CommonModule, ButtonComponent],
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCardComponent {
  @Input() project!: Project;
  @Input() index: number = 0;
}
