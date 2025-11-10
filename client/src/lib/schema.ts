export type Volunteer = {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  skills: string;
  availability: string;
  message?: string | null;
  createdAt: string | Date;
};

