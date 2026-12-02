import axiosClient from "../components/services/axiosClient";
import { USE_MOCK, simulateDelay } from "./apiConfig";
import { providerMockAdapter } from "./mockAdapters/providerMockAdapter";
export const providerService = {
  async list(params = {}) { if (USE_MOCK) { await simulateDelay(); return { success: true, data: providerMockAdapter.list(params) }; } return (await axiosClient.get("/providers", { params })).data; },
  async create(data) { if (USE_MOCK) { await simulateDelay(); return { success: true, data: providerMockAdapter.create(data) }; } return (await axiosClient.post("/providers", data)).data; },
  async update(id, data) { if (USE_MOCK) { await simulateDelay(); return { success: true, data: providerMockAdapter.update(id, data) }; } return (await axiosClient.put(`/providers/${id}`, data)).data; },
  async deactivate(id) { if (USE_MOCK) { await simulateDelay(); return providerMockAdapter.deactivate(id); } return (await axiosClient.patch(`/providers/${id}/deactivate`)).data; }
};
