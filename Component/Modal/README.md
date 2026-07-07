/**
 * GLOBAL MODAL SYSTEM - QUICK REFERENCE
 * 
 * File Structure:
 * - Component/Modal/ModalContext.tsx - Context and hook
 * - Component/Modal/Modal.tsx - Modal component
 * - Component/Modal/GlobalProviders.tsx - Provider wrapper
 * - app/layout.tsx - Wrapped with GlobalProviders
 */

/**
 * USAGE IN YOUR COMPONENTS:
 * 
 * 1. Import the hook:
 *    import { useModal } from '@/Component/Modal/ModalContext';
 * 
 * 2. Use it in your component:
 *    const { openModal, closeModal } = useModal();
 * 
 * 3. Open a modal:
 *    openModal({
 *      title: 'Modal Title',
 *      layout: 'default', // or 'small', 'form', 'large', 'confirm'
 *      children: <YourContent />,
 *      onConfirm: () => { console.log('Confirmed!'); },
 *      confirmText: 'Save',
 *      cancelText: 'Cancel',
 *    });
 * 
 * 4. Close modal programmatically:
 *    closeModal();
 */

/**
 * AVAILABLE MODAL LAYOUTS:
 * 
 * 'small' - max-width: 24rem (384px)
 *   Best for: Quick confirmations, simple messages
 * 
 * 'default' - max-width: 28rem (448px)
 *   Best for: Standard modals, most use cases
 * 
 * 'form' - max-width: 32rem (512px)
 *   Best for: Forms, input collections
 * 
 * 'large' - max-width: 42rem (672px)
 *   Best for: Complex content, data displays
 * 
 * 'confirm' - max-width: 24rem (384px) with footer buttons
 *   Best for: Confirmations, yes/no decisions
 */

/**
 * MODAL CONTEXT INTERFACE:
 * 
 * interface ModalContent {
 *   title?: string;           // Modal title
 *   layout?: string;          // Layout type (see above)
 *   children?: ReactNode;     // Modal content
 *   onClose?: () => void;     // Called when modal closes
 *   onConfirm?: () => void | Promise<void>; // Confirmation callback
 *   confirmText?: string;     // Confirm button text
 *   cancelText?: string;      // Cancel button text
 * }
 * 
 * Hook return:
 * {
 *   isOpen: boolean;
 *   content: ModalContent | null;
 *   openModal: (content: ModalContent) => void;
 *   closeModal: () => void;
 * }
 */

/**
 * EXAMPLE USAGE IN A COMPONENT:
 * 
 * 'use client';
 * 
 * import { useModal } from '@/Component/Modal/ModalContext';
 * import { FiTrash2 } from 'react-icons/fi';
 * 
 * export default function UserCard() {
 *   const { openModal } = useModal();
 * 
 *   const handleDelete = () => {
 *     openModal({
 *       title: 'Delete User',
 *       layout: 'confirm',
 *       children: <p>Are you sure you want to delete this user?</p>,
 *       confirmText: 'Delete',
 *       cancelText: 'Cancel',
 *       onConfirm: async () => {
 *         await deleteUser();
 *         // Modal closes automatically after onConfirm
 *       },
 *     });
 *   };
 * 
 *   return (
 *     <div className="p-4 border rounded-lg">
 *       <h3>John Doe</h3>
 *       <button onClick={handleDelete} className="text-red-600">
 *         <FiTrash2 />
 *       </button>
 *     </div>
 *   );
 * }
 */
