import api from "./api";

// Get Auth Headers
const getAuthHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

// ==============================
// Update Follow-up
// ==============================
export const updateFollowUp = async (leadId, followUpData) => {
  const { data } = await api.put(
    `/leads/${leadId}/follow-up`,
    followUpData,
    getAuthHeaders()
  );

  return data;
};

// ==============================
// Mark Follow-up Completed
// ==============================
export const completeFollowUp = async (leadId) => {
  const { data } = await api.patch(
    `/followups/${leadId}/complete`,
    {},
    getAuthHeaders()
  );

  return data;
};

// ==============================
// Today's Follow-ups
// ==============================
export const getTodayFollowUps = async () => {
  const { data } = await api.get(
    "/followups/today",
    getAuthHeaders()
  );

  return data;
};

// ==============================
// Upcoming Follow-ups
// ==============================
export const getUpcomingFollowUps = async () => {
  const { data } = await api.get(
    "/followups/upcoming",
    getAuthHeaders()
  );

  return data;
};

// ==============================
// Overdue Follow-ups
// ==============================
export const getOverdueFollowUps = async () => {
  const { data } = await api.get(
    "/followups/overdue",
    getAuthHeaders()
  );

  return data;
};