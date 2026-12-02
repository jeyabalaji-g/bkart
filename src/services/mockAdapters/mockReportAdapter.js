import {
  getStoredAppointments,
  getStoredInvoices
} from "./storage";
import { PatientData } from "../../components/data/patientData";

export const mockReportAdapter = {
  getOverview: async () => {
    const appointments = getStoredAppointments();
    const invoices = getStoredInvoices();
    const patients = PatientData;

    const totalPatients = patients.length;
    // New patients this month
    const newPatients = Math.max(3, Math.round(totalPatients * 0.3));

    const totalAppointments = appointments.length;
    const completedAppointments = appointments.filter((a) => a.status === "Completed").length;
    const cancelledAppointments = appointments.filter((a) => a.status === "Cancelled").length;

    let totalRevenue = 0;
    let totalBilled = 0;
    invoices.forEach((inv) => {
      if (inv.status !== "Cancelled") {
        totalRevenue += Number(inv.paidAmount) || 0;
        totalBilled += Number(inv.totalAmount) || 0;
      }
    });

    const collectionRate = totalBilled > 0 ? Number(((totalRevenue / totalBilled) * 100).toFixed(1)) : 100;

    return {
      success: true,
      data: {
        totalPatients,
        newPatients,
        totalAppointments,
        completedAppointments,
        cancelledAppointments,
        totalRevenue: Number(totalRevenue.toFixed(2)),
        totalBilled: Number(totalBilled.toFixed(2)),
        collectionRate
      }
    };
  },

  getPatientRegistrationReport: async () => {
    const patients = PatientData;

    // Monthly registration trend
    const registrationTrend = [
      { label: "Jun", value: 12 },
      { label: "Jul", value: 16 },
      { label: "Aug", value: 14 },
      { label: "Sep", value: 22 },
      { label: "Oct", value: 19 },
      { label: "Nov", value: patients.length }
    ];

    // Gender breakdown
    const maleCount = patients.filter((p) => p.gender === "Male").length;
    const femaleCount = patients.filter((p) => p.gender === "Female").length;
    const otherCount = patients.length - maleCount - femaleCount;

    const genderDistribution = [
      {
        label: "Male",
        value: maleCount,
        percentage: Number(((maleCount / patients.length) * 100).toFixed(1)),
        color: "#0061F2"
      },
      {
        label: "Female",
        value: femaleCount,
        percentage: Number(((femaleCount / patients.length) * 100).toFixed(1)),
        color: "#E11D48"
      }
    ];

    if (otherCount > 0) {
      genderDistribution.push({
        label: "Other",
        value: otherCount,
        percentage: Number(((otherCount / patients.length) * 100).toFixed(1)),
        color: "#8B5CF6"
      });
    }

    // Age groups
    const ageGroups = [
      { group: "18-25 yrs", count: patients.filter((p) => p.age >= 18 && p.age <= 25).length },
      { group: "26-30 yrs", count: patients.filter((p) => p.age >= 26 && p.age <= 30).length },
      { group: "31-40 yrs", count: patients.filter((p) => p.age >= 31 && p.age <= 40).length },
      { group: "41-50 yrs", count: patients.filter((p) => p.age >= 41 && p.age <= 50).length },
      { group: "50+ yrs", count: patients.filter((p) => p.age > 50).length }
    ];

    return {
      success: true,
      data: {
        registrationTrend,
        genderDistribution,
        ageGroups,
        totalRegistered: patients.length
      }
    };
  },

  getAppointmentReport: async ({ provider } = {}) => {
    let appointments = getStoredAppointments();

    if (provider && provider !== "All") {
      appointments = appointments.filter((a) => a.providerName === provider);
    }

    // By Provider
    const providerMap = {};
    appointments.forEach((a) => {
      const p = a.providerName || "Unassigned";
      if (!providerMap[p]) {
        providerMap[p] = {
          provider: p,
          department: a.department || "General",
          total: 0,
          completed: 0,
          cancelled: 0
        };
      }
      providerMap[p].total += 1;
      if (a.status === "Completed") providerMap[p].completed += 1;
      if (a.status === "Cancelled") providerMap[p].cancelled += 1;
    });

    const byProvider = Object.values(providerMap);

    // By Department
    const deptMap = {};
    appointments.forEach((a) => {
      const d = a.department || "General Medicine";
      deptMap[d] = (deptMap[d] || 0) + 1;
    });

    const byDepartment = Object.keys(deptMap).map((d) => ({
      label: d,
      value: deptMap[d]
    }));

    return {
      success: true,
      data: {
        byProvider,
        byDepartment,
        totalAppointments: appointments.length
      }
    };
  },

  getAppointmentStatusReport: async () => {
    const appointments = getStoredAppointments();
    const total = appointments.length || 1;

    const statusCounts = {
      Completed: 0,
      Confirmed: 0,
      Scheduled: 0,
      "Checked In": 0,
      "In Progress": 0,
      Cancelled: 0,
      "No Show": 0
    };

    appointments.forEach((a) => {
      if (statusCounts[a.status] !== undefined) {
        statusCounts[a.status] += 1;
      }
    });

    const statusColors = {
      Completed: "#10B981",
      Confirmed: "#0061F2",
      Scheduled: "#3B82F6",
      "Checked In": "#8B5CF6",
      "In Progress": "#F59E0B",
      Cancelled: "#EF4444",
      "No Show": "#6B7280"
    };

    const statuses = Object.keys(statusCounts).map((key) => ({
      status: key,
      label: key,
      value: statusCounts[key],
      percentage: Number(((statusCounts[key] / total) * 100).toFixed(1)),
      color: statusColors[key]
    }));

    return {
      success: true,
      data: {
        statuses,
        totalAppointments: total
      }
    };
  },

  getRevenueReport: async () => {
    const invoices = getStoredInvoices();

    // Group or generate monthly billed vs collected
    const monthlyRevenue = [
      { label: "Jun", billed: 2400, collected: 2100 },
      { label: "Jul", billed: 3100, collected: 2800 },
      { label: "Aug", billed: 2900, collected: 2600 },
      { label: "Sep", billed: 3600, collected: 3200 },
      { label: "Oct", billed: 4200, collected: 3800 },
      { label: "Nov", billed: 0, collected: 0 }
    ];

    // Compute November from actual invoices
    let novBilled = 0;
    let novCollected = 0;
    invoices.forEach((inv) => {
      if (inv.status !== "Cancelled") {
        novBilled += Number(inv.totalAmount) || 0;
        novCollected += Number(inv.paidAmount) || 0;
      }
    });

    monthlyRevenue[5].billed = Number(novBilled.toFixed(0));
    monthlyRevenue[5].collected = Number(novCollected.toFixed(0));

    const totalBilled = monthlyRevenue.reduce((acc, m) => acc + m.billed, 0);
    const totalCollected = monthlyRevenue.reduce((acc, m) => acc + m.collected, 0);
    const collectionRate = totalBilled > 0 ? Number(((totalCollected / totalBilled) * 100).toFixed(1)) : 100;

    return {
      success: true,
      data: {
        monthlyRevenue,
        totalBilled,
        totalCollected,
        collectionRate
      }
    };
  },

  getBillingReport: async () => {
    const invoices = getStoredInvoices();

    let paid = 0;
    let partial = 0;
    let pending = 0;
    let overdue = 0;
    let draft = 0;
    let cancelled = 0;

    invoices.forEach((i) => {
      if (i.status === "Paid") paid += 1;
      else if (i.status === "Partially Paid") partial += 1;
      else if (i.status === "Pending") pending += 1;
      else if (i.status === "Overdue") overdue += 1;
      else if (i.status === "Draft") draft += 1;
      else if (i.status === "Cancelled") cancelled += 1;
    });

    const statusBreakdown = [
      { label: "Paid", value: paid, color: "#10B981" },
      { label: "Partially Paid", value: partial, color: "#8B5CF6" },
      { label: "Pending", value: pending, color: "#3B82F6" },
      { label: "Overdue", value: overdue, color: "#EF4444" },
      { label: "Draft", value: draft, color: "#6B7280" }
    ];

    const totalActive = invoices.filter((i) => i.status !== "Cancelled");
    const totalAmount = totalActive.reduce((sum, i) => sum + (Number(i.totalAmount) || 0), 0);
    const avgInvoiceAmount = totalActive.length > 0 ? Number((totalAmount / totalActive.length).toFixed(2)) : 0;

    return {
      success: true,
      data: {
        totalInvoices: invoices.length,
        statusBreakdown,
        avgInvoiceAmount,
        cancelledCount: cancelled
      }
    };
  },

  getOutstandingPaymentsReport: async () => {
    const invoices = getStoredInvoices();
    const today = new Date();

    const agingBuckets = [
      { label: "Current (0-30 days)", amount: 0, count: 0, color: "#10B981" },
      { label: "31-60 days", amount: 0, count: 0, color: "#F59E0B" },
      { label: "61-90 days", amount: 0, count: 0, color: "#EF4444" },
      { label: "90+ days Overdue", amount: 0, count: 0, color: "#7F1D1D" }
    ];

    const overdueList = [];

    invoices.forEach((inv) => {
      const balance = Number(inv.balance) || 0;
      if (balance > 0 && inv.status !== "Cancelled") {
        const due = new Date(inv.dueDate);
        const diffTime = today - due;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays <= 30) {
          agingBuckets[0].amount += balance;
          agingBuckets[0].count += 1;
        } else if (diffDays <= 60) {
          agingBuckets[1].amount += balance;
          agingBuckets[1].count += 1;
        } else if (diffDays <= 90) {
          agingBuckets[2].amount += balance;
          agingBuckets[2].count += 1;
        } else {
          agingBuckets[3].amount += balance;
          agingBuckets[3].count += 1;
        }

        if (diffDays > 0) {
          overdueList.push({
            invoiceId: inv.id,
            patientName: inv.patientName,
            patientId: inv.patientId,
            daysOverdue: diffDays,
            amount: balance,
            phone: inv.patientPhone || "N/A"
          });
        }
      }
    });

    agingBuckets.forEach((b) => {
      b.amount = Number(b.amount.toFixed(2));
      b.value = b.amount;
    });

    overdueList.sort((a, b) => b.daysOverdue - a.daysOverdue);

    return {
      success: true,
      data: {
        agingBuckets,
        overdueList,
        totalOutstanding: Number(agingBuckets.reduce((sum, b) => sum + b.amount, 0).toFixed(2))
      }
    };
  }
};
