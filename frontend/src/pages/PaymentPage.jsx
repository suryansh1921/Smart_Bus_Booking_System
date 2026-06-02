import { CreditCard } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios.js';

const PaymentPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const pay = async (outcome) => {
    setLoading(true);
    try {
      await api.post('/payments/mock', { bookingId, outcome });
      toast.success(outcome === 'success' ? 'Payment successful' : 'Payment failed');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Payment could not be processed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-lg panel p-6">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-md bg-transit text-white"><CreditCard size={20} /></span>
        <div>
          <h1 className="text-2xl font-bold">Mock Payment</h1>
          <p className="text-sm text-gray-600">Booking ID {bookingId}</p>
        </div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button disabled={loading} className="btn-primary" onClick={() => pay('success')}>Pay successfully</button>
        <button disabled={loading} className="btn-secondary" onClick={() => pay('failed')}>Simulate failure</button>
      </div>
    </section>
  );
};

export default PaymentPage;
