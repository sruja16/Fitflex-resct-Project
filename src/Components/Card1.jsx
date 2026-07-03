import React,{useState} from 'react'

const Card1 = () => {
    let [members,setMembers]=useState(5)
    let [revenue,setRevenue]=useState(10000)
    let [ptRequest,setPtRequest]=useState(2)
  return (
    <div className="card-container">
        <aside className="cards">
            <h2 className="card-number">{members}</h2>
            <p className="card-text">Members</p>
        </aside>
        <aside className="cards">
            <h2 className="card-number">{revenue}</h2>
            <p className="card-text">Revenue</p>
        </aside>
        <aside className="cards">
            <h2 className="card-number">{ptRequest}</h2>
            <p className="card-text">Personal Training Requests</p>
        </aside>
    </div>

  )
}

export default Card1
