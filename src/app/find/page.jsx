"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, Star, MapPin, Clock, DollarSign, IndianRupee } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';


export default function () {

    const [doctors, setDoctors] = useState([{
        id: "aaa",
        firstName: "Yalakala",
        lastName: "Nithin",
        rating: "4",
        specialization: "General",
        experience: 3,
        consultationFee: 500,
        address: "Parvathipuram",
        about: "Dr. Johnson specializes in dermatology with expertise in skin cancer prevention and cosmetic procedures."
    }]);
    const [filteredDoctors, setFilteredDoctors] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSpecialty, setSelectedSpecialty] = useState('');
    const [sortBy, setSortBy] = useState('rating');

    const specialties = ['Cardiology', 'Dermatology', 'Orthopedics', 'Pediatrics'];



    useEffect(() => {
        let filtered = doctors.filter((doctor) => {
            const matchesSearch =
                doctor.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doctor.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesSpecialty = selectedSpecialty === '' || doctor.specialization === selectedSpecialty;

            return matchesSearch && matchesSpecialty;
        });

        // Sort doctors
        filtered.sort((a, b) => {
            if (sortBy === 'rating') return b.rating - a.rating;
            if (sortBy === 'experience') return b.experience - a.experience;
            if (sortBy === 'fee') return a.consultationFee - b.consultationFee;
            return 0;
        });

        setFilteredDoctors(filtered);
    }, [doctors, searchTerm, selectedSpecialty, sortBy]);

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">Find Doctors</h1>
                    <p className="text-gray-600">
                        Browse through our network of qualified healthcare professionals
                    </p>
                </div>

                {/* Search and Filters */}
                <div className="">
                    <div className="flex justify-between">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search doctors"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-gray-200 rounded-lg outline-none focus:ring-1 focus:ring-[#e619a1] focus:border-transparent placeholder:text-sm"
                            />
                        </div>

                        {/* Specialty Filter */}
                        <div className='flex gap-5'>
                            <div>
                                <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                                    <SelectTrigger className="">
                                        <SelectValue placeholder="All Specialties" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="All">All Specialties</SelectItem>
                                        {specialties.map((specialty) => (
                                            <SelectItem key={specialty} value={specialty}>
                                                {specialty}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Sort */}
                            <div>
                                <Select value={sortBy} onValueChange={setSortBy}>
                                    <SelectTrigger className="">
                                        <SelectValue placeholder="Sort by Rating" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="rating">Sort by Rating</SelectItem>
                                        {['Sort by Experience','Sort by Fee (Low to High)'].map((specialty) => (
                                            <SelectItem key={specialty} value={specialty}>
                                                {specialty}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                               
                            </div>
                        </div>
                    </div>
                </div>

                {/* Doctor Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-5">
                    {filteredDoctors.map((doctor) => (
                        <div
                            key={doctor.id}
                            className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
                        >
                            <div className="p-6">
                                <div className="flex items-center mb-4">
                                    <img
                                        src={doctor.avatar || 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=400'}
                                        alt={`Dr. ${doctor.firstName} ${doctor.lastName}`}
                                        className="w-16 h-16 rounded-full object-cover mr-4"
                                    />
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900">
                                            Dr. {doctor.firstName} {doctor.lastName}
                                        </h3>
                                        <p className="text-[#e619a1] font-medium">{doctor.specialization}</p>
                                    </div>
                                </div>

                                <div className="space-y-3 mb-4">
                                    <div className="flex items-center text-gray-600">
                                        <Star className="h-4 w-4 text-yellow-500 mr-2" />
                                        <span>{doctor.rating}</span>
                                    </div>

                                    <div className="flex items-center text-gray-600">
                                        <Clock className="h-4 w-4 mr-2" />
                                        <span>{doctor.experience} years experience</span>
                                    </div>

                                    <div className="flex items-center text-gray-600">
                                        <IndianRupee className="h-4 w-4 mr-2" />
                                        <span>{doctor.consultationFee} consultation</span>
                                    </div>

                                    <div className="flex items-center text-gray-600">
                                        <MapPin className="h-4 w-4 mr-2" />
                                        <span className="truncate">{doctor.address}</span>
                                    </div>
                                </div>

                                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                    {doctor.about}
                                </p>

                                <div className="flex space-x-2">
                                    <Link
                                        href={`/doctors/${doctor.id}`}
                                        className="flex-1 bg-[#e619a1] hover:bg-blue-700 text-white py-2 px-4 rounded-lg text-center transition-colors"
                                    >
                                        View Profile
                                    </Link>
                                    <Link
                                        href={`/book-appointment/${doctor.id}`}
                                        className="flex-1 border border-[#e619a1] text-[#e619a1] hover:bg-blue-50 py-2 px-4 rounded-lg text-center transition-colors"
                                    >
                                        Book Now
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredDoctors.length === 0 && (
                    <div className="text-center py-12">
                        <div className="text-gray-400 text-lg mb-2">No doctors found</div>
                        <div className="text-gray-600">Try adjusting your search criteria</div>
                    </div>
                )}
            </div>
        </div>
    );
}