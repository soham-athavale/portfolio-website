import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header';
import { ButtonComponent } from '../../shared/components/button/button';
import { SocialIconComponent } from '../../shared/components/social-icon/social-icon';
import { AnalyticsService } from '../../core/services/analytics';

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule, SectionHeaderComponent, ButtonComponent, SocialIconComponent],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  readonly githubUrl   = 'https://github.com/soham';
  readonly linkedinUrl = 'https://linkedin.com/in/soham';

  form: ContactForm = {
    name: '', email: '', subject: '', message: ''
  };

  isSubmitting = false;
  isSubmitted   = false;
  hasError      = false;

  contactInfo = [
    { icon: '📧', label: 'Email',    value: 'soham@email.com', href: 'mailto:soham@email.com' },
    { icon: '📍', label: 'Location', value: 'India',           href: ''                       },
    { icon: '💼', label: 'Status',   value: 'Open to Work',    href: ''                       },
  ];

  constructor(private analytics: AnalyticsService) {}

  onSubmit(): void {
    if (!this.isFormValid()) return;

    this.isSubmitting = true;
    this.hasError     = false;

    // Simulate form submission (wire up to backend/EmailJS when ready)
    setTimeout(() => {
      this.isSubmitting = false;
      this.isSubmitted  = true;
      this.analytics.trackContactSubmit();
      this.resetForm();
    }, 1500);
  }

  isFormValid(): boolean {
    return !!(
      this.form.name.trim() &&
      this.form.email.trim() &&
      this.form.message.trim() &&
      this.isValidEmail(this.form.email)
    );
  }

  private isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  private resetForm(): void {
    this.form = { name: '', email: '', subject: '', message: '' };
  }

  resetSuccess(): void {
    this.isSubmitted = false;
  }
}
