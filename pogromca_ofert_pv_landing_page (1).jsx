import React, { useMemo, useState } from "react";

function Icon({ name, className = "" }) {
  const paths = {
    alert: ["M12 3 2.5 20h19L12 3Z", "M12 9v4", "M12 17h.01"],
    arrow: ["M5 12h14", "M13 5l7 7-7 7"],
    check: ["M20 6 9 17l-5-5"],
    down: ["M6 9l6 6 6-6"],
    clipboard: ["M9 4h6", "M9 4a3 3 0 0 1 6 0", "M8 6H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2", "M8 13l2.5 2.5L16 10"],
    download: ["M12 3v12", "M7 10l5 5 5-5", "M5 21h14"],
    file: ["M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z", "M14 3v6h6", "M8 13h8", "M8 17h6"],
    gauge: ["M4 14a8 8 0 0 1 16 0", "M12 14l4-4", "M5 19h14"],
    mail: ["M4 6h16v12H4z", "M4 7l8 6 8-6"],
    menu: ["M4 6h16", "M4 12h16", "M4 18h16"],
    phone: ["M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3l2 5-2 1a13 13 0 0 0 7 7l1-2 5 2Z"],
    shield: ["M12 3l8 4v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4Z", "M8.5 12.5l2.5 2.5 5-6"],
    spark: ["M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z"],
    x: ["M6 6l12 12", "M18 6L6 18"],
    zap: ["M13 2 4 14h7l-1 8 9-12h-7l1-8Z"],
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {(paths[name] || paths.check).map((d, index) => <path key={index} d={d} />)}
    </svg>
  );
}

const checklist = [
  {
    question: "Czy w ofercie wskazano, jakich złączek MC4 używa wykonawca?",
    why: "Brak informacji o złączkach często oznacza, że klient nie wie, co realnie zostanie zamontowane na dachu.",
  },
  {
    question: "Czy wykonawca deklaruje, że nie miesza złączek różnych producentów bez uzasadnienia technicznego?",
    why: "Niekompatybilne komponenty po stronie DC mogą zwiększać ryzyko awarii i przegrzewania połączeń.",
  },
  {
    question: "Czy firma wykonuje pomiar rezystancji uziemienia?",
    why: "Pomiary są jednym z kluczowych elementów potwierdzających poprawność wykonania instalacji elektrycznej.",
  },
  {
    question: "Czy po montażu otrzymasz protokoły pomiarowe?",
    why: "Bez protokołów klient ma ograniczoną możliwość weryfikacji jakości wykonania.",
  },
  {
    question: "Czy wiadomo, kto realnie wykona montaż: stała ekipa czy przypadkowi podwykonawcy?",
    why: "Jakość montażu zależy od ludzi, procedur i odpowiedzialności, a nie tylko od marki paneli.",
  },
  {
    question: "Czy oferta zawiera konkretne zabezpieczenia po stronie AC i DC?",
    why: "Ogólne określenie „zabezpieczenia w cenie” nie mówi nic o klasie zastosowanych rozwiązań.",
  },
  {
    question: "Czy podano marki i modele ograniczników przepięć?",
    why: "Profesjonalna oferta nie powinna ukrywać kluczowych komponentów instalacji.",
  },
  {
    question: "Czy jasno opisano, kto odpowiada za gwarancję na montaż?",
    why: "Gwarancja producenta paneli to nie to samo, co odpowiedzialność za jakość wykonania instalacji.",
  },
  {
    question: "Czy wiadomo, jak wygląda proces reklamacji po montażu?",
    why: "Dobra oferta opisuje nie tylko sprzedaż, ale też obsługę po wykonaniu instalacji.",
  },
  {
    question: "Czy firma wykonuje audyt techniczny dachu i instalacji elektrycznej przed montażem?",
    why: "Audyt zmniejsza ryzyko błędnego doboru komponentów, tras kablowych i sposobu montażu.",
  },
  {
    question: "Czy klient otrzymuje dokumentację powykonawczą?",
    why: "Dokumentacja jest ważna dla serwisu, ubezpieczenia, reklamacji i późniejszych zmian w instalacji.",
  },
  {
    question: "Czy cena zawiera wszystkie elementy, czy część prac może być dodatkowo płatna?",
    why: "Niska cena początkowa bywa efektem pominięcia kosztów, które pojawiają się dopiero później.",
  },
];

