import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

// =============================
// Upload PDF
// =============================
export const uploadComplaintPDF = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

// =============================
// Extract Complaint From Text
// =============================
export const uploadComplaintText = async (text) => {
  const response = await api.post("/extract-text", {
    text,
  });

  return response.data;
};

// =============================
// Save Complaint
// =============================
export const saveComplaint = async (complaintData) => {
  const response = await api.post("/complaints", complaintData);
  return response.data;
};

// =============================
// AI Chat
// =============================
export const chatWithAI = async (question, complaint) => {
  const response = await api.post("/chat", {
    question,
    complaint,
  });

  return response.data;
};

export default api;