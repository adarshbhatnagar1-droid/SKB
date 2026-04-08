import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Search, FileCheck, User, Calendar, Hash, Download } from 'lucide-react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useFirebase } from './FirebaseProvider';

interface TCData {
  id: string;
  name: string;
  father: string;
  date: string;
  reason: string;
}

export default function TC() {
  const { isAuthReady } = useFirebase();
  const [searchQuery, setSearchQuery] = useState('');
  const [tcData, setTcData] = useState<TCData[]>([
    { id: 'TC/2024/001', name: 'Aarav Sharma', father: 'Rajesh Sharma', date: '2024-03-20', reason: 'Higher Education' },
    { id: 'TC/2024/002', name: 'Ishani Gupta', father: 'Sanjay Gupta', date: '2024-03-22', reason: 'Relocation' },
    { id: 'TC/2024/003', name: 'Kabir Singh', father: 'Manpreet Singh', date: '2024-03-25', reason: 'Course Completion' },
    { id: 'TC/2023/158', name: 'Meera Patel', father: 'Vikram Patel', date: '2023-12-10', reason: 'Personal' },
  ]);

  useEffect(() => {
    if (!isAuthReady) return;

    const path = 'tcs';
    const unsubscribe = onSnapshot(collection(db, path), (snapshot) => {
      const tcsList: TCData[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        tcsList.push({
          id: data.tcNumber || doc.id,
          name: data.studentName,
          father: data.fatherName,
          date: data.issueDate,
          reason: data.reason
        });
      });
      if (tcsList.length > 0) {
        setTcData(tcsList);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });

    return () => unsubscribe();
  }, [isAuthReady]);

  const filteredTC = tcData.filter(tc => 
    tc.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
    tc.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">TC Verification Portal</h2>
        <p className="mt-4 text-lg text-gray-500">
          Search and verify Transfer Certificates issued by the institution.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-12">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search by TC Number or Student Name..."
          className="block w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Results */}
      <div className="space-y-6">
        {filteredTC.length > 0 ? (
          filteredTC.map((tc, index) => (
            <motion.div
              key={tc.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 flex-grow">
                <div className="flex items-center">
                  <Hash className="h-5 w-5 text-blue-600 mr-3" />
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">TC Number</p>
                    <p className="text-sm font-bold text-gray-900">{tc.id}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <User className="h-5 w-5 text-purple-600 mr-3" />
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Student Name</p>
                    <p className="text-sm font-bold text-gray-900">{tc.name}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-green-600 mr-3" />
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Issue Date</p>
                    <p className="text-sm font-bold text-gray-900">{tc.date}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <FileCheck className="h-5 w-5 text-amber-600 mr-3" />
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Reason</p>
                    <p className="text-sm font-bold text-gray-900">{tc.reason}</p>
                  </div>
                </div>
              </div>
              <button className="flex items-center justify-center px-6 py-3 bg-blue-50 text-blue-600 rounded-xl text-sm font-bold hover:bg-blue-600 hover:text-white transition-all">
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </button>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
            <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">No certificates found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
