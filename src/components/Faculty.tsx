import { motion } from 'motion/react';
import { Mail, Linkedin, GraduationCap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useFirebase } from './FirebaseProvider';

interface Teacher {
  name: string;
  role: string;
  dept: string;
  image: string;
  bio: string;
}

export default function Faculty() {
  const { isAuthReady } = useFirebase();
  const [teachers, setTeachers] = useState<Teacher[]>([
    {
      name: 'Dr. Sarah Johnson',
      role: 'Principal',
      dept: 'Administration',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
      bio: 'Over 20 years of experience in educational leadership and curriculum development.',
    },
    {
      name: 'Prof. Michael Chen',
      role: 'Head of Department',
      dept: 'Mathematics',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
      bio: 'Passionate about making mathematics intuitive and engaging for students of all levels.',
    },
    {
      name: 'Mrs. Emily Rodriguez',
      role: 'Senior Teacher',
      dept: 'English Literature',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400',
      bio: 'Specializes in creative writing and modern literature analysis.',
    },
    {
      name: 'Mr. David Wilson',
      role: 'Lead Instructor',
      dept: 'Physics',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
      bio: 'Focuses on experimental physics and robotics integration in the classroom.',
    },
    {
      name: 'Ms. Ananya Rao',
      role: 'Teacher',
      dept: 'Computer Science',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
      bio: 'Expert in full-stack development and AI ethics education.',
    },
    {
      name: 'Mr. James Miller',
      role: 'Sports Director',
      dept: 'Physical Education',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      bio: 'Former athlete dedicated to promoting physical health and teamwork.',
    },
  ]);

  useEffect(() => {
    if (!isAuthReady) return;

    const path = 'teachers';
    const unsubscribe = onSnapshot(collection(db, path), (snapshot) => {
      const teachersList: Teacher[] = [];
      snapshot.forEach((doc) => {
        teachersList.push(doc.data() as Teacher);
      });
      if (teachersList.length > 0) {
        setTeachers(teachersList);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });

    return () => unsubscribe();
  }, [isAuthReady]);

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Meet Our Faculty</h2>
        <p className="mt-4 text-lg text-gray-500">
          Our team of dedicated educators is committed to providing the highest quality of education and mentorship.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {teachers.map((teacher, index) => (
          <motion.div
            key={teacher.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={teacher.image}
                alt={teacher.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="flex space-x-4">
                  <button className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white hover:bg-white/40 transition-colors">
                    <Mail className="h-5 w-5" />
                  </button>
                  <button className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white hover:bg-white/40 transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
            <div className="p-8">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-gray-900">{teacher.name}</h3>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {teacher.dept}
                </span>
              </div>
              <p className="text-blue-600 font-medium text-sm mb-4">{teacher.role}</p>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {teacher.bio}
              </p>
              <div className="flex items-center text-gray-400 text-xs font-medium uppercase tracking-wider">
                <GraduationCap className="h-4 w-4 mr-2" />
                Verified Educator
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
