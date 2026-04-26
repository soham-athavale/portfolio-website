import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Certification } from '../../models/certification.model';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header';
import { ButtonComponent } from '../../shared/components/button/button';

@Component({
  selector: 'app-certifications',
  imports: [CommonModule, SectionHeaderComponent, ButtonComponent],
  templateUrl: './certifications.html',
  styleUrl: './certifications.css',
})

export class Certifications {

  certifications: Certification[] = [
    {
      id: 1,
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: '2023',
      credentialUrl: 'https://aws.amazon.com/certification/',
      badgeUrl: '',
    },
    {
      id: 2,
      title: 'Angular Developer Certification',
      issuer: 'Google Developers',
      date: '2023',
      credentialUrl: '',
      badgeUrl: '',
    },
    {
      id: 3,
      title: 'Docker Essentials',
      issuer: 'Docker Inc.',
      date: '2022',
      credentialUrl: '',
      badgeUrl: '',
    },
    {
      id: 4,
      title: 'JavaScript Algorithms & Data Structures',
      issuer: 'freeCodeCamp',
      date: '2022',
      credentialUrl: 'https://www.freecodecamp.org',
      badgeUrl: '',
    },
    {
      id: 5,
      title: 'Git & GitHub Essentials',
      issuer: 'GitHub',
      date: '2022',
      credentialUrl: '',
      badgeUrl: '',
    },
  ];

  getIssuerIcon(issuer: string): string {
    const map: Record<string, string> = {
      'Amazon Web Services': '☁️',
      'Google Developers':   '🅰️',
      'Docker Inc.':         '🐳',
      'freeCodeCamp':        '🏕️',
      'GitHub':              '🐙',
    };
    return map[issuer] ?? '🏆';
  }
}
