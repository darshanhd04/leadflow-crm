import api from "./api";

/* ======================================================
   AUTH HEADER
====================================================== */

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

/* ======================================================
   LEADS
====================================================== */

// Get all leads (Search + Filter + Sort + Pagination)
export const getAllLeads = async (params = {}) => {
  const { data } = await api.get("/leads", {
    ...getAuthHeaders(),
    params,
  });

  return data;
};

// Get lead by ID
export const getLeadById = async (id) => {
  const { data } = await api.get(`/leads/${id}`, getAuthHeaders());

  return data;
};

// Create Lead
export const createLead = async (leadData) => {
  const { data } = await api.post(
    "/leads",
    leadData,
    getAuthHeaders()
  );

  return data;
};

// Update Lead
export const updateLead = async (id, leadData) => {
  const { data } = await api.put(
    `/leads/${id}`,
    leadData,
    getAuthHeaders()
  );

  return data;
};

// Delete Lead
export const deleteLead = async (id) => {
  const { data } = await api.delete(
    `/leads/${id}`,
    getAuthHeaders()
  );

  return data;
};

/* ======================================================
   NOTES
====================================================== */

// Get Notes
export const getLeadNotes = async (leadId) => {
  const { data } = await api.get(
    `/leads/${leadId}/notes`,
    getAuthHeaders()
  );

  return data;
};

// Add Note
export const addLeadNote = async (leadId, noteData) => {
  const { data } = await api.post(
    `/leads/${leadId}/notes`,
    noteData,
    getAuthHeaders()
  );

  return data;
};

// Update Note
export const updateLeadNote = async (noteId, noteData) => {
  const { data } = await api.put(
    `/notes/${noteId}`,
    noteData,
    getAuthHeaders()
  );

  return data;
};

// Delete Note
export const deleteLeadNote = async (noteId) => {
  const { data } = await api.delete(
    `/notes/${noteId}`,
    getAuthHeaders()
  );

  return data;
};

/* ======================================================
   ACTIVITIES
====================================================== */

// Get Activities
export const getLeadActivities = async (leadId) => {
  const { data } = await api.get(
    `/leads/${leadId}/activities`,
    getAuthHeaders()
  );

  return data;
};