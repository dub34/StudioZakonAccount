import type { AuthResponse, LoginRequest, User, FamilyMember, Document, PoliceAppointment, ApplicationStatus } from "../types";

const API_BASE = "https://studiozakoncrm.com/webservice.php";

// Token management
export const getAuthToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('yetiforce_token');
};

export const setAuthToken = (token: string) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('yetiforce_token', token);
};

export const removeAuthToken = () => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('yetiforce_token');
};

// API request helper
async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getAuthToken();
  const credentials = btoa(`custom_client_portal:Cerfgflkf_1`);
  const response = await fetch(`${API_BASE}/${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      'X-API-KEY': 'NT1pPbfVV9mXxDUQArAV5Pc8und4cnHE', //убрать
      'Authorization': `Basic ${credentials}`,
      ...(token && { 'X-TOKEN': token }),
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Authentication API

export async function login(credentials: LoginRequest): Promise<AuthResponse> {
  // TODO: Replace with actual YetiForce API endpoint
  const response = await apiRequest<AuthResponse>('?_container=WebserviceStandard&module=Users&action=Login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });

  if (response?.result) {
    return {
      token: response.result.token,
      user: response?.result
    }
  }

  // Mock implementation for development
  // await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay

  // if (credentials.userName === "demo" && credentials.password === "demo") {
  //   return {
  //     token: "mock_token_123",
  //     user: {
  //       id: "1",
  //       username: "demo",
  //       firstName: "John",
  //       lastName: "Doe",
  //       email: "john.doe@example.com",
  //       phone: "+1234567890",
  //       address: "123 Main St, City, Country"
  //     },
  //     "2faObligatory": false
  //   };
  // }

  throw new Error("Invalid credentials");
}

export async function logout(): Promise<void> {
  // TODO: Call YetiForce logout endpoint
  // await apiRequest('Users/Logout', { method: 'POST' });
  
  removeAuthToken();
}

// User data API
export async function getUserData(): Promise<User> {
  return apiRequest<User>('?_container=WebserviceStandard&module=Users&action=Login');
}

export async function getFamilyMembers(): Promise<FamilyMember[]> {
  // TODO: Replace with actual YetiForce API endpoint
  // return apiRequest<FamilyMember[]>('Contacts/family');
  
  // Mock implementation
  await new Promise(resolve => setTimeout(resolve, 500));
  return [
    {
      id: "2",
      firstName: "Jane",
      lastName: "Doe",
      dateOfBirth: "1990-05-15",
      relationship: "spouse",
      citizenship: "US",
      passportData: "US123456789"
    },
    {
      id: "3",
      firstName: "Bob",
      lastName: "Doe",
      dateOfBirth: "2015-08-20",
      relationship: "child",
      citizenship: "US",
      passportData: "US987654321"
    }
  ];
}

export async function getDocuments(): Promise<Document[]> {
  // TODO: Replace with actual YetiForce API endpoint
  // return apiRequest<Document[]>('Documents');
  
  // Mock implementation
  await new Promise(resolve => setTimeout(resolve, 500));
  return [
    {
      id: "1",
      name: "passport.jpg",
      type: "passport",
      url: "/mock/passport.jpg",
      uploadDate: "2024-01-15"
    },
    {
      id: "2",
      name: "marriage_cert.pdf",
      type: "marriage_certificate",
      url: "/mock/marriage_cert.pdf",
      uploadDate: "2024-01-16"
    }
  ];
}

export async function getPoliceAppointments(): Promise<PoliceAppointment[]> {
  // TODO: Replace with actual YetiForce API endpoint
  // return apiRequest<PoliceAppointment[]>('Appointments/police');
  
  // Mock implementation
  await new Promise(resolve => setTimeout(resolve, 500));
  return [
    {
      id: "1",
      memberName: "John Doe",
      date: "2024-03-15",
      time: "10:00",
      policeStation: "Central Police Station",
      status: "confirmed"
    },
    {
      id: "2",
      memberName: "Jane Doe",
      date: "2024-03-16",
      time: "14:30",
      policeStation: "Central Police Station",
      status: "confirmed"
    }
  ];
}

export async function getApplicationStatuses(): Promise<ApplicationStatus[]> {
  // TODO: Replace with actual YetiForce API endpoint
  // return apiRequest<ApplicationStatus[]>('Applications/status');
  
  // Mock implementation
  await new Promise(resolve => setTimeout(resolve, 500));
  return [
    {
      id: "1",
      memberName: "John Doe",
      status: "processing",
      lastUpdate: "2024-02-28",
      history: [
        { status: "received", date: "2024-02-15", comment: "Application received" },
        { status: "processing", date: "2024-02-28", comment: "Under review" }
      ]
    },
    {
      id: "2",
      memberName: "Jane Doe",
      status: "documents_requested",
      lastUpdate: "2024-03-01",
      history: [
        { status: "received", date: "2024-02-15", comment: "Application received" },
        { status: "documents_requested", date: "2024-03-01", comment: "Additional documents required" }
      ]
    }
  ];
}