import { create } from "zustand";
import { AdminState, Student, ApplicationSettings } from "../types";
import toast from "react-hot-toast";

// Mock applicants data
const MOCK_APPLICANTS: Student[] = [
  {
    id: "3",
    name: "Fatima Zahra",
    email: "fatima@test.com",
    role: "student",
    createdAt: "2024-01-15T00:00:00Z",
    registrationStatus: "submitted",
    biodata: {
      fullName: "Fatima Zahra",
      nickname: "Fatima",
      gender: "female",
      birthPlace: "Jakarta",
      birthDate: "2010-05-15",
      religion: "Islam",
      nationality: "Indonesia",
      phone: "08123456789",
      email: "fatima@test.com",
      address: "Jl. Merdeka No. 123",
      postalCode: "12345",
      fatherName: "Abdullah Zahra",
      fatherJob: "Teacher",
      fatherPhone: "08123456780",
      motherName: "Khadijah Zahra",
      motherJob: "Nurse",
      motherPhone: "08123456781",
      previousSchool: "SDN 01 Jakarta",
      desiredLevel: "MTs",
      desiredMajor: "IPA",
    },
  },
  {
    id: "4",
    name: "Muhammad Yusuf",
    email: "yusuf@test.com",
    role: "student",
    createdAt: "2024-01-20T00:00:00Z",
    registrationStatus: "reviewing",
    biodata: {
      fullName: "Muhammad Yusuf",
      nickname: "Yusuf",
      gender: "male",
      birthPlace: "Bandung",
      birthDate: "2009-08-20",
      religion: "Islam",
      nationality: "Indonesia",
      phone: "08198765432",
      email: "yusuf@test.com",
      address: "Jl. Braga No. 456",
      postalCode: "40111",
      fatherName: "Ibrahim Yusuf",
      fatherJob: "Engineer",
      fatherPhone: "08198765433",
      motherName: "Maryam Yusuf",
      motherJob: "Doctor",
      motherPhone: "08198765434",
      previousSchool: "SDN 02 Bandung",
      desiredLevel: "MA",
      desiredMajor: "IPS",
    },
  },
];

const MOCK_SETTINGS: ApplicationSettings[] = [
  {
    id: "1",
    level: "MI",
    requiredFields: ["fullName", "birthDate", "address", "previousSchool"],
    requiredDocuments: ["birth_certificate", "photo", "previous_report"],
    maxFileSize: 5242880, // 5MB
    allowedFileTypes: ["pdf", "jpg", "jpeg", "png"],
    registrationDeadline: "2024-06-30T23:59:59Z",
    isActive: true,
  },
  {
    id: "2",
    level: "MTs",
    requiredFields: [
      "fullName",
      "birthDate",
      "address",
      "previousSchool",
      "desiredMajor",
    ],
    requiredDocuments: [
      "birth_certificate",
      "photo",
      "previous_report",
      "achievement_certificate",
    ],
    maxFileSize: 10485760, // 10MB
    allowedFileTypes: ["pdf", "jpg", "jpeg", "png"],
    registrationDeadline: "2024-06-30T23:59:59Z",
    isActive: true,
  },
  {
    id: "3",
    level: "MA",
    requiredFields: [
      "fullName",
      "birthDate",
      "address",
      "previousSchool",
      "desiredMajor",
    ],
    requiredDocuments: [
      "birth_certificate",
      "photo",
      "previous_report",
      "achievement_certificate",
      "recommendation_letter",
    ],
    maxFileSize: 10485760, // 10MB
    allowedFileTypes: ["pdf", "jpg", "jpeg", "png"],
    registrationDeadline: "2024-07-15T23:59:59Z",
    isActive: true,
  },
];

export const useAdminStore = create<AdminState>()((set, get) => ({
  applicants: MOCK_APPLICANTS,
  settings: MOCK_SETTINGS,
  selectedApplicant: null,

  fetchApplicants: async () => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    set({ applicants: MOCK_APPLICANTS });
  },

  selectApplicant: (applicant: Student) => {
    set({ selectedApplicant: applicant });
  },

  updateApplicantStatus: async (
    applicantId: string,
    status: Student["registrationStatus"]
  ) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    set((state) => ({
      applicants: state.applicants.map((applicant) =>
        applicant.id === applicantId
          ? { ...applicant, registrationStatus: status }
          : applicant
      ),
      selectedApplicant:
        state.selectedApplicant?.id === applicantId
          ? { ...state.selectedApplicant, registrationStatus: status }
          : state.selectedApplicant,
    }));

    toast.success("Applicant status updated successfully");
  },

  updateSettings: async (levelSettings: ApplicationSettings) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    set((state) => ({
      settings: state.settings.map((setting) =>
        setting.level === levelSettings.level ? levelSettings : setting
      ),
    }));

    toast.success("Settings updated successfully");
  },
}));
