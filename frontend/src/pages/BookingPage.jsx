import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import api from '../api/axios.js';
import Loading from '../components/Loading.jsx';
import SeatMap from '../components/SeatMap.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const BookingPage = () => {
  const { busId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const travelDate = params.get('date') || new Date().toISOString().slice(0, 10);
  const [bus, setBus] = useState(null);
  const [seats, setSeats] = useState([]);
  const [selected, setSelected] = useState([]);
  const [passenger, setPassenger] = useState({ passengerName: user?.name || '', passengerPhone: user?.phone || '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [busRes, seatRes] = await Promise.all([api.get(`/buses/${busId}`), api.get(`/buses/${busId}/seats`, { params: { date: travelDate } })]);
        setBus(busRes.data);
        setSeats(seatRes.data.seats);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Booking details unavailable');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [busId, travelDate]);

  const fare = useMemo(() => (bus?.price || 0) * selected.length, [bus, selected]);
  const toggle = (seat) => setSelected((current) => (current.includes(seat) ? current.filter((item) => item !== seat) : [...current, seat]));

  const submit = async () => {
    if (!selected.length) return toast.error('Select at least one seat');
    try {
      const { data } = await api.post('/bookings', { busId, travelDate, seats: selected, ...passenger });
      toast.success('Seats reserved');
      navigate(`/payment/${data._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    }
  };

  if (loading) return <Loading label="Loading seat map" />;

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <section className="panel p-5">
        <h1 className="text-2xl font-bold">{bus.busName}</h1>
        <p className="mt-1 text-sm text-gray-600">{bus.source} to {bus.destination} on {travelDate}</p>
        <div className="mt-5"><SeatMap seats={seats} selected={selected} onToggle={toggle} /></div>
      </section>
      <aside className="panel h-fit p-5">
        <h2 className="text-lg font-bold">Passenger Details</h2>
        <div className="mt-4 space-y-3">
          <input className="field" placeholder="Passenger name" value={passenger.passengerName} onChange={(e) => setPassenger({ ...passenger, passengerName: e.target.value })} />
          <input className="field" placeholder="Phone" value={passenger.passengerPhone} onChange={(e) => setPassenger({ ...passenger, passengerPhone: e.target.value })} />
        </div>
        <div className="my-5 rounded-md bg-gray-50 p-3 text-sm">
          <div className="flex justify-between"><span>Seats</span><strong>{selected.join(', ') || 'None'}</strong></div>
          <div className="mt-2 flex justify-between"><span>Total fare</span><strong>Rs {fare}</strong></div>
        </div>
        <button className="btn-primary w-full" onClick={submit}>Reserve and pay</button>
      </aside>
    </div>
  );
};

export default BookingPage;
