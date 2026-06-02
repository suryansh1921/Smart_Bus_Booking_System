import { Armchair, Clock, IndianRupee, Route } from 'lucide-react';
import { Link } from 'react-router-dom';

const BusCard = ({ bus, date }) => (
  <article className="panel p-4">
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-bold">{bus.busName}</h3>
          <span className="rounded bg-gray-100 px-2 py-1 text-xs font-semibold">{bus.busType}</span>
          <span className="rounded bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">{bus.busNumber}</span>
        </div>
        <div className="mt-3 grid gap-2 text-sm text-gray-600 sm:grid-cols-3">
          <span className="flex items-center gap-2"><Route size={16} />{bus.source} to {bus.destination}</span>
          <span className="flex items-center gap-2"><Clock size={16} />{bus.departureTime} - {bus.arrivalTime}</span>
          <span className="flex items-center gap-2"><Armchair size={16} />{bus.totalSeats} seats</span>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 md:flex-col md:items-end">
        <div className="flex items-center text-xl font-bold"><IndianRupee size={18} />{bus.price}</div>
        <Link className="btn-primary" to={`/book/${bus._id}?date=${date}`}>Select seats</Link>
      </div>
    </div>
  </article>
);

export default BusCard;
