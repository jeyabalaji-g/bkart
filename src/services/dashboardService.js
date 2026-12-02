import axiosClient from "../components/services/axiosClient";
import { USE_MOCK, simulateDelay } from "./apiConfig";
import { dashboardMockAdapter } from "./mockAdapters/dashboardMockAdapter";

const dashboardService = {
  async getSummary(params = {}) {
    if (USE_MOCK) {
      await simulateDelay();
      return dashboardMockAdapter.getSummary(params);
    }
    const response = await axiosClient.get("/dashboard/summary", { params });
    return response.data.data;
  }
};

export default dashboardService;
export const { getSummary } = dashboardService;
