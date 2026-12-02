import axiosClient from "../components/services/axiosClient";
import { USE_MOCK, simulateDelay } from "./apiConfig";
import { patientRecordMockAdapter } from "./mockAdapters/patientRecordMockAdapter";

export const patientRecordService = {
  async list(params = {}) {
    if (USE_MOCK) { await simulateDelay(); return { success: true, data: patientRecordMockAdapter.list(params) }; }
    return (await axiosClient.get("/patient-records", { params })).data;
  },
  async search(search) { return this.list({ search, page: 1, limit: 20, status: "Active" }); },
  async get(id) {
    if (USE_MOCK) { await simulateDelay(); return { success: true, data: patientRecordMockAdapter.get(id) }; }
    return (await axiosClient.get(`/patient-records/${id}`)).data;
  },
  async create(data) {
    if (USE_MOCK) { await simulateDelay(); return { success: true, data: patientRecordMockAdapter.create(data), message: "Patient created" }; }
    return (await axiosClient.post("/patient-records", data)).data;
  },
  async update(id, data) {
    if (USE_MOCK) { await simulateDelay(); return { success: true, data: patientRecordMockAdapter.update(id, data), message: "Patient updated" }; }
    return (await axiosClient.put(`/patient-records/${id}`, data)).data;
  },
  async deactivate(id) {
    if (USE_MOCK) { await simulateDelay(); return patientRecordMockAdapter.deactivate(id); }
    return (await axiosClient.patch(`/patient-records/${id}/deactivate`)).data;
  }
};
