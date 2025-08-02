export interface User {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  createdAt: string;
}

export interface Student extends User {
  role: "student";
  registrationStatus:
    | "draft"
    | "submitted"
    | "reviewing"
    | "accepted"
    | "rejected";
  biodata?: Biodata;
  uploadedFiles?: UploadedFile[];
  examCardGenerated?: boolean;
}

export interface Admin extends User {
  role: "admin";
  permissions: string[];
}

export interface Biodata {
  // Personal Info
  fullName: string;
  nickname: string;
  gender: "male" | "female";
  birthPlace: string;
  birthDate: string;
  religion: string;
  nationality: string;

  // Contact Info
  phone: string;
  email: string;
  address: string;
  postalCode: string;

  // Parent Info
  fatherName: string;
  fatherJob: string;
  fatherPhone: string;
  motherName: string;
  motherJob: string;
  motherPhone: string;

  // School Info
  previousSchool: string;
  desiredLevel: "MI" | "MTs" | "MA";
  desiredMajor?: string;
}

export interface UploadedFile {
  file: File;
  category: "logo" | "brochure" | "guide" | "login_background";
}

export interface ApplicationSettings {
  id: string;
  level: "MI" | "MTs" | "MA";
  requiredFields: string[];
  requiredDocuments: string[];
  maxFileSize: number;
  allowedFileTypes: string[];
  registrationDeadline: string;
  isActive: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

export interface StudentState {
  biodata: Biodata | null;
  uploadedFiles: UploadedFile[];
  registrationStatus: Student["registrationStatus"];
  updateBiodata: (biodata: Biodata) => void;
  addUploadedFile: (file: UploadedFile) => void;
  removeUploadedFile: (fileId: string) => void;
  updateRegistrationStatus: (status: Student["registrationStatus"]) => void;
}

export interface AdminState {
  applicants: Student[];
  settings: ApplicationSettings[];
  selectedApplicant: Student | null | any;
  fetchApplicants: () => Promise<void>;
  selectApplicant: (applicant: Student) => void;
  updateApplicantStatus: (
    applicantId: string,
    status: Student["registrationStatus"]
  ) => Promise<void>;
  updateSettings: (levelSettings: ApplicationSettings) => Promise<void>;
}
