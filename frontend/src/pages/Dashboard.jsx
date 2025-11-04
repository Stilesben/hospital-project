import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Dashboard() {
  const [stats, setStats] = useState({ patients:0, doctors:0, appointments: 0, earnings:0 })

  useEffect(()=>{
    async function load(){
      try{
        const [patients, doctors, appointments, bills] = await Promise.all([
          api.get('/patients'),
          api.get('/doctors'),
          api.get('/appointments'),
          api.get('/billing')
        ])
        const earnings = bills.data.reduce((s,b)=> s + (b.totalCost||0), 0)
        setStats({ patients: patients.data.length, doctors: doctors.data.length, appointments: appointments.data.length, earnings })
      }catch(err){
        console.error(err)
      }
    }
    load()
  },[])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-4 gap-4">
        <div className="p-4 bg-white rounded shadow">Total Patients<br/><span className="text-2xl">{stats.patients}</span></div>
        <div className="p-4 bg-white rounded shadow">Total Doctors<br/><span className="text-2xl">{stats.doctors}</span></div>
        <div className="p-4 bg-white rounded shadow">Appointments<br/><span className="text-2xl">{stats.appointments}</span></div>
        <div className="p-4 bg-white rounded shadow">Earnings<br/><span className="text-2xl">${stats.earnings}</span></div>
      </div>
    </div>
  )
}
