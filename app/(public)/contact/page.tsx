import React from "react";
import { Metadata } from "next";
import { cookies } from "next/headers";
import { getSiteContent, checkIsAdmin } from "@/lib/supabase/site-content";
import { SiteContentProvider } from "@/components/site-content-provider";
import { EditableText } from "@/components/EditableText";
import { ContactForm } from "@/components/ContactForm";
import { CareersAccordion } from "@/components/CareersAccordion";
import { MapPin, Phone, Mail, Building, Landmark, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Coordinates & Careers | LXN Holdings",
  description: "Connect with the LXN Group communications hub, coordinate venture partnerships, or review open career positions.",
};

export default async function ContactPage() {
  await cookies();
  const content = await getSiteContent();
  const isAdmin = await checkIsAdmin();

  return (
    <SiteContentProvider initialContent={content} isAdmin={isAdmin}>
      <main className="min-h-screen bg-[#F5F1EB] text-[#2E2E2E] py-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-16">
          
          {/* Header Banner */}
          <div className="text-center flex flex-col items-center gap-4">
            <span className="text-xs uppercase tracking-widest text-[#C9A84C] font-semibold font-montserrat">
              Portal Communication
            </span>
            <EditableText
              contentKey="contact.hero.title"
              defaultText="Venture Inquiry & Human Capital"
              as="h1"
              className="font-serif text-4xl md:text-5xl font-bold text-[#0D1B2A] tracking-tight leading-tight max-w-4xl"
            />
            <EditableText
              contentKey="contact.hero.subtitle"
              defaultText="Establish direct channels with our investment desk, retail logistics divisions, or register credentials for corporate recruitment."
              as="p"
              className="font-sans text-lg text-[#2E2E2E]/80 max-w-2xl mt-2 leading-relaxed"
            />
            <div className="w-20 h-1 bg-[#C9A84C] mt-6 rounded" />
          </div>

          {/* 2-Column Split: Form and Office Coordinates */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-start">
            
            {/* Left Column (lg:span-7) - Validated Message Form */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <ContactForm />
            </div>

            {/* Right Column (lg:span-5) - Corporate Metadata */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              
              {/* Office Details Card */}
              <div className="bg-white border border-[#C9A84C]/20 rounded-lg p-6 md:p-8 flex flex-col gap-6 shadow-sm">
                <div className="flex items-center gap-2.5 pb-3 border-b border-[#F5F1EB]">
                  <Landmark className="w-5 h-5 text-[#C9A84C]" />
                  <EditableText
                    contentKey="contact.office.title"
                    defaultText="Corporate Headquarters"
                    as="h3"
                    className="font-serif text-lg font-bold text-[#0D1B2A]"
                  />
                </div>

                <div className="flex flex-col gap-4 text-xs font-sans text-[#2E2E2E]">
                  {/* Address */}
                  <div className="flex gap-3">
                    <MapPin className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                    <div className="flex flex-col gap-0.5">
                      <span className="font-bold text-[#0D1B2A]">Ayala Avenue Office</span>
                      <EditableText
                        contentKey="contact.office.address"
                        defaultText="24th Floor Corporate Tower, Ayala Avenue, Makati City, Philippines"
                        as="p"
                        className="text-[#2E2E2E]/85 leading-relaxed"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-3">
                    <Phone className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                    <div className="flex flex-col gap-0.5">
                      <span className="font-bold text-[#0D1B2A]">Investment Communications</span>
                      <EditableText
                        contentKey="contact.office.phone"
                        defaultText="+63 (2) 8845-9000"
                        as="p"
                        className="text-[#2E2E2E]/85 leading-relaxed"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex gap-3">
                    <Mail className="w-4 h-4 text-[#C9A84C] shrink-0 mt-0.5" />
                    <div className="flex flex-col gap-0.5">
                      <span className="font-bold text-[#0D1B2A]">General Inquiries</span>
                      <EditableText
                        contentKey="contact.office.email"
                        defaultText="communications@lxnholdings.com"
                        as="p"
                        className="text-[#2E2E2E]/85 leading-relaxed underline hover:text-[#C9A84C]"
                      />
                    </div>
                  </div>
                </div>

                {/* Map Coordinates Action */}
                <div className="pt-2 border-t border-[#F5F1EB] text-[10px] text-right">
                  <a
                    href="https://maps.google.com/?q=Ayala+Avenue+Makati"
                    target="_blank"
                    rel="noreferrer"
                    className="font-montserrat uppercase font-bold text-[#C9A84C] hover:text-[#0D1B2A] transition duration-150"
                  >
                    View Map Coordinates &rarr;
                  </a>
                </div>
              </div>

              {/* Recruitment Pitch */}
              <div className="bg-[#0D1B2A] text-[#F5F1EB] border border-[#C9A84C]/20 rounded-lg p-6 flex flex-col gap-3 relative overflow-hidden shadow-inner">
                <div className="absolute right-0 bottom-0 w-16 h-16 bg-[#C9A84C]/5 rounded-full blur-xl pointer-events-none" />
                <span className="text-[9px] uppercase font-montserrat tracking-widest text-[#C9A84C] font-bold">
                  Human Capital
                </span>
                <EditableText
                  contentKey="contact.pitch.title"
                  defaultText="Join Our Operational Ecosystem"
                  as="h4"
                  className="font-serif text-base font-bold text-white"
                />
                <EditableText
                  contentKey="contact.pitch.body"
                  defaultText="LXN Holdings is continuously seeking high-integrity professionals, logistics coordinators, and software developers to engineer regional hubs."
                  as="p"
                  textarea={true}
                  className="font-sans text-[11px] text-[#F5F1EB]/70 leading-relaxed"
                />
              </div>

            </div>
          </div>

          {/* Careers Accordion Section */}
          <div className="flex flex-col gap-8 mt-8 border-t border-[#0D1B2A]/10 pt-16">
            <div className="flex flex-col items-center text-center gap-2">
              <span className="text-xs uppercase tracking-wider text-[#C9A84C] font-semibold font-montserrat flex items-center gap-1.5">
                <Building className="w-4 h-4" />
                Recruitment Desk
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#0D1B2A]">
                Active Corporate Opportunities
              </h2>
              <div className="w-12 h-0.5 bg-[#C9A84C] mt-1" />
            </div>

            {/* Careers Accordion Component */}
            <div className="max-w-4xl mx-auto w-full">
              <CareersAccordion />
            </div>
          </div>

        </div>
      </main>
    </SiteContentProvider>
  );
}
