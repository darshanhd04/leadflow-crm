import api from "./api";

// Dashboard Summary
export const getSummary = async () => {
  const { data } = await api.get("/analytics/summary");
  return data;
};

// Leads by Status
export const getStatusAnalytics = async () => {
  const { data } = await api.get("/analytics/status");
  return data;
};

// Leads by Source
export const getSourceAnalytics = async () => {
  const { data } = await api.get("/analytics/source");
  return data;
};

// Monthly Lead Trend
export const getMonthlyAnalytics = async () => {
  const { data } = await api.get("/analytics/monthly");
  return data;
};