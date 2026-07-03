import React from 'react'
import Card1 from '../Components/Card1'
import Card2 from '../Components/Card2'

const HomePage = () => {
  return (
    <div>
      <section className="homepage-container">
        <aside className="homepage">
          <h1>FitFlex Gym Membership Management</h1>
          <p>Manage Member,Payments,Pt requests at one place</p>
        </aside>
        <Card1/>
        <Card2/>
        
      </section>
    </div>
  )
}

export default HomePage
