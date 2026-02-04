import { useState, useEffect } from 'react';
import { doc, onSnapshot, setDoc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import { Status, getTotalQuestions } from '@/data/dsaData';

export interface ProgressData {
  [questionId: string]: Status;
}

export const useProgress = () => {
  const { user } = useAuth();
  const [progress, setProgress] = useState<ProgressData>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setProgress({});
      setLoading(false);
      return;
    }

    const userDocRef = doc(db, 'users', user.uid);

    // Real-time listener for progress updates
    const unsubscribe = onSnapshot(userDocRef, (docSnapshot) => {
      if (docSnapshot.exists()) {
        const data = docSnapshot.data();
        setProgress(data.progress || {});
      } else {
        setProgress({});
      }
      setLoading(false);
    }, (error) => {
      console.error('Error listening to progress:', error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const updateStatus = async (questionId: string, status: Status) => {
    if (!user) return;

    const userDocRef = doc(db, 'users', user.uid);
    
    try {
      const newProgress = { ...progress };
      
      if (status === 'unsolved') {
        delete newProgress[questionId];
      } else {
        newProgress[questionId] = status;
      }

      await setDoc(userDocRef, { progress: newProgress }, { merge: true });
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const getStats = () => {
    const total = getTotalQuestions();
    const solved = Object.values(progress).filter(s => s === 'solved').length;
    const revise = Object.values(progress).filter(s => s === 'revise').length;
    const stuck = Object.values(progress).filter(s => s === 'stuck').length;
    const unsolved = total - solved - revise - stuck;

    return {
      total,
      solved,
      revise,
      stuck,
      unsolved,
      percentage: Math.round((solved / total) * 100),
    };
  };

  return {
    progress,
    loading,
    updateStatus,
    getStats,
    getStatus: (questionId: string): Status => progress[questionId] || 'unsolved',
  };
};
