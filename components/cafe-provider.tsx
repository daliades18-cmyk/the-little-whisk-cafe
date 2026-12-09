'use client'

import { Heart } from 'lucide-react'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { CurrencyMode } from '@/lib/config'
import { DEFAULT_CONFIG, type DrinkConfig, type SavedCreation } from '@/lib/customizer'
import { getMenuItem } from '@/lib/data'

const CREATIONS_KEY = 'little-whisk:creations'
const CURRENCY_KEY = 'little-whisk:currency'

type Toast = { id: number; message: string }

type CafeContextValue = {
  currency: CurrencyMode
  setCurrency: (mode: CurrencyMode) => void
  config: DrinkConfig
  setConfig: React.Dispatch<React.SetStateAction<DrinkConfig>>
  customizeMenuItem: (itemId: string) => void
  loadIntoCustomizer: (config: DrinkConfig) => void
  creations: SavedCreation[]
  saveCreation: (config: DrinkConfig, total: number) => void
  removeCreation: (id: string) => void
  toggleFavorite: (id: string) => void
  duplicateCreation: (id: string) => void
  notify: (message: string) => void
}

const CafeContext = createContext<CafeContextValue | null>(null)

export function useCafe() {
  const ctx = useContext(CafeContext)
  if (!ctx) throw new Error('useCafe must be used within CafeProvider')
  return ctx
}

function scrollToCustomizer() {
  requestAnimationFrame(() => document.getElementById('customize')?.scrollIntoView({ behavior: 'smooth' }))
}

export function CafeProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyMode>('both')
  const [config, setConfig] = useState<DrinkConfig>(DEFAULT_CONFIG)
  const [creations, setCreations] = useState<SavedCreation[]>([])
  const [toasts, setToasts] = useState<Toast[]>([])
  const hydrated = useRef(false)
  const toastId = useRef(0)

  // Read persisted state after mount so server and client markup match.
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CREATIONS_KEY)
      if (stored) setCreations(JSON.parse(stored))
      const storedCurrency = localStorage.getItem(CURRENCY_KEY) as CurrencyMode | null
      if (storedCurrency === 'inr' || storedCurrency === 'usd' || storedCurrency === 'both') setCurrencyState(storedCurrency)
    } catch {
      // Corrupt storage is ignored; the café still works without saved drinks.
    }
    hydrated.current = true
  }, [])

  useEffect(() => {
    if (!hydrated.current) return
    localStorage.setItem(CREATIONS_KEY, JSON.stringify(creations))
  }, [creations])

  const setCurrency = useCallback((mode: CurrencyMode) => {
    setCurrencyState(mode)
    localStorage.setItem(CURRENCY_KEY, mode)
  }, [])

  const notify = useCallback((message: string) => {
    const id = ++toastId.current
    setToasts((prev) => [...prev.slice(-2), { id, message }])
    window.setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3200)
  }, [])

  const customizeMenuItem = useCallback(
    (itemId: string) => {
      const item = getMenuItem(itemId)
      if (!item?.customize) return
      setConfig((prev) => ({
        ...prev,
        name: `My ${item.name}`,
        base: item.customize!.base,
        menuItemId: item.id,
        toppings: item.customize!.toppings ?? [],
      }))
      notify(`${item.name} is ready to customize ♡`)
      scrollToCustomizer()
    },
    [notify],
  )

  const loadIntoCustomizer = useCallback((next: DrinkConfig) => {
    setConfig({ ...next })
    scrollToCustomizer()
  }, [])

  const saveCreation = useCallback(
    (cfg: DrinkConfig, total: number) => {
      const creation: SavedCreation = {
        id: crypto.randomUUID(),
        config: { ...cfg, toppings: [...cfg.toppings] },
        total,
        favorite: false,
        createdAt: Date.now(),
      }
      setCreations((prev) => [creation, ...prev])
      notify('Saved to My Creations ♡')
    },
    [notify],
  )

  const removeCreation = useCallback(
    (id: string) => {
      setCreations((prev) => prev.filter((c) => c.id !== id))
      notify('Creation removed')
    },
    [notify],
  )

  const toggleFavorite = useCallback((id: string) => {
    setCreations((prev) => prev.map((c) => (c.id === id ? { ...c, favorite: !c.favorite } : c)))
  }, [])

  const duplicateCreation = useCallback(
    (id: string) => {
      setCreations((prev) => {
        const source = prev.find((c) => c.id === id)
        if (!source) return prev
        const copy: SavedCreation = {
          ...source,
          id: crypto.randomUUID(),
          favorite: false,
          createdAt: Date.now(),
          config: { ...source.config, name: `${source.config.name || 'My drink'} (copy)` },
        }
        return [copy, ...prev]
      })
      notify('Creation duplicated ♡')
    },
    [notify],
  )

  const value = useMemo(
    () => ({
      currency,
      setCurrency,
      config,
      setConfig,
      customizeMenuItem,
      loadIntoCustomizer,
      creations,
      saveCreation,
      removeCreation,
      toggleFavorite,
      duplicateCreation,
      notify,
    }),
    [currency, setCurrency, config, customizeMenuItem, loadIntoCustomizer, creations, saveCreation, removeCreation, toggleFavorite, duplicateCreation, notify],
  )

  return (
    <CafeContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex flex-col items-center gap-2 px-4"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className="toast-in flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground shadow-lg shadow-primary/10"
          >
            <Heart className="size-4 fill-primary text-primary" aria-hidden="true" />
            {t.message}
          </div>
        ))}
      </div>
    </CafeContext.Provider>
  )
}
