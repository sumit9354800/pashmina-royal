'use client';
import { useState } from 'react';
import { useEnquiry } from './EnquiryProvider';
export default function Newsletter() {
  const { toast } = useEnquiry();
  const [email, setEmail] = useState('');
  return (
    <form className="news" onSubmit={async (e) => {
      e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) { toast('Please enter a valid email'); return; }
      try { await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'newsletter', Email: email }) }); } catch {}
      setEmail(''); toast('Thank you — you are on the list');
    }}>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="Your email address" aria-label="Email address" />
      <button>Subscribe</button>
    </form>
  );
}
