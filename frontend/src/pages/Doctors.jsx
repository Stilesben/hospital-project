import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Doctors(){
  const [list, setList] = useState([])
  const [form, setForm] = useState({ name:'', speciality:'', contact:'', department:'' })

  useEffect(()=>{ load() },[])
  const load = async () => { const res = await api.get('/doctors'); setList(res.data) }

  const submit = async e => { e.preventDefault(); await api.post('/doctors', form); setForm({ name:'', speciality:'', contact:'', department:'' }); load() }

  const remove = async id => { if(!confirm('Delete?')) return; await api.delete(`/doctors/${id}`); load() }

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Doctors</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-1 bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Add Doctor</h3>
          <form onSubmit={submit} className="space-y-2">
            <input required placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full border px-2 py-1" />
            <input placeholder="Speciality" value={form.speciality} onChange={e=>setForm({...form,speciality:e.target.value})} className="w-full border px-2 py-1" />
            <input placeholder="Contact" value={form.contact} onChange={e=>setForm({...form,contact:e.target.value})} className="w-full border px-2 py-1" />
            <input placeholder="Department" value={form.department} onChange={e=>setForm({...form,department:e.target.value})} className="w-full border px-2 py-1" />
            <button className="w-full bg-green-600 text-white py-2 rounded">Add</button>
          </form>
        </div>
        <div className="col-span-2">
          <div className="bg-white p-4 rounded shadow">
            <table className="w-full table-auto">
              <thead><tr><th>Name</th><th>Speciality</th><th>Contact</th><th>Actions</th></tr></thead>
              <tbody>
                {list.map(d=> (
                  <tr key={d._id} className="border-t">
                    <td>{d.name}</td>
                    <td>{d.speciality}</td>
                    <td>{d.contact}</td>
                    <td><button className="text-red-600" onClick={()=>remove(d._id)}>Delete</button></td>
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
