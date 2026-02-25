import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

// Training API
export const trainCrimeTypeModel = async () => {
  const response = await axios.post(`${API_BASE_URL}/train/crime-type`);
  return response.data;
};

export const trainCriminalKNN = async (nNeighbors = 5) => {
  const response = await axios.post(`${API_BASE_URL}/train/criminal-knn`, {
    n_neighbors: nNeighbors,
  });
  return response.data;
};

export const getTrainingStatus = async () => {
  const response = await axios.get(`${API_BASE_URL}/train/status`);
  return response.data;
};

// Prediction API
export const predictCrimeType = async (data) => {
  const response = await axios.post(`${API_BASE_URL}/predict/crime-type`, data);
  return response.data;
};

export const predictCriminal = async (data) => {
  const response = await axios.post(`${API_BASE_URL}/predict/criminal`, data);
  return response.data;
};

export const getModelsStatus = async () => {
  const response = await axios.get(`${API_BASE_URL}/predict/models/status`);
  return response.data;
};

// Visualization API
export const getHeatmap = async () => {
  const response = await axios.get(`${API_BASE_URL}/visualization/heatmap`);
  return response.data;
};

export const getStatistics = async () => {
  const response = await axios.get(`${API_BASE_URL}/visualization/statistics`);
  return response.data;
};

export const getHourChart = async () => {
  const response = await axios.get(`${API_BASE_URL}/visualization/charts/hour`);
  return response.data;
};

export const getTypeChart = async () => {
  const response = await axios.get(`${API_BASE_URL}/visualization/charts/type`);
  return response.data;
};

export const getMonthlyChart = async () => {
  const response = await axios.get(
    `${API_BASE_URL}/visualization/charts/monthly`
  );
  return response.data;
};

export const getAllVisualizations = async () => {
  const response = await axios.get(`${API_BASE_URL}/visualization/all`);
  return response.data;
};
