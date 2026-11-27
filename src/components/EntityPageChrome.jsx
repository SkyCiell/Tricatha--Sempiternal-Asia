import React from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { EVENTS_DATA } from "../data/eventsData";
import { companyInfo } from "../data/tsaData";

/**
 * Lightweight inline "Back to Business Group" return link at the top of each entity page.
 * Renders directly in page flow without creating a second navigation bar.
 */
export function EntityBreadcrumbHeader({ currentLabel, navigateTo, dark = false }) {
  const handleNav = (e, path) => {
    if (e) e.preventDefault();
    if (navigateTo) {
      navigateTo(path);
    } else {
      window.location.href = path;
    }
  };

  return (
    <div className={dark ? "bg-[#050F22]" : "bg-white"}>
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8 pt-6 pb-2 flex items-center gap-2.5 text-xs font-mono">
        <a
          href="/business-group"
          onClick={(e) => handleNav(e, "/business-group")}
          className={`inline-flex items-center gap-2 font-semibold uppercase tracking-wider min-h-[44px] pr-2 transition-colors ${dark
            ? "text-slate-300 hover:text-white"
            : "text-[#071731] hover:text-[#C8102E]"
            }`}
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#C8102E]" />
          <span>Back to Business Group</span>
        </a>

        <span className={dark ? "text-white/25" : "text-slate-300"}>/</span>

        <span
          className={`uppercase tracking-wider font-semibold ${dark ? "text-[#FF8596]" : "text-[#C8102E]"
            }`}
        >
          {currentLabel}
        </span>
      </div>
    </div>
  );
}

/**
 * Renders verified events from EVENTS_DATA linked to a given operating division.
 */
