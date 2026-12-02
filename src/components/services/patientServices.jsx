import axiosClient from "./axiosClient";
import { PatientData } from "../data/patientData";

// Local mutable state for offline development mode
let localPatients = [...PatientData];

export const getPatientData = async (
    page = 1,
    limit = 5,
    search = "",
    gender = "All",
    status = "All",
    sortby = "Newest"
) => {
    try {
        const response = await axiosClient.get(
            "/patients/all",
            {
                params: {
                    page,
                    limit,
                    search,
                    gender,
                    status,
                    sortby
                }
            }
        );
        return response.data.data;
    } catch (error) {
        if (!error.response) {
            console.warn("Backend offline, utilizing local patient data adapter.");
            let filtered = [...localPatients];

            if (search) {
                const q = search.toLowerCase();
                filtered = filtered.filter((p) => p.name.toLowerCase().includes(q));
            }

            if (gender && gender !== "All") {
                filtered = filtered.filter((p) => p.gender === gender);
            }

            if (status && status !== "All") {
                filtered = filtered.filter((p) => p.status === status);
            }

            if (sortby === "Newest") {
                filtered.sort((a, b) => b.id - a.id);
            } else if (sortby === "Oldest") {
                filtered.sort((a, b) => a.id - b.id);
            }

            const totalRecords = filtered.length;
            const totalPages = Math.ceil(totalRecords / limit) || 1;
            const startIndex = (page - 1) * limit;
            const paginated = filtered.slice(startIndex, startIndex + limit);

            return {
                patients: paginated,
                totalPages,
                totalRecords,
                currentPage: Number(page)
            };
        }

        console.log(error);
        throw error;
    }
};

export const getPatientById = async (id) => {
    try {
        const response = await axiosClient.get(
            `/patients/byid/${id}`
        );
        return response.data.patient;
    } catch (error) {
        if (!error.response) {
            console.warn("Backend offline, fetching patient from local adapter.");
            const p = localPatients.find((item) => String(item.id) === String(id));
            if (p) {
                return {
                    id: p.id,
                    first_name: p.name?.split(" ")[0] || p.name,
                    last_name: p.name?.split(" ")[1] || "Patient",
                    dob: "1995-05-15T00:00:00.000Z",
                    gender: p.gender || "Male",
                    phone: p.phone || "+0-000-000-0001",
                    email: `${(p.name || "fictional.person").toLowerCase().replace(/\s+/g, ".")}@example.invalid`,
                    blood_group: "O+",
                    address: "Medical Enclave, Suite 4B",
                    status: p.status || "Active",
                    image: p.image || "https://i.pravatar.cc/150?img=12"
                };
            }
        }

        console.log(error);
        throw error;
    }
};

export const addPatient = async (formData) => {
    try {
        const response = await axiosClient.post(
            "/patients/add",
            formData
        );
        return response.data;
    } catch (error) {
        if (!error.response) {
            console.warn("Backend offline, saving patient to local storage adapter.");
            const newPatient = {
                id: localPatients.length + 1,
                name: `${formData.firstName} ${formData.lastName}`,
                age: formData.dob ? new Date().getFullYear() - new Date(formData.dob).getFullYear() : 30,
                gender: formData.gender,
                phone: formData.phone,
                status: formData.status || "Active",
                image: "https://i.pravatar.cc/150?img=15"
            };
            localPatients.unshift(newPatient);
            return { success: true, message: "Patient registered successfully" };
        }

        console.log(error);
        throw error;
    }
};

export const updatePatient = async (formData, id) => {
    try {
        const response = await axiosClient.post(
            `/patients/update/${id}`,
            formData
        );
        return response.data;
    } catch (error) {
        if (!error.response) {
            console.warn("Backend offline, updating patient in local adapter.");
            const index = localPatients.findIndex((p) => String(p.id) === String(id));
            if (index !== -1) {
                localPatients[index] = {
                    ...localPatients[index],
                    name: `${formData.firstName} ${formData.lastName}`,
                    gender: formData.gender,
                    phone: formData.phone,
                    status: formData.status
                };
            }
            return { success: true, message: "Patient updated successfully" };
        }

        console.log(error);
        throw error;
    }
};

export const deletePatient = async (id) => {
    try {
        const response = await axiosClient.delete(
            `/patients/delete/${id}`
        );
        return response.data;
    } catch (error) {
        if (!error.response) {
            console.warn("Backend offline, removing patient from local adapter.");
            localPatients = localPatients.filter((p) => String(p.id) !== String(id));
            return { success: true, message: "Patient removed successfully" };
        }

        console.log(error);
        throw error;
    }
};
