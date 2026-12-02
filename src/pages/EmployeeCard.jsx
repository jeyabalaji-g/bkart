import React from 'react'
import "./EmployeeCard.css";

const EmployeeCard = ({item,searchName}) => {
    console.log(item);
    console.log(searchName);
  return (
    <>
    <div>EmployeeCard</div>
  <div className="card">
  {item.filter((ite) =>
    ite.name.toLowerCase().includes(searchName.toLowerCase())
  ).length > 0 ? (
    item
      .filter((ite) =>
        ite.name.toLowerCase().includes(searchName.toLowerCase())
      )
      .map((ite) => (
        <div className="card_style" key={ite.name}>
          <img src={ite.image} alt={ite.name} className="card_img" />

          <div>{ite.name}</div>
          <div>{ite.role}</div>
          <div>{ite.exp} Years</div>
        </div>
      ))
  ) : (
    <div className="card_style">
      <h3>No Data Found</h3>
    </div>
  )}
</div>
    </>
  )
}

export default EmployeeCard