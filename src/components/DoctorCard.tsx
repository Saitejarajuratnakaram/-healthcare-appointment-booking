import React from 'react';
import { Link } from 'react-router-dom';
import { Doctor } from '../data/doctors';

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="relative">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-full h-48 object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=200&fit=crop&crop=face';
          }}
        />
        <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 text-sm font-semibold text-primary-600">
          ${doctor.consultationFee}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-semibold text-gray-900">{doctor.name}</h3>
          <div className="flex items-center">
            <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
            </svg>
            <span className="ml-1 text-sm text-gray-600">{doctor.rating}</span>
          </div>
        </div>
        
        <p className="text-primary-600 font-medium mb-2">{doctor.specialization}</p>
        <p className="text-gray-600 text-sm mb-3">{doctor.experience} experience</p>
        <p className="text-gray-500 text-sm mb-4">{doctor.location}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">
            {doctor.availableSlots.length} slots available
          </span>
          <Link
            to={`/doctor/${doctor.id}`}
            className="bg-primary-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-700 transition-colors duration-200"
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard; 