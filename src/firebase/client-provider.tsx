'use client';
import { type ReactNode } from 'react';
import { type FirebaseContextValue } from './provider';

export function FirebaseClientProvider(
  props: { children: ReactNode } & FirebaseContextValue
) {
  return <>{props.children}</>;
}
