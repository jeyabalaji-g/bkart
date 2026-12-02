import React from 'react'
import { appointmentData } from '../data/appointmentData';

export const getAppointments = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
        resolve(appointmentData);
    }, 2000);
  });
};      
