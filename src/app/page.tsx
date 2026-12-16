"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Check,
  Clock,
  KeyRound,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench,
  FileCheck2,
  Menu,
  X,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const AREAS = [
  "Lower Clapton E5",
  "Hackney Central E8",
  "Victoria Park E9",
  "Stoke Newington N16",
  "Dalston E8",
  "Homerton E9",
  "London Fields E8",
  "Islington N1",
];

const BLOCK_SERVICES = [
  {
    num: "01",
    title: "Service Charge Clarity",
    desc: "Every invoice, reserve fund line, and contractor quote is logged cleanly — no mystery admin fees or end-of-year surprises for leaseholders.",
    icon: FileCheck2,
  },
  {
    num: "02",
    title: "4-Hour Urgent Maintenance",
    desc: "Vetted Hackney and East London tradespeople on direct call. Leaks, communal electrics, and entry systems resolved without chasing three call centres.",
    icon: Wrench,
  },
  {
    num: "03",
    title: "Fire, Lift & Statutory Compliance",
    desc: "FRA schedules, EICR certificates, building insurance renewals, and Section 20 consultations managed proactively ahead of every deadline.",
    icon: ShieldCheck,
  },
];

const LETTINGS_SERVICES = [
  {
    num: "01",
    title: "Thoughtful Tenant Matching",
    desc: "Accompanied viewings from our Chatsworth Road office, rigorous referencing, and tenants who genuinely respect your property.",
    icon: KeyRound,
  },
  {
    num: "02",
    title: "Same-Day Rent Remittance",
    desc: "Automated rent tracking, transparent monthly statements, and zero-drama arrears prevention built around clear communication.",
    icon: Clock,
  },
  {
    num: "03",
    title: "Presentation & Home Staging",
    desc: "Editorial photography, floorplans, and light staging advice so your East London flat achieves its true market value without sitting void.",
    icon: Sparkles,
  },
];

