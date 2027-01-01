import React from "react";
import { Award, Mail, MapPin, Phone } from "lucide-react";
import { fetchBootstrapData } from "@/lib/api";
import { sanitizeWhatsappHref } from "@/lib/format";
import { ContactForm } from "@/components/features/ContactForm";
import { TempleArchBand } from "@/components/ui/Ornaments";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Khatu Shyam Geelong – Cultural and Educational Society for enquiries about darshan, events, membership, seva, donations, and cultural programs.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { settings } = await fetchBootstrapData();
  const waHref =
    settings.social_whatsapp ||
    (settings.whatsapp ? sanitizeWhatsappHref(settings.whatsapp) : null) ||
    "#contact-form";

  return (
    <div className="bg-ivory">
      <TempleArchBand
        title="Contact Us"
        breadcrumb="Contact Us"
        subtitle="We welcome enquiries regarding darshan, upcoming festivals, cultural education, membership, seva, and sponsorship."
      />

      <section className="lotus-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="temple-card rounded-3xl p-7 space-y-5">
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  {settings.org_name}
                </h2>
                <ul className="space-y-4 text-sm text-ink-soft">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-maroon" />
                    <div>
                      <p className="font-semibold text-ink">Temple / Venue Address</p>
                      <p>{settings.address}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-maroon" />
                    <div>
                      <p className="font-semibold text-ink">Phone</p>
                      <a href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`} className="hover:text-maroon">
                        {settings.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-maroon" />
                    <div>
                      <p className="font-semibold text-ink">Email</p>
                      <a href={`mailto:${settings.email.replace(" (placeholder)", "")}`} className="break-words hover:text-maroon">
                        {settings.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Award className="mt-0.5 h-5 w-5 shrink-0 text-maroon" />
                    <div>
                      <p className="font-semibold text-ink">ABN</p>
                      <p>{settings.abn_placeholder}</p>
                    </div>
                  </li>
                </ul>
                {waHref.startsWith("http") && (
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-gold text-xs">
                    Chat on WhatsApp
                  </a>
                )}
              </div>

              <div className="overflow-hidden rounded-3xl border border-gold/45 bg-ivory-card shadow-sacred">
                {settings.google_maps_embed_url ? (
                  <iframe
                    src={settings.google_maps_embed_url}
                    title="Khatu Shyam Geelong Map"
                    loading="lazy"
                    className="h-64 w-full border-0"
                  />
                ) : (
                  <div className="flex h-56 flex-col items-center justify-center p-6 text-center">
                    <MapPin className="h-9 w-9 text-gold-deep" />
                    <p className="mt-2 font-serif text-lg font-semibold text-ink">
                      Geelong, Victoria, Australia
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-ink-muted">
                      Google Maps embed will activate once the verified address URL is configured in Admin Dashboard → Settings.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div id="contact-form" className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
