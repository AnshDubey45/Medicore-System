import axios from 'axios';

// 1. Set the base URL for your Spring Boot backend.
const API_BASE_URL = 'http://localhost:8081/api';

// 2. Create an Axios instance.
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// --- MEDICINE ENDPOINTS ---

export const medicineService = {
  // GET /api/medicines
  // Fetches all medicines from the MySQL database
  getAll: async () => {
    try {
      const response = await apiClient.get('/medicines');
      return response.data;
    } catch (error) {
      console.error("Error fetching medicines:", error);
      throw error;
    }
  },

  // POST /api/medicines
  // Saves a new medicine to the MySQL database
  create: async (medicineData) => {
    try {
      const response = await apiClient.post('/medicines', medicineData);
      return response.data;
    } catch (error) {
      console.error("Error creating medicine:", error);
      throw error;
    }
  },

  // DELETE /api/medicines/{id}
  delete: async (id) => {
    try {
      await apiClient.delete(`/medicines/${id}`);
    } catch (error) {
      console.error(`Error deleting medicine ${id}:`, error);
      throw error;
    }
  }
};

// --- BILLING ENDPOINTS ---

export const billingService = {
  // GET /api/bills
  getAll: async () => {
    try {
      const response = await apiClient.get('/bills');
      return response.data;
    } catch (error) {
      console.error("Error fetching bills:", error);
      throw error;
    }
  },

  // POST /api/bills
  // Saves a bill and triggers backend logic to deduct inventory
  create: async (billData) => {
    try {
      const response = await apiClient.post('/bills', billData);
      return response.data;
    } catch (error) {
      console.error("Error creating bill:", error);
      throw error;
    }
  }
};