import { BarChart3, Bus, IndianRupee, Ticket, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import api from '../api/axios.js';
import Loading from '../components/Loading.jsx';

const Stat = ({ icon: Icon, label, value }) => (
  <div className="panel p-4">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <strong className="mt-1 block text-2xl">{value}</strong>
      </div>
      <span className="grid h-10 w-10 place-items-center rounded-md bg-gray-100 text-transit"><Icon size={20} /></span>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [analyticsRes, bookingsRes] = await Promise.all([api.get('/admin/analytics'), api.get('/admin/bookings')]);
        setAnalytics(analyticsRes.data);
        setBookings(bookingsRes.data);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Admin data unavailable');
      }
    };
    load();
  }, []);

  if (!analytics) return <Loading label="Loading analytics" />;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <Link to="/admin/buses" className="btn-primary"><Bus size={16} />Manage buses</Link>
      </div>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={Users} label="Users" value={analytics.totals.users} />
        <Stat icon={Bus} label="Active buses" value={analytics.totals.buses} />
        <Stat icon={Ticket} label="Bookings" value={analytics.totals.bookings} />
        <Stat icon={IndianRupee} label="Revenue" value={analytics.totals.revenue} />
      </section>
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="panel p-5">
          <h2 className="flex items-center gap-2 text-lg font-bold"><BarChart3 size={18} />Booking Status</h2>
          <div className="mt-4 space-y-3">
            {analytics.byStatus.map((item) => (
              <div key={item._id} className="flex items-center justify-between rounded-md bg-gray-50 px-3 py-2 text-sm">
                <span className="capitalize">{item._id}</span><strong>{item.count}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className="panel overflow-hidden">
          <div className="border-b border-gray-200 p-4 font-bold">Recent Bookings</div>
          <div className="divide-y divide-gray-100">
            {bookings.slice(0, 6).map((booking) => (
              <div key={booking._id} className="p-4 text-sm">
                <strong>{booking.ticketNumber}</strong>
                <p className="mt-1 text-gray-600">{booking.user?.name} | {booking.bus?.busName} | Rs {booking.fare}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
