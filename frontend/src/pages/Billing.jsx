import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Billing(){
  const [list, setList] = useState([])
  const [patients, setPatients] = useState([])
  const [form, setForm] = useState({ patient:'', appointment:'', service:'', totalCost:0, paymentStatus:'pending' })

  useEffect(()=>{ load() },[])
  const load = async () => {
    const [b, p] = await Promise.all([api.get('/billing'), api.get('/patients')])
    setList(b.data); setPatients(p.data)
  }

  const submit = async e => { e.preventDefault(); await api.post('/billing', form); setForm({ patient:'', appointment:'', service:'', totalCost:0, paymentStatus:'pending' }); load() }
  const remove = async id => { if(!confirm('Delete?')) return; await api.delete(`/billing/${id}`); load() }

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Billing</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-1 bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Create Bill</h3>
          <form onSubmit={submit} className="space-y-2">
            <select value={form.patient} onChange={e=>setForm({...form,patient:e.target.value})} className="w-full border px-2 py-1">
              <option value="">Select patient</option>
              {patients.map(p=> <option key={p._id} value={p._id}>{p.name}</option>)}
            </select>
            <input placeholder="Service" value={form.service} onChange={e=>setForm({...form,service:e.target.value})} className="w-full border px-2 py-1" />
            <input type="number" placeholder="Total" value={form.totalCost} onChange={e=>setForm({...form,totalCost:Number(e.target.value)})} className="w-full border px-2 py-1" />
            <select value={form.paymentStatus} onChange={e=>setForm({...form,paymentStatus:e.target.value})} className="w-full border px-2 py-1">
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="partial">Partial</option>
            </select>
            <button className="w-full bg-green-600 text-white py-2 rounded">Create</button>
          </form>
        </div>
        <div className="col-span-2">
          <div className="bg-white p-4 rounded shadow">
            <table className="w-full table-auto">
              <thead><tr><th>Patient</th><th>Service</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {list.map(b=> (
                  <tr key={b._id} className="border-t">
                    <td>{b.patient?.name}</td>
                    <td>{b.service}</td>
                    <td>${b.totalCost}</td>
                    <td>{b.paymentStatus}</td>
                    <td><button className="text-red-600" onClick={()=>remove(b._id)}>Delete</button></td>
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
