import react,{useState} from 'react'; 
import './EmployeeCard.css';
const EmployeeSearch = ({nameChange}) => {
    const [name,setName] = useState("");
 const handleChange = (name) =>
 {
setName(name);
nameChange(name);
 }
 
 
    return (
    <div>
        <span>Search Employee</span>
        <input className='search-input' placeholder='Ex. Casey Example' type="text" onChange={(e)=>handleChange(e.target.value)} value={name}/>
    </div>
  )
}

export default EmployeeSearch