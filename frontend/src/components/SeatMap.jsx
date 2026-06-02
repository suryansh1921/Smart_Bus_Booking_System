import { Armchair } from 'lucide-react';

const SeatMap = ({ seats, selected, onToggle }) => (
  <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-8">
    {seats.map((seat) => {
      const isSelected = selected.includes(seat.number);
      const disabled = seat.status === 'booked';
      return (
        <button
          key={seat.number}
          type="button"
          disabled={disabled}
          onClick={() => onToggle(seat.number)}
          className={`flex h-12 items-center justify-center gap-1 rounded-md border text-sm font-semibold ${
            disabled ? 'cursor-not-allowed border-gray-200 bg-gray-200 text-gray-400' : isSelected ? 'border-transit bg-transit text-white' : 'border-gray-300 bg-white text-gray-700 hover:border-transit'
          }`}
          title={disabled ? 'Booked' : isSelected ? 'Selected' : 'Available'}
        >
          <Armchair size={16} />{seat.number}
        </button>
      );
    })}
  </div>
);

export default SeatMap;
