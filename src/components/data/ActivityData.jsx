// All data in this file is entirely fictional and is for frontend UI demonstrations only.
import {
FcPortraitMode,
FcCalendar,
FcCurrencyExchange,
FcBusinessman
} from "react-icons/fc";

// Names in these activity examples are synthetic placeholders for UI demos.
export const ActivityData = [{
    id: 1,
    type: "patient",
    title: "Patient Registered",
    description: "Fictional Person 01 registered successfully",
    time: "2 mins ago",
    icon: <FcPortraitMode />
},
{
    id: 2,
    type: "appointment",
    title: "Appointment Scheduled",
    description: "Fictional Person 01 has scheduled an appointment with Dr. Fictional Provider",
    time: "1 hour ago",
    icon: <FcCalendar />
},
{
    id: 3,
    type: "lab",
    title: "Lab Report Ready",
    description: "Lab report for Fictional Person 01 is ready for download",
    time: "3 hours ago",
    icon: <FcCurrencyExchange />
},
{
    id: 4,
    type: "prescription",
    title: "Prescription Updated",
    description: "Prescription for Fictional Person 01 has been updated",
    time: "5 hours ago",
    icon: <FcBusinessman />
}];
