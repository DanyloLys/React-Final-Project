import { useState, useEffect } from 'react'

export default function useLocalStorage(key, initial) {
    // --- Ініціалізація стану з localStorage або дефолтного значення ---
    const [state, setState] = useState(() => {
        try {
            const raw = localStorage.getItem(key)
            return raw ? JSON.parse(raw) : initial
        }
        catch (e) {
            return initial
        }
    })

    // --- Синхронізація стану у localStorage при зміні state або ключа ---
    useEffect(() => {
        try { 
            localStorage.setItem(key, JSON.stringify(state)) 
        } 
        catch (e) {}
    }, [key, state])

    // --- Повертаємо стан і функцію для його оновлення ---
    return [state, setState]
}