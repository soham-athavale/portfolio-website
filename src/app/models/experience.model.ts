export interface Experience {
    id: number;
    role: string;
    company: string;
    duration: string;
    startDate: string;
    endDate: string | 'Present';
    points: string[];
    techUsed?: string[];
  }