import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { useFirebase } from './FirebaseProvider';

interface GalleryImage {
  url: string;
  title: string;
  category: string;
}

export default function Gallery() {
  const { isAuthReady } = useFirebase();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [images, setImages] = useState<GalleryImage[]>([
    { url: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800', title: 'Annual Sports Day', category: 'Sports' },
    { url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800', title: 'Science Exhibition', category: 'Academic' },
    { url: 'https://images.unsplash.com/photo-1511629091441-ee46146481b6?auto=format&fit=crop&q=80&w=800', title: 'Cultural Fest', category: 'Events' },
    { url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800', title: 'Classroom Activity', category: 'Academic' },
    { url: 'https://images.unsplash.com/photo-1577891729319-f4871c65488f?auto=format&fit=crop&q=80&w=800', title: 'Graduation Ceremony', category: 'Events' },
    { url: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&q=80&w=800', title: 'School Library', category: 'Campus' },
    { url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800', title: 'Campus Life', category: 'Campus' },
    { url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800', title: 'Art Workshop', category: 'Events' },
  ]);

  useEffect(() => {
    if (!isAuthReady) return;

    const path = 'gallery';
    const unsubscribe = onSnapshot(collection(db, path), (snapshot) => {
      const imagesList: GalleryImage[] = [];
      snapshot.forEach((doc) => {
        imagesList.push(doc.data() as GalleryImage);
      });
      if (imagesList.length > 0) {
        setImages(imagesList);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });

    return () => unsubscribe();
  }, [isAuthReady]);

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Photo Gallery</h2>
        <p className="mt-4 text-lg text-gray-500">
          Capturing the vibrant moments and achievements of our school community.
        </p>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {images.map((image, index) => (
          <motion.div
            key={image.url}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="relative group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
            onClick={() => setSelectedImage(image.url)}
          >
            <img
              src={image.url}
              alt={image.title}
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">{image.category}</span>
              <h3 className="text-white font-bold text-lg">{image.title}</h3>
              <div className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-lg text-white">
                <Maximize2 className="h-4 w-4" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="h-6 w-6" />
          </button>
          <motion.img
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={selectedImage}
            className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      )}
    </div>
  );
}
