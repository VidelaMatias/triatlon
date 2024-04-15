import { FC, useRef, useEffect, useCallback, useState } from 'react'
import { useRouter } from 'next/router'

interface ModalProps {
    className?: string
    closeClassName?: string
    closeOnResize?: boolean
    children?: any
    showModalClose?: boolean
    open: boolean
    onClose: () => void
    onCloseEvent?: () => void
    onEnter?: () => void | null
}

const Modal: FC<ModalProps> = ({
    children,
    onClose,
    onCloseEvent,
    showModalClose = true,
    open,
    closeClassName,
    closeOnResize = false,
}) => {
    const ref = useRef() as React.MutableRefObject<HTMLDivElement>
    const [showModal, setShowModal] = useState(open)
    const { events } = useRouter()

    useEffect(() => {
        events.on('routeChangeStart', onClose)
        return () => {
            events.off('routeChangeStart', onClose)
        }
    }, [events, onClose])

    const handleKey = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                return onClose()
            }
        },
        [onClose]
    )

    const onCloseHandler = () => {
        setShowModal(false)
        onClose()
        onCloseEvent?.()
    }

    useEffect(() => {
        setShowModal(open)
    }, [open])

    useEffect(() => {
        const modal = ref.current

        if (modal && showModal) {
            window.addEventListener('keydown', handleKey)
        }
        return () => {
            window.removeEventListener('keydown', handleKey)
        }
    }, [handleKey, showModal])

    if (!showModal) {
        return null
    }

    return (
        <div
            className='z-1 w-[20rem] h-auto absolute left-1/2 -ml-[150px] top-20 bg-slate-400 rounded-sm p-4'
            aria-hidden={!showModal}
            tabIndex={!showModal ? -1 : 0}
        >
            <div
                className={'w-full h-full overflow-y-auto focus:outline-none'}
                role="dialog"
                ref={ref}
                id="modal-container"
            >
                {children}
            </div>
        </div>

    )
}

export default Modal
