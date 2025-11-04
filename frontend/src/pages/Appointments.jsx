import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Appointments(){
  const [list, setList] = useState([])
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [form, setForm] = useState({ patient:'', doctor:'', datetime: '' })

  useEffect(()=>{ load() },[])
  const load = async () => {
    const [ap, pa, dr] = await Promise.all([api.get('/appointments'), api.get('/patients'), api.get('/doctors')])
    setList(ap.data); setPatients(pa.data); setDoctors(dr.data)
  }

  const submit = async e => { e.preventDefault(); await api.post('/appointments', form); setForm({ patient:'', doctor:'', datetime: '' }); load() }
  const remove = async id => { if(!confirm('Delete?')) return; await api.delete(`/appointments/${id}`); load() }

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Appointments</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-1 bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Book Appointment</h3>
          <form onSubmit={submit} className="space-y-2">
            <select value={form.patient} onChange={e=>setForm({...form,patient:e.target.value})} className="w-full border px-2 py-1">
              <option value="">Select patient</option>
              {patients.map(p=> <option key={p._id} value={p._id}>{p.name}</option>)}
            </select>
            <select value={form.doctor} onChange={e=>setForm({...form,doctor:e.target.value})} className="w-full border px-2 py-1">
              <option value="">Select doctor</option>
              {doctors.map(d=> <option key={d._id} value={d._id}>{d.name} - {d.speciality}</option>)}
            </select>
            <input type="datetime-local" value={form.datetime} onChange={e=>setForm({...form,datetime:e.target.value})} className="w-full border px-2 py-1" />
            <button className="w-full bg-green-600 text-white py-2 rounded">Book</button>
          </form>
        </div>
        <div className="col-span-2">
          <div className="bg-white p-4 rounded shadow">
            <table className="w-full table-auto">
              <thead><tr><th>Patient</th><th>Doctor</th><th>Date/Time</th><th>Actions</th></tr></thead>
              <tbody>
                {list.map(a=> (
                  <tr key={a._id} className="border-t">
                    <td>{a.patient?.name}</td>
                    <td>{a.doctor?.name}</td>
                    <td>{new Date(a.datetime).toLocaleString()}</td>
                    <td><button className="text-red-600" onClick={()=>remove(a._id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
