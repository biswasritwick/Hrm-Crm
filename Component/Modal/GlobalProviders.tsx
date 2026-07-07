'use client';

import React, { ReactNode } from 'react';
import { ModalProvider } from './ModalContext';
import Modal from './Modal';

interface GlobalProvidersProps {
  children: ReactNode;
}

export default function GlobalProviders({ children }: GlobalProvidersProps) {
  return (
    <ModalProvider>
      {children}
      <Modal />
    </ModalProvider>
  );
}
