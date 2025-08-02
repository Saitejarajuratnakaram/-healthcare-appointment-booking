import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Doctor } from '../data/doctors';

export interface Booking {
  id: string;
  doctorId: string;
  doctorName: string;
  patientName: string;
  patientEmail: string;
  appointmentDate: string;
  appointmentTime: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

interface AppContextType {
  doctors: Doctor[];
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id'>) => void;
  getDoctorById: (id: string) => Doctor | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [doctors] = useState<Doctor[]>([
    {
      id: "1",
      name: "Dr. Priya Sharma",
      specialization: "Cardiologist",
      experience: "15 years",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
      rating: 4.8,
      availableSlots: [
        "2024-01-15T09:00:00",
        "2024-01-15T10:00:00",
        "2024-01-15T14:00:00",
        "2024-01-16T09:00:00",
        "2024-01-16T11:00:00",
        "2024-01-17T10:00:00"
      ],
      description: "Experienced cardiologist specializing in heart disease prevention and treatment. MBBS, MD from AIIMS Delhi. Board certified with over 15 years of experience in interventional cardiology.",
      location: "Apollo Hospitals, Delhi",
      consultationFee: 1500
    },
    {
      id: "2",
      name: "Dr. Rajesh Kumar",
      specialization: "Dermatologist",
      experience: "12 years",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
      rating: 4.6,
      availableSlots: [
        "2024-01-15T13:00:00",
        "2024-01-15T15:00:00",
        "2024-01-16T10:00:00",
        "2024-01-16T14:00:00",
        "2024-01-17T09:00:00",
        "2024-01-17T16:00:00"
      ],
      description: "Specialized in treating skin conditions, cosmetic dermatology, and skin cancer screening. MBBS, MD Dermatology from PGIMER Chandigarh. Expert in modern dermatological procedures.",
      location: "Fortis Hospital, Mumbai",
      consultationFee: 1200
    },
    {
      id: "3",
      name: "Dr. Anjali Patel",
      specialization: "Pediatrician",
      experience: "18 years",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face",
      rating: 4.9,
      availableSlots: [
        "2024-01-15T08:00:00",
        "2024-01-15T11:00:00",
        "2024-01-16T08:00:00",
        "2024-01-16T13:00:00",
        "2024-01-17T09:00:00",
        "2024-01-17T15:00:00"
      ],
      description: "Dedicated pediatrician with expertise in child development, vaccinations, and common childhood illnesses. MBBS, MD Pediatrics from KEM Hospital Mumbai. Known for gentle approach with children.",
      location: "Kokilaben Hospital, Mumbai",
      consultationFee: 1000
    },
    {
      id: "4",
      name: "Dr. Amit Singh",
      specialization: "Orthopedic Surgeon",
      experience: "20 years",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face",
      rating: 4.7,
      availableSlots: [
        "2024-01-15T10:00:00",
        "2024-01-15T16:00:00",
        "2024-01-16T09:00:00",
        "2024-01-16T15:00:00",
        "2024-01-17T11:00:00",
        "2024-01-17T17:00:00"
      ],
      description: "Specialized in joint replacement, sports injuries, and orthopedic surgery. MBBS, MS Orthopedics from JIPMER Puducherry. Expert in minimally invasive procedures and arthroscopic surgery.",
      location: "Manipal Hospital, Bangalore",
      consultationFee: 2000
    },
    {
      id: "5",
      name: "Dr. Meera Reddy",
      specialization: "Neurologist",
      experience: "14 years",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face",
      rating: 4.5,
      availableSlots: [
        "2024-01-15T12:00:00",
        "2024-01-15T17:00:00",
        "2024-01-16T11:00:00",
        "2024-01-16T16:00:00",
        "2024-01-17T10:00:00",
        "2024-01-17T18:00:00"
      ],
      description: "Expert in neurological disorders, stroke treatment, and epilepsy management. MBBS, DM Neurology from NIMHANS Bangalore. Specializes in diagnostic neurology and neuro-rehabilitation.",
      location: "NIMHANS, Bangalore",
      consultationFee: 1800
    },
    {
      id: "6",
      name: "Dr. Sanjay Gupta",
      specialization: "Psychiatrist",
      experience: "16 years",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop&crop=face",
      rating: 4.8,
      availableSlots: [
        "2024-01-15T09:00:00",
        "2024-01-15T14:00:00",
        "2024-01-16T10:00:00",
        "2024-01-16T15:00:00",
        "2024-01-17T09:00:00",
        "2024-01-17T16:00:00"
      ],
      description: "Specialized in mental health treatment, anxiety, depression, and psychotherapy. MBBS, MD Psychiatry from IHBAS Delhi. Provides comprehensive psychiatric care with modern therapeutic approaches.",
      location: "IHBAS, Delhi",
      consultationFee: 1600
    },
    {
      id: "7",
      name: "Dr. Kavita Desai",
      specialization: "Gynecologist",
      experience: "13 years",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face",
      rating: 4.7,
      availableSlots: [
        "2024-01-15T09:00:00",
        "2024-01-15T14:00:00",
        "2024-01-16T10:00:00",
        "2024-01-16T15:00:00",
        "2024-01-17T09:00:00",
        "2024-01-17T16:00:00"
      ],
      description: "Expert in women's health, pregnancy care, and gynecological surgeries. MBBS, MS Obstetrics & Gynecology from CMC Vellore. Specializes in high-risk pregnancies and laparoscopic procedures.",
      location: "CMC Vellore",
      consultationFee: 1400
    },
    {
      id: "8",
      name: "Dr. Ramesh Verma",
      specialization: "ENT Specialist",
      experience: "11 years",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face",
      rating: 4.4,
      availableSlots: [
        "2024-01-15T10:00:00",
        "2024-01-15T15:00:00",
        "2024-01-16T09:00:00",
        "2024-01-16T14:00:00",
        "2024-01-17T10:00:00",
        "2024-01-17T15:00:00"
      ],
      description: "Specialized in ear, nose, and throat disorders. MBBS, MS ENT from PGIMER Chandigarh. Expert in endoscopic sinus surgery and hearing disorders.",
      location: "PGIMER, Chandigarh",
      consultationFee: 1100
    }
  ]);

  const [bookings, setBookings] = useState<Booking[]>([]);

  const addBooking = (booking: Omit<Booking, 'id'>) => {
    const newBooking: Booking = {
      ...booking,
      id: Date.now().toString(),
      status: 'confirmed'
    };
    setBookings(prev => [...prev, newBooking]);
  };

  const getDoctorById = (id: string) => {
    return doctors.find(doctor => doctor.id === id);
  };

  const value: AppContextType = {
    doctors,
    bookings,
    addBooking,
    getDoctorById
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}; 