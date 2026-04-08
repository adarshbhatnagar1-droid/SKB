import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';
import { TrendingUp, Award, Users, FileText } from 'lucide-react';
import { useEffect, useState } from 'react';
import { collection, doc, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useFirebase } from './FirebaseProvider';

export default function Students() {
  const { isAuthReady } = useFirebase();
  const [enrollmentData, setEnrollmentData] = useState([
    { grade: 'Grade 1', students: 120 },
    { grade: 'Grade 2', students: 115 },
    { grade: 'Grade 3', students: 130 },
    { grade: 'Grade 4', students: 125 },
    { grade: 'Grade 5', students: 140 },
    { grade: 'Grade 6', students: 110 },
    { grade: 'Grade 7', students: 105 },
    { grade: 'Grade 8', students: 95 },
    { grade: 'Grade 9', students: 100 },
    { grade: 'Grade 10', students: 110 },
  ]);

  const [categoryData, setCategoryData] = useState([
    { name: 'General', value: 450 },
    { name: 'OBC', value: 350 },
    { name: 'SC', value: 250 },
    { name: 'ST', value: 150 },
  ]);

  const [casteData, setCasteData] = useState([
    { name: 'Hindu', value: 600 },
    { name: 'Muslim', value: 300 },
    { name: 'Sikh', value: 150 },
    { name: 'Christian', value: 100 },
    { name: 'Others', value: 50 },
  ]);

  const [reports, setReports] = useState([
    { year: '2023-24', title: 'Annual Academic Report', status: 'Published', date: 'March 15, 2024' },
    { year: '2022-23', title: 'Sports & Cultural Review', status: 'Archived', date: 'June 10, 2023' },
    { year: '2022-23', title: 'Infrastructure Audit', status: 'Archived', date: 'Jan 05, 2023' },
  ]);

  useEffect(() => {
    if (!isAuthReady) return;

    // Fetch Stats
    const statsPath = 'studentStats/main';
    const unsubscribeStats = onSnapshot(doc(db, statsPath), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.enrollmentByGrade) setEnrollmentData(data.enrollmentByGrade);
        if (data.categoryDistribution) setCategoryData(data.categoryDistribution);
        if (data.casteDistribution) setCasteData(data.casteDistribution);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, statsPath);
    });

    // Fetch Reports
    const reportsPath = 'reports';
    const unsubscribeReports = onSnapshot(collection(db, reportsPath), (snapshot) => {
      const reportsList: any[] = [];
      snapshot.forEach((doc) => {
        reportsList.push(doc.data());
      });
      if (reportsList.length > 0) {
        setReports(reportsList);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, reportsPath);
    });

    return () => {
      unsubscribeStats();
      unsubscribeReports();
    };
  }, [isAuthReady]);

  const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 space-y-20">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Student Enrollment & Performance</h2>
        <p className="mt-4 text-lg text-gray-500">
          Transparent data on our student body and institutional performance metrics.
        </p>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Enrollment by Grade */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-gray-900">Enrollment by Grade</h3>
            <TrendingUp className="h-5 w-5 text-blue-600" />
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={enrollmentData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="grade" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <Tooltip 
                  cursor={{ fill: '#f9fafb' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="students" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Category-wise Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-gray-900">Category Distribution</h3>
            <Users className="h-5 w-5 text-purple-600" />
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Caste Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
      >
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold text-gray-900">Caste-based Distribution</h3>
          <Users className="h-5 w-5 text-amber-600" />
        </div>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={casteData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f3f4f6" />
              <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <Tooltip 
                cursor={{ fill: '#f9fafb' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="value" fill="#f59e0b" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Performance Reports */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-gray-900">Annual Performance Reports</h3>
          <Award className="h-6 w-6 text-amber-600" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reports.map((report, index) => (
            <motion.div
              key={report.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-blue-200 transition-colors group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">{report.year}</span>
                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                  report.status === 'Published' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                }`}>
                  {report.status}
                </span>
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">{report.title}</h4>
              <p className="text-sm text-gray-500 mb-6">Released on {report.date}</p>
              <button className="w-full py-2 bg-gray-50 text-gray-700 rounded-xl text-sm font-semibold group-hover:bg-blue-600 group-hover:text-white transition-all flex items-center justify-center">
                <FileText className="h-4 w-4 mr-2" />
                View Report
              </button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
