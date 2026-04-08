import { motion } from 'motion/react';
import { School, MapPin, Building, ShieldCheck, Globe, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useFirebase } from './FirebaseProvider';

export default function About() {
  const { isAuthReady } = useFirebase();
  const [schoolData, setSchoolData] = useState({
    mission: 'Founded in 1995, EduPortal has been a beacon of excellence in the local community. Our mission is to empower students with knowledge, skills, and values that prepare them for a global future.',
    vision: 'We believe in a holistic approach to education, combining academic rigor with artistic expression, physical education, and social responsibility.',
    address: '123 Education Lane, Knowledge City, State 56789'
  });

  useEffect(() => {
    if (!isAuthReady) return;

    const path = 'schoolInfo/main';
    const unsubscribe = onSnapshot(doc(db, path), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setSchoolData({
          mission: data.mission || schoolData.mission,
          vision: data.vision || schoolData.vision,
          address: data.address || schoolData.address
        });
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, path);
    });

    return () => unsubscribe();
  }, [isAuthReady]);

  const infrastructure = [
    { label: 'Smart Classrooms', value: '24', icon: Building, color: 'text-blue-600' },
    { label: 'Science Labs', value: '3', icon: ShieldCheck, color: 'text-green-600' },
    { label: 'Computer Lab', value: '2', icon: Globe, color: 'text-purple-600' },
    { label: 'Library', value: '10k+ Books', icon: Clock, color: 'text-amber-600' },
  ];

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 space-y-24">
      {/* School Info */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Our Mission & Vision
          </h2>
          <p className="mt-6 text-lg text-gray-500 leading-relaxed">
            {schoolData.mission}
          </p>
          <p className="mt-4 text-lg text-gray-500 leading-relaxed">
            {schoolData.vision}
          </p>
          <div className="mt-8 flex items-center text-gray-600">
            <MapPin className="h-5 w-5 text-blue-600 mr-2" />
            <span>{schoolData.address}</span>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden shadow-xl aspect-video"
        >
          <img
            src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=1000"
            alt="School Building"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </section>

      {/* Infrastructure */}
      <section>
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">World-Class Infrastructure</h2>
          <p className="mt-4 text-gray-500">Providing the best facilities for an immersive learning experience.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {infrastructure.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow"
            >
              <div className={`inline-flex p-4 rounded-full bg-gray-50 ${item.color} mb-6`}>
                <item.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">{item.value}</h3>
              <p className="text-gray-500 font-medium mt-1">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Campus Highlights */}
      <section className="bg-blue-600 rounded-3xl p-12 text-white overflow-hidden relative">
        <div className="relative z-10 lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Safe & Secure Campus</h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <ShieldCheck className="h-6 w-6 mr-3 flex-shrink-0" />
                <span>24/7 CCTV Surveillance across all campus areas</span>
              </li>
              <li className="flex items-start">
                <ShieldCheck className="h-6 w-6 mr-3 flex-shrink-0" />
                <span>RFID-based student tracking and attendance</span>
              </li>
              <li className="flex items-start">
                <ShieldCheck className="h-6 w-6 mr-3 flex-shrink-0" />
                <span>Strict visitor management and background checks</span>
              </li>
            </ul>
          </div>
          <div className="mt-12 lg:mt-0 grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=400" className="rounded-xl shadow-lg" alt="Classroom" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=400" className="rounded-xl shadow-lg mt-8" alt="Library" referrerPolicy="no-referrer" />
          </div>
        </div>
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-blue-400 rounded-full opacity-20 blur-3xl"></div>
      </section>
    </div>
  );
}
