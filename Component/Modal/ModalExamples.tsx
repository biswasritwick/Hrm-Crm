'use client';

import { useModal } from '@/Component/Modal/ModalContext';

/**
 * MODAL USAGE EXAMPLES
 * 
 * The global modal system supports multiple layouts:
 * - 'default': Standard modal (default)
 * - 'small': Small modal (max-width: 24rem)
 * - 'form': Form modal (max-width: 32rem)
 * - 'large': Large modal (max-width: 42rem)
 * - 'confirm': Confirmation modal (max-width: 24rem)
 */

export default function ModalExamples() {
  const { openModal } = useModal();

  // Example 1: Simple Default Modal
  const openDefaultModal = () => {
    openModal({
      title: 'Hello World',
      layout: 'default',
      children: <p>This is a default modal</p>,
    });
  };

  // Example 2: Confirmation Modal
  const openConfirmModal = () => {
    openModal({
      title: 'Are you sure?',
      layout: 'confirm',
      confirmText: 'Delete',
      cancelText: 'Cancel',
      children: <p>This action cannot be undone</p>,
      onConfirm: async () => {
        console.log('Confirmed!');
        // Add your logic here
      },
    });
  };

  // Example 3: Form Modal
  const openFormModal = () => {
    openModal({
      title: 'Create New Item',
      layout: 'form',
      confirmText: 'Create',
      cancelText: 'Cancel',
      children: (
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
          <textarea
            placeholder="Description"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            rows={4}
          />
        </form>
      ),
    });
  };

  // Example 4: Large Modal with Complex Content
  const openLargeModal = () => {
    openModal({
      title: 'User Profile',
      layout: 'large',
      children: (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Name</p>
              <p className="text-lg font-semibold">John Doe</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-lg font-semibold">john@example.com</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Role</p>
              <p className="text-lg font-semibold">Admin</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <p className="text-lg font-semibold text-green-600">Active</p>
            </div>
          </div>
        </div>
      ),
    });
  };

  // Example 5: Small Modal
  const openSmallModal = () => {
    openModal({
      title: 'Quick Action',
      layout: 'small',
      children: <p>This is a small modal for quick actions</p>,
    });
  };

  return (
    <div className="p-6 space-y-4">
      <button
        onClick={openDefaultModal}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Open Default Modal
      </button>

      <button
        onClick={openConfirmModal}
        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
      >
        Open Confirm Modal
      </button>

      <button
        onClick={openFormModal}
        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
      >
        Open Form Modal
      </button>

      <button
        onClick={openLargeModal}
        className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
      >
        Open Large Modal
      </button>

      <button
        onClick={openSmallModal}
        className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
      >
        Open Small Modal
      </button>
    </div>
  );
}
