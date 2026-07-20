import { useNavigate } from "react-router-dom";

function DoctorCard({ doctor }) {
  const navigate = useNavigate();

  return (
    <div className="card-glass overflow-hidden p-0 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <img
        src={doctor.image}
        alt={doctor.name}
        className="w-full h-56 object-cover rounded-t-3xl transition duration-500 ease-out hover:scale-105"
      />

      <h2 className="text-xl font-semibold text-slate-900">{doctor.name}</h2>
      <p className="text-slate-600">{doctor.specialty}</p>

      <div className="flex flex-wrap gap-3 mt-6">
        <button
          onClick={() => navigate(`/doctor/${doctor.id}`)}
          className="btn-secondary w-full sm:w-auto"
        >
          View Profile
        </button>

        <button
          onClick={() => navigate(`/booking/${doctor.id}`)}
          className="btn-primary w-full sm:w-auto"
        >
          Book
        </button>
      </div>
    </div>
  );
}

export default DoctorCard;