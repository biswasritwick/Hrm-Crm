'use client';

import React from 'react';
import { FiX } from 'react-icons/fi';
import { useModal } from './ModalContext';

export default function Modal() {
  const { isOpen, content, closeModal } = useModal();

  if (!isOpen || !content) return null;

  const layout = content.layout || 'default';

  // Layout styles
  const layoutClasses = {
    small: 'max-w-sm',
    default: 'max-w-md',
    form: 'max-w-lg',
    large: 'max-w-2xl',
    confirm: 'max-w-sm',
  };

  const handleConfirm = async () => {
    if (content.onConfirm) {
      await content.onConfirm();
    }
    closeModal();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 animate-fade-in"
        onClick={closeModal}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in modal_main">
        <div
          className={`bg-white rounded-lg shadow-xl w-full ${layoutClasses[layout]} max-h-screen overflow-y-auto animate-scale-in`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              {content.title}
            </h2>
            <button
              onClick={closeModal}
              className="p-1 hover:bg-gray-100 rounded-lg transition"
            >
              <FiX size={24} className="text-gray-600" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            {content.children}
          </div>

          {/* Footer - for confirm/form layouts */}
          {(layout === 'confirm' || layout === 'form') && (
            <div className="flex gap-3 p-6 border-t border-gray-200 justify-end">
              <button
                onClick={closeModal}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition font-medium"
              >
                {content.cancelText || 'Cancel'}
              </button>
              <button
                onClick={handleConfirm}
                className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition font-medium"
              >
                {content.confirmText || 'Confirm'}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
