import API from "./axios";

/* ================= TYPES ================= */

export type CertificatePriority = "high" | "medium" | "low";

export interface Certificate {
  _id: string;
  title: string;
  description?: string;
  image: string;
  priority: CertificatePriority;
  createdAt: string;
  updatedAt: string;
}

export interface CertificatesResponse {
  success: boolean;
  message: string;
  data: Certificate[];
}

export interface CertificateResponse {
  success: boolean;
  message: string;
  data: Certificate;
}

/* ================= API CALLS ================= */

// GET ALL
export const getCertificates = () =>
  API.get<CertificatesResponse>("/certificates");

// GET BY ID  🔥 FIXED
export const getCertificateById = (id: string) =>
  API.get<CertificateResponse>(`/certificates/${id}`);

// ADD
export const addCertificate = (formData: FormData) =>
  API.post<CertificateResponse>("/certificates", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// UPDATE 🔥 FIXED (use PATCH response type)
export const updateCertificate = (id: string, formData: FormData) =>
  API.patch<CertificateResponse>(`/certificates/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// DELETE
export const deleteCertificate = (id: string) =>
  API.delete<{ success: boolean; message: string }>(`/certificates/${id}`);
