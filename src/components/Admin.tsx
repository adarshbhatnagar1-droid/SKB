import { motion } from 'motion/react';
import { LayoutDashboard, Plus, Edit, Trash2, Settings, LogOut, LogIn } from 'lucide-react';
import { useFirebase } from './FirebaseProvider';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { useEffect, useState } from 'react';
import { collection, doc, onSnapshot } from 'firebase/firestore';

export default function Admin() {
  const { user, isAuthReady } = useFirebase();
  const [stats, setStats] = useState([
    { label: 'Total Students', value: '1,240', change: '+12%', icon: LayoutDashboard, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Faculty', value: '85', change: '0%', icon: Settings, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Pending TCs', value: '3', change: '-2', icon: Edit, color: 'text-amber-600', bg: 'bg-amber-50' },
  ]);

  useEffect(() => {
    if (!isAuthReady || !user) return;

    // Fetch Stats from schoolInfo/main
    const path = 'schoolInfo/main';
    const unsubscribe = onSnapshot(doc(db, path), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.stats) {
          setStats([
            { label: 'Total Students', value: data.stats.students, change: '+12%', icon: LayoutDashboard, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Active Faculty', value: data.stats.teachers, change: '0%', icon: Settings, color: 'text-purple-600', bg: 'bg-purple-50' },
            { label: 'Pending TCs', value: '3', change: '-2', icon: Edit, color: 'text-amber-600', bg: 'bg-amber-50' },
          ]);
        }
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, path);
    });

    return () => unsubscribe();
  }, [isAuthReady, user]);

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login Error:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout Error:', error);
    }
  };

  if (!user) {
    return (
      <div className="py-32 px-4 text-center">
        <div className="max-w-md mx-auto bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
          <div className="p-4 bg-blue-50 rounded-2xl inline-block mb-6">
            <Settings className="h-8 w-8 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Admin Portal</h2>
          <p className="text-gray-500 mb-8">Please sign in with your authorized school account to access the dashboard.</p>
          <button
            onClick={handleLogin}
            className="w-full flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all"
          >
            <LogIn className="h-5 w-5 mr-2" />
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900">Admin Dashboard</h2>
          <p className="mt-2 text-gray-500 text-sm">Welcome back, {user.displayName || 'Admin'}. Manage school information, faculty, and student records.</p>
        </div>
        <div className="flex space-x-4">
          <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors">
            <Plus className="h-4 w-4 mr-2" />
            Add Content
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className={`inline-flex p-3 rounded-xl ${stat.bg} ${stat.color} mb-4`}>
              <stat.icon className="h-6 w-6" />
            </div>
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            <div className="flex items-center justify-between mt-1">
              <span className="text-sm text-gray-500 font-medium">{stat.label}</span>
              <span className={`text-xs font-bold ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">Recent Updates</h3>
          <button className="text-blue-600 text-sm font-bold hover:underline">View All</button>
        </div>
        <div className="divide-y divide-gray-100">
          {[
            { title: 'New Faculty Member Added', time: '2 hours ago', user: 'Admin' },
            { title: 'Annual Report 2023-24 Published', time: '5 hours ago', user: 'Principal' },
            { title: 'TC Issued for Aarav Sharma', time: '1 day ago', user: 'Registrar' },
          ].map((item, index) => (
            <div key={index} className="px-8 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
              <div>
                <p className="text-sm font-bold text-gray-900">{item.title}</p>
                <p className="text-xs text-gray-500 mt-1">By {item.user} • {item.time}</p>
              </div>
              <div className="flex space-x-2">
                <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-red-600 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
