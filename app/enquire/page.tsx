import Link from "next/link";
import { EnquiryForm } from "@/components/enquiry-form";
export const metadata = {
  title: "Request an enquiry",
  description:
    "Send GRANDMARK & CO your mono carton packaging or commercial supply requirement for a practical follow-up.",
};
export default function EnquirePage() { return <>
  <section className="page-hero"><div className="container"><span className="eyebrow">Request an enquiry</span><h1>Start with what you know.</h1><p>Share your requirement for mono carton packaging or a broader supply conversation. We&apos;ll follow up if we need any additional details.</p><div className="breadcrumb"><Link href="/">Home</Link> &nbsp;/&nbsp; Request an enquiry</div></div></section>
  <section className="section"><div className="container contact-grid"><div className="copy-block"><span className="eyebrow">A straightforward first step</span><h2>No perfect brief required.</h2><p>Approximate quantities, a product description or a reference image are all useful starting points. You can attach an artwork file or carton photo if you have one.</p><ul><li><span>01</span> Complete the form with the details available.</li><li><span>02</span> Your email app opens with a prepared enquiry.</li><li><span>03</span> We review the request and follow up manually.</li></ul><p style={{fontSize:"13px", marginTop:"32px"}}>For this first version, enquiries are prepared for <a href="mailto:grandmarkco1@gmail.com" style={{color:"var(--black)", textDecoration:"underline"}}>grandmarkco1@gmail.com</a>.</p></div><EnquiryForm /></div></section>
</>; }
