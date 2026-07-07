import { getCachedGlobal } from '@/utilities/getGlobals'
import { ModalClient } from './Component.client'

import type { Modal } from '@/payload-types'

export async function Modal() {

  const modalData: Modal = await getCachedGlobal('modal', 1)()

  return <ModalClient data={modalData} />
}
