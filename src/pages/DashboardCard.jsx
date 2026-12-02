
import { useState,useEffect } from "react";
import "./EmployeeCard.css";


import {
FcPortraitMode,
FcCalendar,
FcCurrencyExchange,
FcBusinessman
} from "react-icons/fc";

const DashboardCard = () => {
    
const [data,setData] = useState(null);



const getDashboardData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([{
    name:'Patient',
    count:'20',
    icon:<FcPortraitMode/>
},{
     name:'Appointment',
    count:'40',
    icon:<FcCalendar/>
},{
     name:'Revenue',
    count:'2000',
    icon:<FcCurrencyExchange/>
},{
     name:'Doctors',
    count:'15',
    icon:<FcBusinessman/>
}]);
    }, 2000); // 2 seconds
  });
};

const getDashboardAsyncData = async () =>
{
const res = await getDashboardData();
setData(res);
}

useEffect(()=>
{
getDashboardAsyncData();
},[])


return( 
    <>
  {data ? (
    <>
{data.map((item)=>(

    <div className="card_style1">
   <span> 
 {item.icon}
    {item.name}</span>
    <span>{item.count}</span>
    </div>

  
))}
</>
  ):<h2 className="welcome_text">
    Loading Dashboard...
  </h2>
}
</>
)}

export default DashboardCard