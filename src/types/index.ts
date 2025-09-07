export interface User {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
  "2faObligatory"?: boolean;
}

export interface LoginRequest {
  userName: string;
  password: string;
  "2faPin"?: string;
}

export interface FamilyMember {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  relationship: string;
  citizenship: string;
  passportData: string;
}

export interface Document {
  id: string;
  name: string;
  type: 'passport' | 'visa' | 'marriage_certificate' | 'birth_certificate';
  url: string;
  uploadDate: string;
}

export interface PoliceAppointment {
  id: string;
  memberName: string;
  date: string;
  time: string;
  policeStation: string;
  status: 'confirmed' | 'rescheduled' | 'cancelled';
}

export interface ApplicationStatus {
  id: string;
  memberName: string;
  status: 'received' | 'processing' | 'documents_requested' | 'approved' | 'rejected';
  lastUpdate: string;
  history: Array<{
    status: string;
    date: string;
    comment?: string;
  }>;
}