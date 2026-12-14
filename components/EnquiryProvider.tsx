'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type Item = { product: string; style: 'shawl' | 'stole' | 'muffler'; qty: number; shade?: string };
type Ctx = { items: Item[]; count: number; add: (i: Item) => void; remove: (idx: number) => void; setQty: (idx: number, q: number) => void; clear: () => void; toast: (m: string) => void };
const EnquiryCtx = createContext<Ctx | null>(null);
const KEY = 'pr_enquiry_v2';

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [msg, setMsg] = useState('');
  useEffect(() => { try { const s = localStorage.getItem(KEY); if (s) setItems(JSON.parse(s)); } catch {} }, []);
  const save = (next: Item[]) => { try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {} return next; };
  const add = useCallback((i: Item) => setItems((prev) => {
    const next = prev.map((x) => ({ ...x })); const ex = next.find((x) => x.product === i.product && x.style === i.style && x.shade === i.shade);
    if (ex) ex.qty = Math.min(999, ex.qty + i.qty); else next.push(i);
    return save(next);
  }), []);
  const remove = useCallback((idx: number) => setItems((p) => save(p.filter((_, k) => k !== idx))), []);
  const setQty = useCallback((idx: number, q: number) => setItems((p) => save(p.map((x, k) => (k === idx ? { ...x, qty: Math.max(1, Math.min(999, q || 1)) } : x)))), []);
  const clear = useCallback(() => setItems(save([])), []);
  const toast = useCallback((m: string) => { setMsg(m); window.setTimeout(() => setMsg(''), 2600); }, []);
  const value = useMemo(() => ({ items, count: items.reduce((a, b) => a + b.qty, 0), add, remove, setQty, clear, toast }), [items, add, remove, setQty, clear, toast]);
  return (<EnquiryCtx.Provider value={value}>{children}<div className={`toast${msg ? ' on' : ''}`} role="status">{msg}</div></EnquiryCtx.Provider>);
}
export const useEnquiry = () => { const c = useContext(EnquiryCtx); if (!c) throw new Error('useEnquiry outside provider'); return c; };
