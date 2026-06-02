import { RefreshCcw, Ticket, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios.js';
import Loading from '../components/Loading.jsx';

const Dashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      setBookings((await api.get('/bookings/me')).data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not load bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const cancel = async (id) => {
    try {
      await api.patch(`/bookings/${id}/cancel`);
      toast.success('Booking cancelled');
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Cancellation failed');
    }
  };

  if (loading) return <Loading label="Loading dashboard" />;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Bookings</h1>
        <button className="btn-secondary" onClick={load}><RefreshCcw size={16} />Refresh</button>
      </div>
      <section className="grid gap-3">
        {bookings.map((booking) => (
          <article key={booking._id} className="panel p-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Ticket size={18} className="text-transit" />
                  <h3 className="font-bold">{booking.ticketNumber}</h3>
                  <span className="rounded bg-gray-100 px-2 py-1 text-xs font-semibold capitalize">{booking.status}</span>
                  <span className="rounded bg-teal-50 px-2 py-1 text-xs font-semibold text-transit">{booking.paymentStatus}</span>
                </div>
                <p className="mt-2 text-sm text-gray-600">{booking.bus?.busName} | {booking.bus?.source} to {booking.bus?.destination}</p>
                <p className="mt-1 text-sm text-gray-600">Seats {booking.seats.join(', ')} | Rs {booking.fare}</p>
              </div>
              {booking.status !== 'cancelled' && <button className="btn-secondary" onClick={() => cancel(booking._id)}><XCircle size={16} />Cancel</button>}
            </div>
          </article>
        ))}
        {!bookings.length && <div className="panel p-6 text-center text-gray-600">No bookings yet.</div>}
      </section>
    </div>
  );
};

export default Dashboard;
