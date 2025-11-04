import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Patients(){
  const [list, setList] = useState([])
  const [form, setForm] = useState({ name:'', age:'', gender:'', phone:'', address:'', medicalHistory:'' })

  useEffect(()=>{ load() },[])
  const load = async () => { const res = await api.get('/patients'); setList(res.data) }

  const submit = async e => { e.preventDefault(); await api.post('/patients', form); setForm({ name:'', age:'', gender:'', phone:'', address:'', medicalHistory:'' }); load() }

  const remove = async id => { if(!confirm('Delete?')) return; await api.delete(`/patients/${id}`); load() }

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Patients</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-1 bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Add Patient</h3>
          <form onSubmit={submit} className="space-y-2">
            <input required placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full border px-2 py-1" />
            <input placeholder="Age" value={form.age} onChange={e=>setForm({...form,age:e.target.value})} className="w-full border px-2 py-1" />
            <input placeholder="Gender" value={form.gender} onChange={e=>setForm({...form,gender:e.target.value})} className="w-full border px-2 py-1" />
            <input placeholder="Phone" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className="w-full border px-2 py-1" />
            <input placeholder="Address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} className="w-full border px-2 py-1" />
            <textarea placeholder="Medical history" value={form.medicalHistory} onChange={e=>setForm({...form,medicalHistory:e.target.value})} className="w-full border px-2 py-1"></textarea>
            <button className="w-full bg-green-600 text-white py-2 rounded">Add</button>
          </form>
        </div>
        <div className="col-span-2">
          <div className="bg-white p-4 rounded shadow">
            <table className="w-full table-auto">
              <thead><tr><th>Name</th><th>Age</th><th>Phone</th><th>Actions</th></tr></thead>
              <tbody>
                {list.map(p=> (
                  <tr key={p._id} className="border-t">
                    <td>{p.name}</td>
                    <td>{p.age}</td>
                    <td>{p.phone}</td>
                    <td><button className="text-red-600" onClick={()=>remove(p._id)}>Delete</button></td>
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
