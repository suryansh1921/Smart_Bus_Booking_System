import { SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios.js';
import BusCard from '../components/BusCard.jsx';
import Loading from '../components/Loading.jsx';

const today = new Date().toISOString().slice(0, 10);

const Search = () => {
  const [filters, setFilters] = useState({ source: '', destination: '', date: today, busType: '', maxPrice: '', departureFrom: '' });
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
      setBuses((await api.get('/buses', { params })).data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not load buses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const update = (key, value) => setFilters((current) => ({ ...current, [key]: value }));

  return (
    <div className="space-y-5">
      <section className="grid gap-4 rounded-md border border-gray-200 bg-white p-4 md:grid-cols-6">
        <input className="field md:col-span-1" placeholder="Source" value={filters.source} onChange={(e) => update('source', e.target.value)} />
        <input className="field md:col-span-1" placeholder="Destination" value={filters.destination} onChange={(e) => update('destination', e.target.value)} />
        <input className="field" type="date" value={filters.date} onChange={(e) => update('date', e.target.value)} />
        <select className="field" value={filters.busType} onChange={(e) => update('busType', e.target.value)}>
          <option value="">All types</option>
          <option>AC</option>
          <option>Non-AC</option>
          <option>Sleeper</option>
        </select>
        <input className="field" type="number" placeholder="Max price" value={filters.maxPrice} onChange={(e) => update('maxPrice', e.target.value)} />
        <button onClick={load} className="btn-primary"><SlidersHorizontal size={16} />Search</button>
      </section>
      {loading ? <Loading label="Finding buses" /> : (
        <section className="space-y-3">
          {buses.map((bus) => <BusCard key={bus._id} bus={bus} date={filters.date} />)}
          {!buses.length && <div className="panel p-6 text-center text-gray-600">No buses match the current search.</div>}
        </section>
      )}
    </div>
  );
};

export default Search;
