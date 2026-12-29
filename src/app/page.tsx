"use client";

import { useState } from "react";
import {
  Heart,
  GraduationCap,
  MapPin,
  Sparkles,
  Search,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Bookmark,
} from "lucide-react";
import { PROFILES, type Profile } from "@/data/profiles";

export default function HomePage() {
  const [filter, setFilter] = useState<"all" | "female" | "male">("all");
  const [query, setQuery] = useState("");
  const [sentInterests, setSentInterests] = useState<string[]>([]);
  const [shortlisted, setShortlisted] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [photoIndexes, setPhotoIndexes] = useState<Record<string, number>>({});

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  const toggleInterest = (profile: Profile) => {
    if (sentInterests.includes(profile.id)) {
      setSentInterests((prev) => prev.filter((id) => id !== profile.id));
      showToast(`Interest removed for ${profile.nickname}`);
    } else {
      setSentInterests((prev) => [...prev, profile.id]);
      showToast(`Interest sent to ${profile.nickname}!`);
    }
  };

  const toggleShortlist = (profile: Profile) => {
    if (shortlisted.includes(profile.id)) {
      setShortlisted((prev) => prev.filter((id) => id !== profile.id));
      showToast(`Removed ${profile.nickname} from shortlist`);
    } else {
      setShortlisted((prev) => [...prev, profile.id]);
      showToast(`Saved ${profile.nickname} to shortlist!`);
    }
  };

  const changePhoto = (id: string, total: number, dir: 1 | -1) => {
    setPhotoIndexes((prev) => {
      const current = prev[id] ?? 0;
      const next = (current + dir + total) % total;
      return { ...prev, [id]: next };
    });
  };

  const filteredProfiles = PROFILES.filter((p) => {
    const matchesGender = filter === "all" || p.gender === filter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.nickname.toLowerCase().includes(q) ||
      p.education.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q);
    return matchesGender && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#4A0E17]">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 border-b border-[#D4AF37]/30 bg-[#FAF6F0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-6 w-6 fill-[#4A0E17] text-[#4A0E17]" />
            <span className="font-serif text-2xl font-bold tracking-wide text-[#4A0E17]">
              Bondhon
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium">
            <a href="#profiles" className="hover:text-[#B89225]">
              Profiles
            </a>
            <span className="rounded-full bg-[#4A0E17] px-4 py-1.5 text-xs text-[#D4AF37]">
              {shortlisted.length} Saved
            </span>
          </div>
        </div>
      </nav>

      {/* Split Hero Header */}
      <header className="relative overflow-hidden py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#4A0E17]/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#4A0E17]">
              <Sparkles className="h-3.5 w-3.5 text-[#B89225]" />
              Modern Muslim Matrimony
            </span>
            <h1 className="font-serif text-4xl font-bold leading-tight md:text-6xl">
              Where Dignified Families Find{" "}
              <span className="text-[#B89225]">Lifelong Companionship</span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#4A0E17]/75 md:text-lg">
              Connecting educated families and friends across Bangladesh and
              worldwide—crafted with elegance, warmth, and a little bit of fun.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#profiles"
                className="rounded-full bg-[#4A0E17] px-8 py-3.5 text-sm font-semibold text-[#FAF6F0] shadow-lg transition hover:bg-[#611320]"
              >
                Explore Profiles
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:ml-auto">
            <div className="absolute -inset-3 rounded-3xl border border-[#D4AF37]/50" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="/images/hero-feature.jpg"
                alt="Bondhon featured header"
                className="h-full w-full object-cover object-center transition duration-700 hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#4A0E17]/90 via-[#4A0E17]/40 to-transparent p-6 pt-20">
                <p className="font-serif text-lg font-medium text-[#FAF6F0]">
                  Authentic Stories. Real Smiles.
                </p>
                <p className="text-xs uppercase tracking-wide text-[#D4AF37]">
                  Bangladesh &amp; Global
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Profiles Section */}
      <section id="profiles" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-serif text-3xl font-bold md:text-4xl">
              Featured Profiles
            </h2>
            <p className="mt-2 text-sm text-[#4A0E17]/70">
              Browse curated bride and groom profiles on Bondhon.
            </p>
          </div>

          {/* Search & Filter */}
          <div className="flex w-full flex-wrap items-center gap-3 md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#4A0E17]/50" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, CU, Australia..."
                className="w-full rounded-full border border-[#D4AF37]/40 bg-white py-2 pl-10 pr-4 text-sm outline-none focus:border-[#4A0E17]"
              />
            </div>
            {(["all", "female", "male"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide transition ${
                  filter === tab
                    ? "bg-[#4A0E17] text-[#FAF6F0]"
                    : "border border-[#D4AF37]/50 text-[#4A0E17] hover:bg-[#D4AF37]/10"
                }`}
              >
                {tab === "all" ? "All" : tab === "female" ? "Brides" : "Grooms"}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:max-w-4xl">
          {filteredProfiles.map((profile) => {
            const activeIdx = photoIndexes[profile.id] ?? 0;
            const isInterested = sentInterests.includes(profile.id);
            const isSaved = shortlisted.includes(profile.id);

            return (
              <div
                key={profile.id}
                className="group overflow-hidden rounded-3xl border border-[#D4AF37]/40 bg-white shadow-xl transition hover:shadow-2xl"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#4A0E17]/10">
                  <img
                    src={profile.photos[activeIdx]}
                    alt={profile.nickname}
                    className="h-full w-full object-cover object-top transition duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#4A0E17]/90 via-[#4A0E17]/40 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-[#4A0E17]/85 px-3 py-1 text-xs font-semibold text-[#D4AF37] backdrop-blur-sm">
                    <Sparkles className="h-3.5 w-3.5" />
                    {profile.gender === "female" ? "Featured Bride" : "Featured Groom"}
                  </div>
                  <button
                    onClick={() => toggleShortlist(profile)}
                    aria-label="Shortlist profile"
                    className="absolute top-4 right-4 rounded-full bg-[#4A0E17]/75 p-2 text-[#FAF6F0] backdrop-blur-sm transition hover:bg-[#4A0E17]"
                  >
                    <Bookmark
                      className={`h-4 w-4 ${isSaved ? "fill-[#D4AF37] text-[#D4AF37]" : ""}`}
                    />
                  </button>

                  {/* Multi-Photo Controls */}
                  {profile.photos.length > 1 && (
                    <>
                      <button
                        onClick={() => changePhoto(profile.id, profile.photos.length, -1)}
                        className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-[#4A0E17]/60 p-1.5 text-[#FAF6F0] hover:bg-[#4A0E17]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => changePhoto(profile.id, profile.photos.length, 1)}
                        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-[#4A0E17]/60 p-1.5 text-[#FAF6F0] hover:bg-[#4A0E17]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                        {profile.photos.map((_, idx) => (
                          <span
                            key={idx}
                            className={`h-2 rounded-full transition-all ${
                              activeIdx === idx ? "w-6 bg-[#D4AF37]" : "w-2 bg-[#FAF6F0]/60"
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}

                  {/* Name & Age */}
                  <div className="absolute right-5 bottom-8 left-5 text-[#FAF6F0]">
                    <h3 className="font-serif text-2xl font-bold">
                      {profile.nickname},{" "}
                      <span className="font-normal text-[#D4AF37]">{profile.age}</span>
                    </h3>
                  </div>
                </div>

                <div className="space-y-3 p-6">
                  <div className="flex items-center gap-2 text-sm font-medium text-[#4A0E17]">
                    <GraduationCap className="h-4 w-4 text-[#B89225]" />
                    <span>{profile.education}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#4A0E17]/75">
                    <MapPin className="h-4 w-4 text-[#B89225]" />
                    <span>{profile.location}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#4A0E17]/80">
                    {profile.about}
                  </p>
                  <button
                    onClick={() => toggleInterest(profile)}
                    className={`mt-2 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition ${
                      isInterested
                        ? "bg-[#D4AF37] text-[#4A0E17]"
                        : "bg-[#4A0E17] text-[#FAF6F0] hover:bg-[#611320]"
                    }`}
                  >
                    {isInterested ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Interest Sent
                      </>
                    ) : (
                      <>
                        <Heart className="h-4 w-4 text-[#D4AF37]" />
                        Send Interest
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 border-t border-[#D4AF37]/30 bg-[#4A0E17] py-10 text-center text-sm text-[#FAF6F0]/80">
        <p className="font-serif text-lg text-[#D4AF37]">Bondhon</p>
        <p className="mt-1 text-xs">Made with love &amp; fun © 2026</p>
      </footer>

      {/* Toast */}
      {toast && (
        <div className="fixed right-6 bottom-6 z-50 rounded-full bg-[#4A0E17] px-5 py-3 text-sm font-medium text-[#FAF6F0] shadow-2xl ring-1 ring-[#D4AF37]/50">
          {toast}
        </div>
      )}
    </div>
  );
}
