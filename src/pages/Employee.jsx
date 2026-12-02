import { useState } from "react";
import EmployeeCard from "./EmployeeCard";
import EmployeeSearch from "./EmployeeSearch";
import "./EmployeeCard.css";
// Employee names here are fictional sample profiles for the demo page.
const Employee = () => {
  const [name,setname] = useState('');
  const [employees] = useState([
  {
    id: 1,
    name: "Fictional Person 01",
    role: "React Developer",
    exp: 5,
    image: "https://i.pravatar.cc/150?img=1"
  },
  {
    id: 2,
    name: "Casey Example",
    role: "Node Developer",
    exp: 4,
    image: "https://i.pravatar.cc/150?img=2"
  },
  {
    id: 3,
    name: "Jamie Placeholder",
    role: "QA Engineer",
    exp: 3,
    image: "https://i.pravatar.cc/150?img=3"
  }, {
    id: 4,
    name: "Jordan Example",
    role: "QA Engineer",
    exp: 3,
    image: "https://i.pravatar.cc/150?img=5"
  }, {
    id: 5,
    name: "Taylor Example",
    role: "Developer",
    exp: 3,
    image: "https://i.pravatar.cc/150?img=4"
  }, {
    id: 6,
    name: "Morgan Example",
    role: "QA Engineer",
    exp: 3,
    image: "https://i.pravatar.cc/150?img=6"
  }, {
    id: 7,
    name: "Riley Example",
    role: "QA Engineer",
    exp: 3,
    image: "https://i.pravatar.cc/150?img=7"
  }
]);

  return (
    <div>
      <div className="search-row">
      <EmployeeSearch  nameChange ={setname}/>
      </div>
      <EmployeeCard item={employees} searchName={name}/>
    </div>
  )
} 


export default Employee
