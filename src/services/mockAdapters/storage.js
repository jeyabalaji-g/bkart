import {
  INITIAL_APPOINTMENTS,
  INITIAL_INVOICES,
  INITIAL_NOTIFICATIONS,
  INITIAL_SETTINGS
} from "./mockData";

const STORAGE_KEYS = {
  APPOINTMENTS: "ehr_mock_appointments",
  INVOICES: "ehr_mock_invoices",
  NOTIFICATIONS: "ehr_mock_notifications",
  SETTINGS: "ehr_mock_settings"
};

const getFromStorage = (key, initialValue) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(initialValue));
      return initialValue;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`Could not read ${key} from storage, using memory fallback`, err);
    return initialValue;
  }
};

const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`Could not write ${key} to storage`, err);
  }
};

export const getStoredAppointments = () => getFromStorage(STORAGE_KEYS.APPOINTMENTS, INITIAL_APPOINTMENTS);
export const setStoredAppointments = (data) => saveToStorage(STORAGE_KEYS.APPOINTMENTS, data);

export const getStoredInvoices = () => getFromStorage(STORAGE_KEYS.INVOICES, INITIAL_INVOICES);
export const setStoredInvoices = (data) => saveToStorage(STORAGE_KEYS.INVOICES, data);

export const getStoredNotifications = () => getFromStorage(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
export const setStoredNotifications = (data) => saveToStorage(STORAGE_KEYS.NOTIFICATIONS, data);

export const getStoredSettings = () => getFromStorage(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS);
export const setStoredSettings = (data) => saveToStorage(STORAGE_KEYS.SETTINGS, data);

export const resetStoredData = () => {
  setStoredAppointments(INITIAL_APPOINTMENTS);
  setStoredInvoices(INITIAL_INVOICES);
  setStoredNotifications(INITIAL_NOTIFICATIONS);
  setStoredSettings(INITIAL_SETTINGS);
};
