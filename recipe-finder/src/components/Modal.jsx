import React from 'react'

export default function Modal({ open, onClose, children }){
    // --- Модальне вікно: не рендеримо нічого якщо open = false ---
    if (!open) return null
    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={e=>e.stopPropagation()}>
                {/* --- Захищаємо клік всередині модалки від закриття через backdrop --- */}
                <button className='modal-btn' onClick={onClose}>✕</button>
                {children}
            </div>
        </div>
    )
}