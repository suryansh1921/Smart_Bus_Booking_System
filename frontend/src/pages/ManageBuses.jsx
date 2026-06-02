import { Plus, Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios.js';
import Loading from '../components/Loading.jsx';

const emptyForm = {
  busName: '',
  busNumber: '',
  source: '',
  destination: '',
  departureTime: '',
  arrivalTime: '',
  price: '',
  totalSeats: '',
  busType: 'AC',
  availableDates: ''
};

const ManageBuses = () => {
  const [buses, setBuses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      setBuses((await api.get('/buses')).data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not load buses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const payload = () => ({
    ...form,
    price: Number(form.price),
    totalSeats: Number(form.totalSeats),
    availableDates: form.availableDates.split(',').map((date) => date.trim()).filter(Boolean)
  });

  const save = async (event) => {
    event.preventDefault();
    try {
      if (editing) await api.put(`/buses/${editing}`, payload());
      else await api.post('/buses', payload());
      toast.success(editing ? 'Bus updated' : 'Bus added');
      setForm(emptyForm);
      setEditing(null);
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Save failed');
    }
  };

  const edit = (bus) => {
    setEditing(bus._id);
    setForm({
      busName: bus.busName,
      busNumber: bus.busNumber,
      source: bus.source,
      destination: bus.destination,
      departureTime: bus.departureTime,
      arrivalTime: bus.arrivalTime,
      price: bus.price,
      totalSeats: bus.totalSeats,
      busType: bus.busType,
      availableDates: bus.availableDates.map((date) => date.slice(0, 10)).join(', ')
    });
  };

  const remove = async (id) => {
    try {
      await api.delete(`/buses/${id}`);
      toast.success('Bus disabled');
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete failed');
    }
  };

  if (loading) return <Loading label="Loading buses" />;

  return (
    <div className="grid gap-5 lg:grid-cols-[380px_1fr]">
      <form onSubmit={save} className="panel h-fit p-5">
        <h1 className="flex items-center gap-2 text-xl font-bold"><Plus size={18} />{editing ? 'Edit Bus' : 'Add Bus'}</h1>
        <div className="mt-4 grid gap-3">
          {['busName', 'busNumber', 'source', 'destination', 'departureTime', 'arrivalTime', 'price', 'totalSeats'].map((key) => (
            <input key={key} className="field" placeholder={key} value={form[key]} onChange={(e) => update(key, e.target.value)} />
          ))}
          <select className="field" value={form.busType} onChange={(e) => update('busType', e.target.value)}>
            <option>AC</option><option>Non-AC</option><option>Sleeper</option>
          </select>
          <input className="field" placeholder="Dates: 2026-06-03, 2026-06-04" value={form.availableDates} onChange={(e) => update('availableDates', e.target.value)} />
          <button className="btn-primary"><Save size={16} />Save bus</button>
        </div>
      </form>
      <section className="space-y-3">
        {buses.map((bus) => (
          <article key={bus._id} className="panel p-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="font-bold">{bus.busName}</h3>
                <p className="text-sm text-gray-600">{bus.busNumber} | {bus.source} to {bus.destination} | {bus.busType} | Rs {bus.price}</p>
              </div>
              <div className="flex gap-2">
                <button className="btn-secondary" onClick={() => edit(bus)}>Edit</button>
                <button className="btn-secondary" onClick={() => remove(bus._id)}><Trash2 size={16} />Disable</button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

export default ManageBuses;
