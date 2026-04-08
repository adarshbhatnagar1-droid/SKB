import { motion } from 'motion/react';
import { ArrowRight, GraduationCap, Users, BookOpen, Award, Image as ImageIcon, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useFirebase } from './FirebaseProvider';

export default function Home() {
  const { isAuthReady } = useFirebase();
  const [statsData, setStatsData] = useState({
    students: '1,200+',
    teachers: '85+',
    classrooms: '45',
    awards: '12'
  });

  useEffect(() => {
    if (!isAuthReady) return;

    const path = 'schoolInfo/main';
    const unsubscribe = onSnapshot(doc(db, path), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.stats) {
          setStatsData(data.stats);
        }
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, path);
    });

    return () => unsubscribe();
  }, [isAuthReady]);

  const stats = [
    { label: 'Students', value: statsData.students, icon: GraduationCap, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Teachers', value: statsData.teachers, icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Classrooms', value: statsData.classrooms, icon: BookOpen, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Awards', value: statsData.awards, icon: Award, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  Excellence in Education
                </span>
                <h1 className="mt-4 text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  Building a Brighter <span className="text-blue-600">Future</span> Together
                </h1>
                <p className="mt-6 text-base text-gray-500 sm:text-xl lg:text-lg xl:text-xl">
                  Welcome to EduPortal, where we nurture talent, foster innovation, and provide a holistic learning environment for every student to thrive.
                </p>
                <div className="mt-10 sm:flex sm:justify-center lg:justify-start space-x-4">
                  <Link
                    to="/about"
                    className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10 transition-all shadow-lg shadow-blue-200"
                  >
                    Explore School
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                  <Link
                    to="/students"
                    className="flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 transition-all"
                  >
                    Enrollment Data
                  </Link>
                </div>
              </motion.div>
            </div>
            <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative mx-auto w-full rounded-3xl shadow-2xl overflow-hidden"
              >
                <img
                  className="w-full h-full object-cover"
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1000"
                  alt="Students learning"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-blue-600 mix-blend-multiply opacity-10"></div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className={`inline-flex p-3 rounded-xl ${stat.bg} ${stat.color} mb-4`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 bg-white rounded-3xl mx-4 sm:mx-6 lg:mx-8 shadow-sm border border-gray-100">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Quick Access Portal</h2>
          <p className="mt-4 text-gray-500">Everything you need to stay updated with your child's progress and school activities.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link to="/faculty" className="group p-6 rounded-2xl hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-blue-100 rounded-lg text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="ml-3 text-lg font-semibold">Faculty Directory</h3>
            </div>
            <p className="text-gray-500 text-sm">Meet our experienced educators and administrative staff dedicated to student success.</p>
          </Link>
          <Link to="/gallery" className="group p-6 rounded-2xl hover:bg-purple-50 transition-colors border border-transparent hover:border-purple-100">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-purple-100 rounded-lg text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <ImageIcon className="h-6 w-6" />
              </div>
              <h3 className="ml-3 text-lg font-semibold">Photo Gallery</h3>
            </div>
            <p className="text-gray-500 text-sm">A visual journey through our campus, events, and student achievements.</p>
          </Link>
          <Link to="/tc" className="group p-6 rounded-2xl hover:bg-green-50 transition-colors border border-transparent hover:border-green-100">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-green-100 rounded-lg text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="ml-3 text-lg font-semibold">TC Verification</h3>
            </div>
            <p className="text-gray-500 text-sm">Quickly verify and view Transfer Certificates issued by the institution.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
