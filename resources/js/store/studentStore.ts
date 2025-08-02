import { create } from "zustand";
import { persist } from "zustand/middleware";
import { StudentState, Biodata, UploadedFile } from "../types";
import toast from "react-hot-toast";

export const useStudentStore = create<StudentState>()(
  persist(
    (set, get) => ({
      biodata: null,
      uploadedFiles: [],
      registrationStatus: "draft",

      updateBiodata: (biodata: Biodata) => {
        set({ biodata });
        toast.success("Biodata updated successfully");
      },

      addUploadedFile: (file: UploadedFile) => {
        set((state) => ({
          uploadedFiles: [...state.uploadedFiles, file],
        }));
        toast.success("File uploaded successfully");
      },

      removeUploadedFile: (fileId: string) => {
        set((state) => ({
          uploadedFiles: state.uploadedFiles.filter((f) => f.id !== fileId),
        }));
        toast.success("File removed successfully");
      },

      updateRegistrationStatus: (status) => {
        set({ registrationStatus: status });

        const messages = {
          submitted: "Application submitted successfully!",
          reviewing: "Your application is being reviewed",
          accepted: "Congratulations! Your application has been accepted",
          rejected: "Sorry, your application was not accepted",
        };

        if (messages[status]) {
          toast.success(messages[status]);
        }
      },
    }),
    {
      name: "student-storage",
    }
  )
);
