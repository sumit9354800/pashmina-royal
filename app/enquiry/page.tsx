import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import EnquiryList from '@/components/EnquiryList';
import EnquiryForm from '@/components/EnquiryForm';
export const metadata: Metadata = { title: 'Your Enquiry', robots: { index: false } };
export default function Page() {
  return (<>
    <PageHero eye="Your enquiry" title={<>Your <em>selection</em></>} sub="Review your pieces and send one enquiry for prices and availability." photo="/products/black-vine.webp" focus="50% 18%" />
    <section className="band"><div className="wrap fm">
      <div><h3 style={{ color: 'var(--navy)' }}>Pieces</h3><EnquiryList /></div>
      <div><h3 style={{ color: 'var(--navy)' }}>Your details</h3><EnquiryForm /></div>
    </div></section>
  </>);
}
