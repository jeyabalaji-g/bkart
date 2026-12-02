import React from 'react'
import {ActivityData} from '../data/ActivityData';

export const getActivities = () =>{
        return new Promise((resolve)=>{
            setTimeout(()=>{
                resolve(ActivityData);
            }, 2000);
        });
    };