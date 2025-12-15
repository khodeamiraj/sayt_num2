import { useMemo, type DependencyList } from 'react';
import { type Auth } from 'firebase/auth';
import {
  type Firestore,
  type CollectionReference,
  type DocumentReference,
  type Query,
} from 'firebase/firestore';

type FirebaseServices = {
  auth?: Auth | null;
  firestore?: Firestore | null;
};

type Callback<T> = (services: FirebaseServices) => T;

/**
 * A hook to memoize Firebase queries and references.
 *
 * @param callback A function that returns a Firebase query or reference.
 * @param deps An array of dependencies to watch for changes.
 * @returns A memoized Firebase query or reference.
 *
 * @example
 * ```tsx
 * import { useMemoFirebase } from '@/firebase/use-memo-firebase';
 *
 * function MyComponent({ userId }: { userId: string }) {
 *   const firestore = useFirestore();
 *
 *   const userItemsQuery = useMemoFirebase(() => {
 *     if (!firestore || !userId) return null;
 *     return collection(firestore, 'users', userId, 'items');
 *   }, [firestore, userId]);
 *
 *   const { data } = useCollection(userItemsQuery);
 *
 *   // ...
 * }
 * ```
 */
export function useMemoFirebase<
  T extends
    | CollectionReference
    | DocumentReference
    | Query
    | string
    | null
    | undefined
>(callback: () => T, deps: DependencyList): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(callback, deps);
}
