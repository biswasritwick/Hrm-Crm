'use client'

import { RichText } from '@/components/RichText'
import { Modal } from '@/payload-types'
import { useModal } from '@/providers/Modal'
import { CloseIcon } from '@/snippets/Icons'
import Image from 'next/image'
import { useEffect } from 'react'
import './style.css'

interface ModalClientProps {
  data: Modal
}

export const ModalClient = ({ data }: ModalClientProps) => {
  const { modalOpen, setModalOpen } = useModal()
  // ESC key close
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalOpen(false)
      }
    }

    if (modalOpen) {
      document.addEventListener('keydown', handleEsc)
    }

    return () => {
      document.removeEventListener('keydown', handleEsc)
    }
  }, [modalOpen, setModalOpen])

  return (
    <div
      className={`modalMain relative ${modalOpen ? 'active' : ''}`}
      id="modalMain"
      data-lenis-prevent
    >
      {data.modalBg && typeof data.modalBg != 'string' && (
        <Image
          className="modal-bg"
          src={data.modalBg.url || ''}
          alt={data.modalBg.alt || 'modal-bg'}
          width={850}
          height={950}
        />
      )}
      <div className=" relative p-5 z-20">
        <button
          className="modal-close bg-[var(--color-text-primary)] p-[4px] ring-offset-background cursor-pointer hover:scale-90 ease-in-out duration-500 focus:ring-ring absolute top-[35px] right-[27px] rounded-[4px] focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none"
          onClick={() => {
            setModalOpen(false)
          }}
        >
          <span className="pointer-events-none opacity-0 absolute">Close</span>
          <CloseIcon />
        </button>
        <div className="modalContent">
          <div className="flex flex-1 lg:flex-row flex-col-reverse enquire_modal">
            <div className="leftWrapper lg:block hidden">
              {modalOpen && (
                <Image
                  src="/assets/images/modal_image.jpg"
                  alt="modal image"
                  width={400}
                  height={400}
                />
              )}
            </div>
            <div className="rightWrapper">
              <div className="flex items-start gap-2 flex-col pb-10 sm:max-w-[70%] max-w-[90%]">
                <h4>Tell Us About Your Shopify Project</h4>
                <p>
                  Share a few details about your store, goals, and timeline. Our Shopify team will
                  review your request and get back with the next best step.
                </p>
              </div>
              {data.content && <RichText data={data.content} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