export function EntityLinkedEvents({ heading = "Documented Division Programs", kicker = "Verified Record", slugs = [], navigateTo, dark = false }) {
  const events = slugs
    .map((slug) => EVENTS_DATA.find((ev) => ev.slug === slug))
    .filter(Boolean);

  if (events.length === 0) return null;

  const handleOpenEvent = (e, slug) => {
    if (e) e.preventDefault();
    if (navigateTo) {
      navigateTo(`/events/${slug}`);
    } else {
      window.location.href = `/events/${slug}`;
    }
  };

  return (
    <section
      className={`py-16 sm:py-20 border-t ${dark ? "bg-[#050F22] text-white border-white/10" : "bg-[#FAF9F6] text-[#071731] border-[#E2E8F0]"
        }`}
    >
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-6 border-current/10">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
              {kicker}
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
              {heading}
            </h2>
          </div>

          <a
            href="/events"
            onClick={(e) => {
              e.preventDefault();
              navigateTo?.("/events");
            }}
            className={`text-xs font-mono uppercase tracking-wider font-semibold inline-flex items-center gap-1.5 min-h-[44px] transition-colors ${dark ? "text-slate-300 hover:text-white" : "text-[#071731] hover:text-[#C8102E]"
              }`}
          >
            <span>All Event Archives</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className={`grid grid-cols-1 ${events.length === 1 ? "lg:grid-cols-12" : events.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"} gap-6 lg:gap-8`}>
          {events.map((ev) => (
            <a
              key={ev.slug}
              href={`/events/${ev.slug}`}
              onClick={(e) => handleOpenEvent(e, ev.slug)}
              className={`group block border transition-colors overflow-hidden ${events.length === 1 ? "lg:col-span-12 grid grid-cols-1 lg:grid-cols-12" : "flex flex-col"
                } ${dark
                  ? "bg-[#071731] border-white/10 hover:border-white/30"
                  : "bg-white border-[#E2E8F0] hover:border-[#071731]/40"
                }`}
            >
              <div
                className={`relative overflow-hidden bg-[#071731] ${events.length === 1 ? "lg:col-span-6 aspect-[16/10]" : "aspect-[16/10]"
                  }`}
              >
                <img
                  src={ev.img || ev.coverImage}
                  alt={ev.title}
                  loading="lazy"
                  onError={(e) => {
                    if (ev.fallbackImg && e.currentTarget.src !== ev.fallbackImg) {
                      e.currentTarget.src = ev.fallbackImg;
                    }
                  }}
                  className={`w-full h-full object-cover ${ev.imgPosition || "object-center"} transition-transform duration-700 group-hover:scale-103`}
                />
              </div>

              <div
                className={`p-6 sm:p-8 flex flex-col justify-between gap-5 ${events.length === 1 ? "lg:col-span-6" : "flex-1"
                  }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
                    <span>{ev.category}</span>
                    <span className={dark ? "text-white/25" : "text-slate-300"}>·</span>
                    <span className={`inline-flex items-center gap-1 ${dark ? "text-slate-300" : "text-slate-500"}`}>
                      <Calendar className="w-3 h-3" />
                      {ev.date}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl sm:text-2xl font-bold leading-snug tracking-tight group-hover:text-[#C8102E] transition-colors">
                    {ev.title}
                  </h3>

                  <p className={`text-sm leading-relaxed line-clamp-3 ${dark ? "text-slate-300" : "text-slate-600"}`}>
                    {ev.description || ev.summary || ev.scope}
                  </p>
                </div>

                <div className={`pt-4 border-t flex items-center justify-between text-xs font-mono ${dark ? "border-white/10 text-slate-300" : "border-[#E2E8F0] text-slate-600"}`}>
                  <span className="truncate pr-3">{ev.venue}</span>
                  <span className="inline-flex items-center gap-1 font-semibold shrink-0 group-hover:translate-x-0.5 transition-transform">
                    View Dossier <ArrowRight className="w-3.5 h-3.5 text-[#C8102E]" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Shared Secretariat Inquiry & Contact Strip using verified companyInfo details.
 */
export function EntityContactBand({ entityName, headline, description, inquirySubject, navigateTo, dark = false }) {
  const waMessage = `Halo Sekretariat TSA, saya ingin berdiskusi mengenai mandat ${entityName}.`;
  const waHref = `https://wa.me/628121000784?text=${encodeURIComponent(waMessage)}`;
  const mailHref = `mailto:${companyInfo.email}?subject=${encodeURIComponent(inquirySubject || `Mandate Inquiry — ${entityName}`)}`;

  return (
    <section
      className={`py-16 sm:py-20 border-t ${dark ? "bg-[#071731] text-white border-white/10" : "bg-white text-[#071731] border-[#E2E8F0]"
        }`}
    >
      <div className="max-w-[1520px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
              Direct Secretariat Inquiry
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
              {headline}
            </h2>
            <p className={`text-sm sm:text-base leading-relaxed max-w-2xl ${dark ? "text-slate-300" : "text-slate-600"}`}>
              {description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigateTo?.("/contact")}
                className="btn-editorial-red text-xs py-3 px-6 cursor-pointer inline-flex items-center gap-2"
              >
                <span>Request Engagement Brief</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`min-h-[44px] px-5 py-2.5 border text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 transition-colors rounded-[4px] ${dark
                  ? "border-white/25 text-white hover:bg-white hover:text-[#071731]"
                  : "border-[#071731]/25 text-[#071731] hover:bg-[#071731] hover:text-white"
                  }`}
              >
                <MessageCircle className="w-4 h-4 text-[#C8102E]" />
                <span>WhatsApp Secretariat</span>
              </a>

              <a
                href="/business-group"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo?.("/business-group");
                }}
                className={`min-h-[44px] px-4 py-2.5 text-xs font-mono uppercase tracking-wider font-semibold inline-flex items-center gap-1.5 transition-colors ${dark ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-[#071731]"
                  }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Business Group Entities</span>
              </a>
            </div>
          </div>

          <div
            className={`lg:col-span-5 p-6 sm:p-8 border space-y-5 ${dark ? "bg-[#050F22] border-white/10" : "bg-[#FAF9F6] border-[#E2E8F0]"
              }`}
          >
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#C8102E] font-semibold">
              PT Tricatha Sempiternal Asia · Secretariat
            </div>

            <div className="space-y-4 text-sm">
              <a
                href={mailHref}
                className="flex items-start gap-3 group"
              >
                <Mail className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" />
                <div>
                  <div className={`text-[11px] font-mono uppercase tracking-wider ${dark ? "text-slate-400" : "text-slate-500"}`}>
                    Direct Email
                  </div>
                  <div className="font-semibold group-hover:text-[#C8102E] transition-colors">
                    {companyInfo.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${companyInfo.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-start gap-3 group"
              >
                <Phone className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" />
                <div>
                  <div className={`text-[11px] font-mono uppercase tracking-wider ${dark ? "text-slate-400" : "text-slate-500"}`}>
                    Telephone
                  </div>
                  <div className="font-semibold group-hover:text-[#C8102E] transition-colors">
                    {companyInfo.phone}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" />
                <div>
                  <div className={`text-[11px] font-mono uppercase tracking-wider ${dark ? "text-slate-400" : "text-slate-500"}`}>
                    Office Location
                  </div>
                  <div className={dark ? "text-slate-300 leading-relaxed" : "text-slate-600 leading-relaxed"}>
                    {companyInfo.address}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