export default function MilimoHome() {
  const [mode, setMode] = useState<"block" | "lettings">("block");
  const [units, setUnits] = useState<number>(12);
  const [monthlyRent, setMonthlyRent] = useState<number>(2200);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    postcode: "E5",
    enquiryType: "Block & Estate Management",
    notes: "",
  });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  const estimatedBlockFee = units * 265;
  const estimatedLettingFee = Math.round(monthlyRent * 0.1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#111815]">
      {/* Top Architectural Bar */}
      <header className="sticky top-0 z-50 border-b border-[#111815]/10 bg-[#F6F3EC]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#111815] text-[#F6F3EC]">
              <span className="font-serif text-lg italic leading-none">M</span>
            </div>
            <div>
              <span className="block font-serif text-xl font-semibold tracking-tight text-[#111815]">
                Milimo Limited
              </span>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#111815]/60">
                Lower Clapton · Est. 2010
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#111815]/75 md:flex">
            <a href="#services" className="transition hover:text-[#C45D3A]">
              Services
            </a>
            <a href="#calculator" className="transition hover:text-[#C45D3A]">
              Fee Clarity
            </a>
            <a href="#standard" className="transition hover:text-[#C45D3A]">
              Our Standard
            </a>
            <a href="#contact" className="transition hover:text-[#C45D3A]">
              Chatsworth Rd Office
            </a>
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <a
              href="tel:+442080903058"
              className="flex items-center gap-2 text-sm font-medium text-[#111815]/80 transition hover:text-[#C45D3A]"
            >
              <Phone className="h-3.5 w-3.5" />
              020 8090 3058
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#111815] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F3EC] transition hover:bg-[#243B31]"
            >
              Book Valuation
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#111815]/15 md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[#111815]/10 bg-[#F6F3EC] md:hidden"
            >
              <div className="flex flex-col gap-4 px-6 py-6 text-sm font-medium">
                <a href="#services" onClick={() => setMobileMenu(false)}>
                  Services
                </a>
                <a href="#calculator" onClick={() => setMobileMenu(false)}>
                  Fee Clarity
                </a>
                <a href="#standard" onClick={() => setMobileMenu(false)}>
                  Our Standard
                </a>
                <a href="#contact" onClick={() => setMobileMenu(false)}>
                  Book a Consultation
                </a>
                <a
                  href="tel:+442080903058"
                  className="inline-flex items-center gap-2 pt-2 font-semibold text-[#C45D3A]"
                >
                  <Phone className="h-4 w-4" /> +44 20 8090 3058
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Editorial Hero */}
      <section ref={heroRef} className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#111815]/15 bg-white/60 px-4 py-1.5 text-xs font-medium tracking-wide text-[#243B31]"
              >
                <span className="h-2 w-2 rounded-full bg-[#C45D3A]" />
                166 Chatsworth Road, Hackney E5 · Company No. 07462503
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
                className="font-serif text-5xl leading-[1.03] font-medium tracking-tight text-[#111815] sm:text-6xl lg:text-7xl"
              >
                Property care built on{" "}
                <span className="italic text-[#C45D3A]">straight answers</span>,
                not agency fog.
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
              className="lg:col-span-5 lg:pb-2"
            >
              <p className="text-base leading-relaxed text-[#111815]/75 sm:text-lg">
                Since 2010, Milimo Limited has looked after residential blocks,
                period conversions, and private portfolios across Hackney and
                East London. Fast maintenance, open books, and a local team that
                actually picks up the phone.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#243B31] px-7 py-3.5 text-sm font-semibold text-[#F6F3EC] transition hover:bg-[#111815]"
                >
                  Request a Proposal
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#calculator"
                  className="inline-flex items-center gap-2 rounded-full border border-[#111815]/20 px-6 py-3.5 text-sm font-medium text-[#111815] transition hover:border-[#111815]"
                >
                  Estimate Your Fees
                </a>
              </div>
            </motion.div>
          </div>

          {/* Parallax Architectural Visual */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.25, ease: EASE }}
            className="relative mt-12 overflow-hidden rounded-[2rem] border border-[#111815]/10 bg-[#243B31] shadow-2xl shadow-[#111815]/10"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden lg:aspect-[21/9]">
              <motion.img
                style={{ y: heroImageY, scale: heroScale }}
                src="/images/milimo-hero.jpg"
                alt="Contemporary East London residential apartment block managed by Milimo Limited"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111815]/70 via-[#111815]/15 to-transparent" />

              <div className="absolute right-6 bottom-6 left-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:right-10 lg:bottom-8 lg:left-10">
                <div className="text-[#F6F3EC]">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#F6F3EC]/70">
                    East London Specialists
                  </p>
                  <p className="mt-1 font-serif text-2xl sm:text-3xl">
                    Block Management · Lettings · Estate Advisory
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <div className="rounded-2xl border border-white/15 bg-[#111815]/60 px-4 py-3 backdrop-blur-md">
                    <span className="block font-serif text-2xl text-[#F6F3EC]">
                      16+ yrs
                    </span>
                    <span className="text-[11px] text-[#F6F3EC]/70">
                      Incorporated 2010
                    </span>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-[#111815]/60 px-4 py-3 backdrop-blur-md">
                    <span className="block font-serif text-2xl text-[#F6F3EC]">
                      &lt; 4 hrs
                    </span>
                    <span className="text-[11px] text-[#F6F3EC]/70">
                      Urgent trade dispatch
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* East London Postcode Strip */}
      <div className="border-y border-[#111815]/10 bg-[#ECE7DC] py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-6 text-xs font-medium uppercase tracking-[0.18em] text-[#111815]/65">
          {AREAS.map((area) => (
            <span key={area} className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-[#C45D3A]" />
              {area}
            </span>
          ))}
        </div>
      </div>

      {/* Dual-Path Services Section */}
      <section id="services" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C45D3A]">
                What We Manage
              </span>
              <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#111815] sm:text-5xl">
                Two disciplines, one accountable local office.
              </h2>
            </div>

            {/* Interactive Mode Switcher */}
            <div className="inline-flex rounded-full border border-[#111815]/15 bg-[#ECE7DC] p-1.5">
              <button
                onClick={() => setMode("block")}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                  mode === "block"
                    ? "bg-[#111815] text-[#F6F3EC] shadow-sm"
                    : "text-[#111815]/65 hover:text-[#111815]"
                }`}
              >
                Block & Estate Management
              </button>
              <button
                onClick={() => setMode("lettings")}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                  mode === "lettings"
                    ? "bg-[#111815] text-[#F6F3EC] shadow-sm"
                    : "text-[#111815]/65 hover:text-[#111815]"
                }`}
              >
                Residential Lettings
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mt-14 grid gap-6 md:grid-cols-3"
            >
              {(mode === "block" ? BLOCK_SERVICES : LETTINGS_SERVICES).map(
                (item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.num}
                      className="group flex flex-col justify-between rounded-3xl border border-[#111815]/10 bg-white/75 p-8 transition hover:-translate-y-1 hover:border-[#C45D3A]/40 hover:shadow-xl hover:shadow-[#111815]/5"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-sm italic text-[#C45D3A]">
                            {item.num}
                          </span>
                          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F6F3EC] text-[#243B31] transition group-hover:bg-[#243B31] group-hover:text-[#F6F3EC]">
                            <Icon className="h-5 w-5" />
                          </div>
                        </div>
                        <h3 className="mt-8 font-serif text-2xl font-medium text-[#111815]">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#111815]/70">
                          {item.desc}
                        </p>
                      </div>
                      <div className="mt-8 border-t border-[#111815]/10 pt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#243B31]">
                        Included in full service →
                      </div>
                    </div>
                  );
                }
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Interactive Fee Clarity Calculator */}
      <section id="calculator" className="bg-[#111815] py-24 text-[#F6F3EC] lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C45D3A]">
                Zero Hidden Markup
              </span>
              <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
                Know what management costs before we even meet.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#F6F3EC]/70">
                Too many London managing agents hide their margin inside
                contractor markups and vague annual extras. Slide below for an
                honest guide figure for your block or rental property.
              </p>

              <div className="mt-8 space-y-3 text-sm text-[#F6F3EC]/80">
                {[
                  "0% commission kickbacks on maintenance contractors",
                  "Dedicated Hackney manager — never a rotating call centre",
                  "Digital landlord & RTM director statement portal",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C45D3A]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-white/10 bg-[#1A2420] p-8 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#F6F3EC]/55">
                      Interactive Fee Estimator
                    </p>
                    <p className="mt-1 font-serif text-2xl">
                      {mode === "block"
                        ? "Block & RTM Management"
                        : "Full Residential Lettings"}
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      setMode(mode === "block" ? "lettings" : "block")
                    }
                    className="rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-[#F6F3EC] transition hover:bg-white/10"
                  >
                    Switch to {mode === "block" ? "Lettings" : "Block Mgmt"}
                  </button>
                </div>

                {mode === "block" ? (
                  <div className="mt-8">
                    <div className="flex items-end justify-between">
                      <label className="text-sm text-[#F6F3EC]/75">
                        Number of flats / units in block
                      </label>
                      <span className="font-serif text-3xl text-[#C45D3A]">
                        {units} units
                      </span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={60}
                      value={units}
                      onChange={(e) => setUnits(Number(e.target.value))}
                      className="mt-4 h-2 w-full cursor-pointer accent-[#C45D3A]"
                    />
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl bg-[#111815] p-5">
                        <p className="text-xs uppercase tracking-[0.16em] text-[#F6F3EC]/55">
                          Guide Annual Fee
                        </p>
                        <p className="mt-2 font-serif text-4xl text-[#F6F3EC]">
                          £{estimatedBlockFee.toLocaleString()}
                          <span className="text-base text-[#F6F3EC]/55">/yr</span>
                        </p>
                      </div>
                      <div className="rounded-2xl bg-[#111815] p-5">
                        <p className="text-xs uppercase tracking-[0.16em] text-[#F6F3EC]/55">
                          Per Flat Equivalent
                        </p>
                        <p className="mt-2 font-serif text-4xl text-[#C45D3A]">
                          £22
                          <span className="text-base text-[#F6F3EC]/55">/mo</span>
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-8">
                    <div className="flex items-end justify-between">
                      <label className="text-sm text-[#F6F3EC]/75">
                        Expected monthly rent
                      </label>
                      <span className="font-serif text-3xl text-[#C45D3A]">
                        £{monthlyRent.toLocaleString()}/mo
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1200}
                      max={5500}
                      step={50}
                      value={monthlyRent}
                      onChange={(e) => setMonthlyRent(Number(e.target.value))}
                      className="mt-4 h-2 w-full cursor-pointer accent-[#C45D3A]"
                    />
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl bg-[#111815] p-5">
                        <p className="text-xs uppercase tracking-[0.16em] text-[#F6F3EC]/55">
                          Full Management (10%)
                        </p>
                        <p className="mt-2 font-serif text-4xl text-[#F6F3EC]">
                          £{estimatedLettingFee}
                          <span className="text-base text-[#F6F3EC]/55">/mo</span>
                        </p>
                      </div>
                      <div className="rounded-2xl bg-[#111815] p-5">
                        <p className="text-xs uppercase tracking-[0.16em] text-[#F6F3EC]/55">
                          Net to Landlord
                        </p>
                        <p className="mt-2 font-serif text-4xl text-[#C45D3A]">
                          £{(monthlyRent - estimatedLettingFee).toLocaleString()}
                          <span className="text-base text-[#F6F3EC]/55">/mo</span>
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#F6F3EC]/60">
                    Exact fees confirmed after a free Chatsworth Road or on-site walkthrough.
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C45D3A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F3EC] transition hover:bg-[#d86b47]"
                  >
                    Lock In Proposal
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Feature — The Milimo Standard */}
      <section id="standard" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-[2rem] border border-[#111815]/10">
                <img
                  src="/images/milimo-interior.jpg"
                  alt="Sunlit East London apartment interior"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="lg:col-span-6"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C45D3A]">
                Why Hackney Landlords Switch
              </span>
              <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#111815] sm:text-5xl">
                A building stays valuable when someone actually walks its hallways.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#111815]/75">
                Big national agencies manage East London blocks from regional
                offices miles away. We are right on Chatsworth Road. We know the
                builders, the roofers, the borough licensing officers, and the
                streets your tenants live on.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#111815]/10 bg-white/70 p-5">
                  <Building2 className="h-5 w-5 text-[#243B31]" />
                  <h3 className="mt-3 font-serif text-xl font-medium">
                    Quarterly Site Inspections
                  </h3>
                  <p className="mt-1.5 text-sm text-[#111815]/65">
                    Photo-logged communal and exterior checks so minor wear never
                    turns into a £15k roof bill.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#111815]/10 bg-white/70 p-5">
                  <ShieldCheck className="h-5 w-5 text-[#243B31]" />
                  <h3 className="mt-3 font-serif text-xl font-medium">
                    Registered Since 2010
                  </h3>
                  <p className="mt-1.5 text-sm text-[#111815]/65">
                    Milimo Limited (Co. No. 07462503) — over a decade of steady,
                    compliant London estate stewardship.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact & Office Section */}
      <section id="contact" className="border-t border-[#111815]/10 bg-[#ECE7DC] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C45D3A]">
                Speak With Us Directly
              </span>
              <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight sm:text-5xl">
                Drop into Chatsworth Road or book a call.
              </h2>
              <p className="mt-4 text-base text-[#111815]/70">
                Whether you&apos;re an RTM director frustrated with your current
                managing agent or a landlord preparing a flat for let, we&apos;ll
                give you a clear, no-obligation plan within 24 hours.
              </p>

              <div className="mt-10 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C45D3A]" />
                  <div>
                    <p className="font-semibold text-[#111815]">Local Office</p>
                    <p className="text-[#111815]/70">
                      166 Chatsworth Road, Lower Clapton, London E5 0LT
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C45D3A]" />
                  <div>
                    <p className="font-semibold text-[#111815]">Direct Line</p>
                    <a
                      href="tel:+442080903058"
                      className="text-[#111815]/70 underline decoration-[#C45D3A]/40 underline-offset-4 hover:text-[#C45D3A]"
                    >
                      +44 20 8090 3058
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-[#111815]/10 bg-[#F6F3EC] p-8 shadow-xl shadow-[#111815]/5 sm:p-10">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 text-center"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#243B31] text-[#F6F3EC]">
                      <Check className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-serif text-3xl text-[#111815]">
                      Enquiry received, {formData.name || "thank you"}.
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-sm text-[#111815]/70">
                      A senior property manager at our Chatsworth Road office
                      will call you back shortly, or reach us directly on{" "}
                      <strong>020 8090 3058</strong>.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#C45D3A] underline underline-offset-4"
                    >
                      Send another enquiry
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#111815]/70">
                          Your Name
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="e.g. Hannah Patel"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="mt-2 w-full rounded-xl border border-[#111815]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#243B31]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#111815]/70">
                          Phone Number
                        </label>
                        <input
                          required
                          type="tel"
                          placeholder="+44 7..."
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="mt-2 w-full rounded-xl border border-[#111815]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#243B31]"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#111815]/70">
                          Service Needed
                        </label>
                        <select
                          value={formData.enquiryType}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              enquiryType: e.target.value,
                            })
                          }
                          className="mt-2 w-full rounded-xl border border-[#111815]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#243B31]"
                        >
                          <option>Block & Estate Management</option>
                          <option>Full Residential Lettings</option>
                          <option>Property Valuation</option>
                          <option>Commercial Lettings</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#111815]/70">
                          Property Postcode
                        </label>
                        <input
                          type="text"
                          value={formData.postcode}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              postcode: e.target.value,
                            })
                          }
                          className="mt-2 w-full rounded-xl border border-[#111815]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#243B31]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#111815]/70">
                        Tell Us About Your Property or Block
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Number of units, current situation, or when you'd like us to take over..."
                        value={formData.notes}
                        onChange={(e) =>
                          setFormData({ ...formData, notes: e.target.value })
                        }
                        className="mt-2 w-full rounded-xl border border-[#111815]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#243B31]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#111815] py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F3EC] transition hover:bg-[#243B31]"
                    >
                      Request Transparent Proposal
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#111815]/10 bg-[#111815] py-10 text-xs text-[#F6F3EC]/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row lg:px-10">
          <p>
            © {new Date().getFullYear()} Milimo Limited · Registered in England
            & Wales (No. 07462503)
          </p>
          <p>166 Chatsworth Road, Lower Clapton, London E5 0LT · 020 8090 3058</p>
        </div>
      </footer>
    </div>
  );
}