const redFlags = [
  "„Panie, wszystko będzie dobrze” zamiast konkretów technicznych",
  "brak marek i modeli zabezpieczeń w ofercie",
  "zero informacji o pomiarach i dokumentacji",
  "presja na szybką decyzję tylko ze względu na rabat",
  "gwarancja opisana jednym ogólnym zdaniem",
];

const proofItems = [
  {
    icon: <Icon name="shield" className="h-5 w-5" />,
    title: "Bezpieczeństwo techniczne",
    text: "Pytania dotykają elementów, które realnie wpływają na trwałość i bezpieczeństwo instalacji.",
  },
  {
    icon: <Icon name="clipboard" className="h-5 w-5" />,
    title: "Weryfikacja oferty",
    text: "Klient widzi, czy oferta jest kompletna, czy wygląda dobrze tylko na pierwszej stronie PDF-a.",
  },
  {
    icon: <Icon name="gauge" className="h-5 w-5" />,
    title: "Decyzja bez presji",
    text: "Checklistę można przejść w kilka minut przed rozmową z handlowcem lub podpisaniem umowy.",
  },
];

const faqs = [
  {
    q: "Czy najtańsza oferta PV zawsze jest zła?",
    a: "Nie. Niska cena nie jest problemem sama w sobie. Problem zaczyna się wtedy, gdy wynika z oszczędności na zabezpieczeniach, dokumentacji, pomiarach, jakości montażu albo obsłudze po sprzedaży.",
  },
  {
    q: "Czy muszę znać się na fotowoltaice, żeby użyć checklisty?",
    a: "Nie. Checklistę przygotowano tak, żeby osoba bez technicznego zaplecza mogła zadać konkretne pytania i rozpoznać odpowiedzi wymijające.",
  },
  {
    q: "Czy mogę użyć jej podczas rozmowy z inną firmą?",
    a: "Tak. Taki jest cel przewodnika. Dobra firma powinna umieć spokojnie odpowiedzieć na konkretne pytania techniczne.",
  },
  {
    q: "Co dostanę po wypełnieniu formularza?",
    a: "Otrzymasz PDF „Pogromca Ofert PV” oraz możliwość przejścia interaktywnej checklisty oceny oferty.",
  },
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function SectionBadge({ children, variant = "dark" }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]",
        variant === "dark"
          ? "border-amber-400/30 bg-amber-400/10 text-amber-200"
          : "border-slate-200 bg-white text-slate-500 shadow-sm"
      )}
    >
      <Icon name="spark" className="h-3.5 w-3.5" />
      {children}
    </div>
  );
}

function PrimaryButton({ children, className = "", href = "#lead-form" }) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-400 px-6 py-4 text-sm font-black text-slate-950 shadow-[0_20px_60px_rgba(251,191,36,0.28)] transition hover:-translate-y-0.5 hover:bg-amber-300",
        className
      )}
    >
      {children}
      <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
    </a>
  );
}

function SecondaryButton({ children, className = "", href = "#checklista" }) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/8 px-6 py-4 text-sm font-bold text-white backdrop-blur transition hover:bg-white/14",
        className
      )}
    >
      {children}
    </a>
  );
}

function PdfMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[410px]">
      <div className="absolute -inset-10 rounded-[3rem] bg-amber-400/20 blur-3xl" />
      <div className="relative rotate-2 rounded-[2.4rem] border border-white/10 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
        <div className="rounded-[2rem] border border-slate-800 bg-slate-950 p-5 text-white shadow-inner">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-amber-400" />
              <div className="h-3 w-3 rounded-full bg-emerald-400" />
            </div>
            <span className="text-xs text-slate-400">Pocket Guide</span>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-black p-6">
            <div className="mb-5 inline-flex rounded-full bg-amber-400 px-3 py-1 text-xs font-black uppercase tracking-wider text-slate-950">
              PDF + checklista
            </div>
            <h3 className="text-3xl font-black leading-tight tracking-tight">
              Pogromca Ofert PV
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              12 pytań, które ujawniają ukryte ryzyka w tanich ofertach fotowoltaiki.
            </p>

            <div className="mt-8 space-y-3">
              {[
                "Złączki MC4",
                "Uziemienie i pomiary",
                "Zabezpieczenia AC/DC",
                "Gwarancja i serwis",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                  <Icon name="check" className="h-5 w-5 text-emerald-300" />
                  <span className="text-sm font-semibold text-slate-100">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-amber-300/25 bg-amber-300/10 p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-200">
                Pytanie nr 01
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-100">
                Czy używacie oryginalnych lub kompatybilnych certyfikowanych złączek MC4?
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-8 -left-4 hidden rounded-3xl border border-white/10 bg-slate-900/90 p-4 shadow-2xl backdrop-blur md:block">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-emerald-400/15 p-3 text-emerald-300">
            <Icon name="shield" className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400">Efekt</p>
            <p className="text-sm font-black text-white">Oferta bez zgadywania</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChecklistApp() {
  const [answers, setAnswers] = useState({});

  const score = useMemo(() => {
    return Object.values(answers).reduce((acc, value) => acc + (value === "yes" ? 1 : 0), 0);
  }, [answers]);

  const completed = Object.keys(answers).length;
  const progress = Math.round((completed / checklist.length) * 100);

  const result = useMemo(() => {
    if (completed < checklist.length) {
      return {
        label: "Wypełnij checklistę",
        title: "Odpowiedz na wszystkie pytania, żeby zobaczyć wynik.",
        text: "Wynik pokaże, czy oferta wygląda solidnie, wymaga doprecyzowania, czy ma podwyższone ryzyko.",
        tone: "neutral",
      };
    }
    if (score >= 10) {
      return {
        label: "Oferta wygląda solidnie",
        title: "Masz większość kluczowych informacji.",
        text: "Oferta zawiera wiele ważnych elementów technicznych. Warto jeszcze potwierdzić szczegóły dokumentacji, serwisu i odpowiedzialności gwarancyjnej.",
        tone: "good",
      };
    }
    if (score >= 6) {
      return {
        label: "Oferta wymaga sprawdzenia",
        title: "Są elementy, które trzeba doprecyzować.",
        text: "To nie oznacza automatycznie złej oferty, ale przed podpisaniem umowy warto zadać dodatkowe pytania i poprosić o brakujące informacje.",
        tone: "warning",
      };
    }
    return {
      label: "Oferta wysokiego ryzyka",
      title: "Brakuje wielu istotnych informacji.",
      text: "Taka oferta może wyglądać atrakcyjnie cenowo, ale bez konkretów technicznych trudno ocenić bezpieczeństwo, jakość montażu i odpowiedzialność po sprzedaży.",
      tone: "danger",
    };
  }, [completed, score]);

  const resultClasses = {
    neutral: "border-slate-200 bg-white",
    good: "border-emerald-200 bg-emerald-50",
    warning: "border-amber-200 bg-amber-50",
    danger: "border-red-200 bg-red-50",
  };

  const resultIconClasses = {
    neutral: "bg-slate-900 text-white",
    good: "bg-emerald-600 text-white",
    warning: "bg-amber-500 text-slate-950",
    danger: "bg-red-600 text-white",
  };

  const setAnswer = (index, value) => {
    setAnswers((current) => ({ ...current, [index]: value }));
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/70 md:p-6">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-amber-600">Interaktywna checklista</p>
            <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-950 md:text-3xl">
              Sprawdź ofertę w 3 minuty
            </h3>
          </div>
          <div className="rounded-2xl bg-slate-950 px-4 py-3 text-white">
            <p className="text-xs text-slate-400">Postęp</p>
            <p className="text-lg font-black">{progress}%</p>
          </div>
        </div>

        <div className="mb-6 h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-amber-400 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="space-y-4">
          {checklist.map((item, index) => (
            <div key={item.question} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 md:p-5">
              <div className="flex gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-sm font-black text-white">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-black leading-6 text-slate-950">{item.question}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.why}</p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-3">
                    {[
                      ["yes", "Tak"],
                      ["no", "Nie"],
                      ["unknown", "Nie wiem"],
                    ].map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setAnswer(index, value)}
                        className={cn(
                          "rounded-2xl border px-4 py-3 text-sm font-bold transition",
                          answers[index] === value
                            ? value === "yes"
                              ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                              : value === "no"
                              ? "border-red-500 bg-red-50 text-red-800"
                              : "border-amber-500 bg-amber-50 text-amber-800"
                            : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className={cn("rounded-[2rem] border p-6 shadow-xl", resultClasses[result.tone])}>
          <div className="flex items-start gap-4">
            <div className={cn("rounded-2xl p-3", resultIconClasses[result.tone])}>
              {result.tone === "danger" ? <Icon name="alert" className="h-6 w-6" /> : <Icon name="shield" className="h-6 w-6" />}
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">Twój wynik</p>
              <p className="mt-1 text-4xl font-black tracking-tight text-slate-950">
                {score}/{checklist.length}
              </p>
            </div>
          </div>
          <div className="mt-6">
            <p className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-black uppercase tracking-widest text-slate-700 shadow-sm">
              {result.label}
            </p>
            <h4 className="mt-4 text-2xl font-black tracking-tight text-slate-950">{result.title}</h4>
            <p className="mt-3 text-sm leading-7 text-slate-700">{result.text}</p>
          </div>

          <div className="mt-6 rounded-3xl bg-slate-950 p-5 text-white">
            <p className="text-sm font-black">Masz ofertę w PDF?</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Wyślij ją do weryfikacji i sprawdź, gdzie mogą być techniczne niedopowiedzenia.
            </p>
            <a
              href="#lead-form"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 px-4 py-3 text-sm font-black text-slate-950 transition hover:bg-amber-300"
            >
              Prześlij ofertę do sprawdzenia
              <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}

function LeadForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div id="lead-form" className="rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-2xl backdrop-blur md:p-6">
      <div className="rounded-[1.5rem] bg-white p-6 md:p-8">
        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-700">
              <Icon name="check" className="h-8 w-8" />
            </div>
            <h3 className="mt-6 text-2xl font-black tracking-tight text-slate-950">Gotowe — przewodnik jest przygotowany do wysyłki.</h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">
              W realnym wdrożeniu ten formularz należy połączyć z CRM, mailingiem albo automatyzacją wysyłki PDF.
            </p>
            <a
              href="#checklista"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-slate-800"
            >
              Przejdź do checklisty
              <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="mb-6">
              <div className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-black uppercase tracking-widest text-amber-800">
                Bezpłatny PDF
              </div>
              <h3 className="mt-4 text-3xl font-black tracking-tight text-slate-950">
                Pobierz „Pogromcę Ofert PV”
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Zostaw dane, a otrzymasz przewodnik z 12 pytaniami do sprzedawcy oraz dostęp do checklisty oceny oferty.
              </p>
            </div>

            <div className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-800">Imię</span>
                <input
                  required
                  name="name"
                  placeholder="np. Marek"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-amber-400 focus:bg-white"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-800">E-mail</span>
                <div className="relative">
                  <Icon name="mail" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="twoj@email.pl"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-11 pr-4 text-sm outline-none transition focus:border-amber-400 focus:bg-white"
                  />
                </div>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-bold text-slate-800">Telefon opcjonalnie</span>
                <div className="relative">
                  <Icon name="phone" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="np. 500 000 000"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-11 pr-4 text-sm outline-none transition focus:border-amber-400 focus:bg-white"
                  />
                </div>
              </label>
              <label className="flex gap-3 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                <input required type="checkbox" className="mt-1 h-4 w-4 accent-amber-400" />
                <span>
                  Wyrażam zgodę na kontakt w celu przesłania materiału i obsługi zapytania. Szczegóły przetwarzania danych powinny zostać opisane w polityce prywatności.
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 text-sm font-black text-white shadow-xl transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              Wyślij mi przewodnik
              <Icon name="download" className="h-4 w-4" />
            </button>
            <p className="mt-4 text-center text-xs leading-5 text-slate-500">
              Zero spamu. Jeden konkretny przewodnik i możliwość bezpłatnej konsultacji oferty.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

function FAQItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 p-5 text-left"
      >
        <span className="font-black text-slate-950">{item.q}</span>
        <Icon name="down" className={cn("h-5 w-5 shrink-0 text-slate-500 transition", open && "rotate-180")} />
      </button>
      {open && <p className="px-5 pb-5 text-sm leading-7 text-slate-600">{item.a}</p>}
    </div>
  );
}

export default function PogromcaOfertPVLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-slate-950 font-sans text-slate-100">
      <div className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400 text-slate-950">
              <Icon name="zap" className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-black tracking-tight text-white">Pogromca Ofert PV</p>
              <p className="text-xs text-slate-400">Lead magnet dla firm PV</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-300 md:flex">
            <a href="#problem" className="transition hover:text-white">Problem</a>
            <a href="#pytania" className="transition hover:text-white">Pytania</a>
            <a href="#checklista" className="transition hover:text-white">Checklista</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
          </nav>

          <a
            href="#lead-form"
            className="hidden rounded-2xl bg-white px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-amber-300 md:inline-flex"
          >
            Pobierz PDF
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-2xl border border-white/10 p-3 text-white md:hidden"
          >
            {mobileMenuOpen ? <Icon name="x" className="h-5 w-5" /> : <Icon name="menu" className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-slate-950 px-5 py-4 md:hidden">
            <div className="grid gap-3 text-sm font-bold text-slate-200">
              <a href="#problem" onClick={() => setMobileMenuOpen(false)}>Problem</a>
              <a href="#pytania" onClick={() => setMobileMenuOpen(false)}>Pytania</a>
              <a href="#checklista" onClick={() => setMobileMenuOpen(false)}>Checklista</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
            </div>
          </div>
        )}
      </div>

      <section id="top" className="relative overflow-hidden pt-28 md:pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(251,191,36,0.18),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(56,189,248,0.12),transparent_28%),linear-gradient(180deg,#020617_0%,#0f172a_48%,#020617_100%)]" />
        <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)", backgroundSize: "44px 44px" }} />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:pb-28">
          <div>
            <SectionBadge>Wariant C — mocny lead magnet</SectionBadge>
            <h1 className="mt-7 max-w-4xl text-5xl font-black tracking-[-0.055em] text-white md:text-7xl lg:text-8xl">
              Tania oferta PV? <span className="text-amber-300">Zobacz, gdzie może być haczyk.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              Pobierz „Pogromcę Ofert PV” i naucz się rozpoznawać czerwone flagi w rozmowie ze sprzedawcą — zanim podpiszesz umowę i oddasz komuś dach oraz instalację elektryczną.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <PrimaryButton>Pobierz bezpłatną checklistę</PrimaryButton>
              <SecondaryButton>Sprawdź ofertę online</SecondaryButton>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                ["12", "pytań do sprzedawcy"],
                ["3 min", "na szybką ocenę oferty"],
                ["0", "lania wody"],
              ].map(([number, label]) => (
                <div key={label} className="rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur">
                  <p className="text-3xl font-black text-white">{number}</p>
                  <p className="mt-1 text-sm leading-5 text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <PdfMockup />
        </div>
      </section>

      <section id="problem" className="bg-white py-20 text-slate-950 md:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <SectionBadge variant="light">Problem rynku</SectionBadge>
              <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] md:text-6xl">
                Większość klientów porównuje tylko cenę. I właśnie tam zaczyna się ryzyko.
              </h2>
            </div>
            <div className="space-y-5 text-lg leading-8 text-slate-600">
              <p>
                Dwie oferty PV mogą wyglądać podobnie: panele, falownik, moc instalacji, gwarancja. Różnice często ukrywają się niżej — w złączkach, zabezpieczeniach, ekipie montażowej, pomiarach, dokumentacji i odpowiedzialności po sprzedaży.
              </p>
              <p className="rounded-3xl border border-amber-200 bg-amber-50 p-6 font-black text-slate-950">
                Cena jest widoczna od razu. Błędy montażowe wychodzą później.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-100 py-20 text-slate-950 md:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionBadge variant="light">Co dostaje klient</SectionBadge>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] md:text-6xl">
              Nie musisz znać się na fotowoltaice. Musisz wiedzieć, o co zapytać.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Przewodnik daje klientowi gotowe pytania, wyjaśnia sens każdego z nich i pokazuje, kiedy odpowiedź sprzedawcy powinna zapalić czerwoną lampkę.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {proofItems.map((item) => (
              <div key={item.title} className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/70">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-amber-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-black tracking-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pytania" className="bg-slate-950 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <SectionBadge>Pytania z przewodnika</SectionBadge>
              <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] text-white md:text-6xl">
                5 pytań, które szybko oddzielają konkrety od sprzedażowej mgły.
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">
                Pełny PDF zawiera 12 pytań. Poniżej fragment, który pokazuje charakter materiału: techniczny, konkretny i prosty do użycia podczas rozmowy.
              </p>
              <PrimaryButton className="mt-8">Pobierz pełne 12 pytań</PrimaryButton>
            </div>

            <div className="grid gap-4">
              {[
                ["01", "Złączki MC4", "Czy używacie oryginalnych lub kompatybilnych certyfikowanych złączek MC4?", "Red flag: „Każda złączka działa tak samo”."],
                ["02", "Uziemienie", "Jaką metodą sprawdzacie rezystancję uziomu i czy dostanę protokół pomiarów?", "Red flag: „Nie trzeba tego mierzyć”."],
                ["03", "Ekipa montażowa", "Czy montaż wykonują wasi pracownicy czy zewnętrzni podwykonawcy?", "Red flag: „Ekipa zależy od terminu”."],
                ["04", "Gwarancja", "Kto realnie odpowiada za gwarancję: firma, dystrybutor czy producent?", "Red flag: „Wszystko ma 25 lat gwarancji”."],
                ["05", "Zabezpieczenia", "Jakiej marki są ograniczniki przepięć i zabezpieczenia po stronie AC oraz DC?", "Red flag: „Będą standardowe”."],
              ].map(([number, title, question, flag]) => (
                <div key={number} className="group rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 transition hover:-translate-y-1 hover:bg-white/[0.09]">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-sm font-black text-slate-950">
                      {number}
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-white">{title}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-300">{question}</p>
                      <p className="mt-3 inline-flex rounded-full border border-red-400/30 bg-red-400/10 px-3 py-1 text-xs font-bold text-red-200">
                        {flag}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 text-slate-950 md:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionBadge variant="light">Czerwone flagi</SectionBadge>
              <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] md:text-6xl">
                Tania oferta nie boli w dniu podpisania. Boli, kiedy trzeba ją naprawiać.
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Strona celowo przesuwa rozmowę z ceny na jakość wykonania. Dzięki temu klient zaczyna porównywać oferty przez pryzmat ryzyka, a nie tylko kosztu za kWp.
              </p>
            </div>
            <div className="rounded-[2rem] bg-slate-950 p-5 shadow-2xl md:p-8">
              <div className="mb-6 flex items-center gap-3 text-white">
                <div className="rounded-2xl bg-red-500/15 p-3 text-red-300">
                  <Icon name="alert" className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-red-200">Uważaj, gdy słyszysz</p>
                  <p className="text-2xl font-black">Sygnały ostrzegawcze</p>
                </div>
              </div>
              <div className="space-y-3">
                {redFlags.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <Icon name="x" className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
                    <p className="text-sm leading-6 text-slate-200">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="checklista" className="bg-slate-100 py-20 text-slate-950 md:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <SectionBadge variant="light">Narzędzie online</SectionBadge>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] md:text-6xl">
              Masz już ofertę? Sprawdź ją teraz.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Odpowiedz na 12 pytań. Na końcu zobaczysz orientacyjny wynik: oferta wygląda solidnie, wymaga doprecyzowania albo ma wysokie ryzyko.
            </p>
          </div>
          <ChecklistApp />
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-950 py-20 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(251,191,36,0.18),transparent_30%),linear-gradient(180deg,#020617_0%,#0f172a_100%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8">
          <div>
            <SectionBadge>Lead magnet</SectionBadge>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] text-white md:text-6xl">
              Pobierz PDF i weź go na rozmowę ze sprzedawcą.
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              „Pogromca Ofert PV” działa jak kieszonkowy audyt: klient ma pod ręką pytania, których słaba oferta nie lubi, a dobra firma nie musi się ich bać.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "gotowe pytania do handlowca",
                "wyjaśnienie, po co je zadać",
                "przykłady dobrych odpowiedzi",
                "sygnały ostrzegawcze",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/6 p-4">
                  <Icon name="check" className="h-5 w-5 text-emerald-300" />
                  <span className="text-sm font-bold text-white">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <LeadForm />
        </div>
      </section>

      <section id="faq" className="bg-white py-20 text-slate-950 md:py-28">
        <div className="mx-auto max-w-4xl px-5 lg:px-8">
          <div className="text-center">
            <SectionBadge variant="light">FAQ</SectionBadge>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.04em] md:text-6xl">
              Najczęstsze pytania
            </h2>
          </div>
          <div className="mt-10 space-y-4">
            {faqs.map((item) => (
              <FAQItem key={item.q} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-16 text-white lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 text-center shadow-2xl md:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-400 text-slate-950">
            <Icon name="file" className="h-8 w-8" />
          </div>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-black tracking-[-0.04em] md:text-6xl">
            Dobra firma nie boi się trudnych pytań.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Jeśli oferta jest rzetelna, odpowiedzi będą konkretne. Jeśli są ogólne, wymijające albo sprowadzają się do „będzie Pan zadowolony”, warto sprawdzić temat drugi raz.
          </p>
          <PrimaryButton className="mt-8">Pobierz checklistę i sprawdź ofertę</PrimaryButton>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950 px-5 py-8 text-sm text-slate-400 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Pogromca Ofert PV. Landing page demo.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="hover:text-white">Polityka prywatności</a>
            <a href="#" className="hover:text-white">Regulamin</a>
            <a href="#lead-form" className="hover:text-white">Kontakt</a>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 shadow-2xl backdrop-blur md:hidden">
        <a
          href="#lead-form"
          className="flex items-center justify-center gap-2 rounded-2xl bg-amber-400 px-5 py-4 text-sm font-black text-slate-950"
        >
          Pobierz bezpłatną checklistę
          <Icon name="arrow" className="h-4 w-4" />
        </a>
      </div>
    </main>
  );
}
