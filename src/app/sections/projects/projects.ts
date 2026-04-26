import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../models/project.model';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header';
import { ProjectCardComponent } from '../../shared/components/project-card/project-card';


@Component({
  selector: 'app-projects',
  imports: [CommonModule, SectionHeaderComponent, ProjectCardComponent],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {

  projects: Project[] = [
    {
      id: 1,
      title: 'Intelligent Waste Classifier',
      description: 'An AI-powered waste classification system using image recognition to identify and categorize waste into recyclable, organic, and hazardous types, promoting smarter waste management.',
      techStack: ['Angular', 'Python', 'TensorFlow', 'AWS S3', 'REST API'],
      githubUrl: 'https://github.com/soham/waste-classifier',
      liveUrl: '',
      featured: true,
    },
    {
      id: 2,
      title: 'Air Quality Prediction using ML',
      description: 'A machine learning system that predicts air quality index (AQI) using historical sensor data, weather patterns, and deep learning models to provide accurate environmental forecasts.',
      techStack: ['Python', 'Scikit-learn', 'Pandas', 'Angular', 'Chart.js'],
      githubUrl: 'https://github.com/soham/air-quality-ml',
      liveUrl: '',
      featured: true,
    },
    {
      id: 3,
      title: 'Cloud File Storage Platform',
      description: 'A scalable file storage solution built on AWS S3 with features like secure file uploads, folder organization, sharing links, access controls, and real-time usage analytics.',
      techStack: ['Angular', 'AWS S3', 'Node.js', 'TypeScript', 'Docker'],
      githubUrl: 'https://github.com/soham/cloud-storage',
      liveUrl: '',
      featured: true,
    },
  ];
}
