'use client';

import {
  onSnapshot,
  query,
  Query,
  collection,
  DocumentData,
} from 'firebase/firestore';
import { useEffect, useState } from 'react';

import { useFirestore } from '../provider';

export function useCollection<T>(path: string) {
  const firestore = useFirestore();
  const [data, setData] = useState<T[]>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const collectionRef = collection(firestore, path);
    const unsubscribe = onSnapshot(collectionRef, (snapshot) => {
      const data: T[] = [];
      snapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() } as T);
      });
      setData(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore, path]);

  return { data, loading };
}
