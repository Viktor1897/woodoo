"use client";

import { useState } from "react";
import { COPY, GIFT_AMOUNTS, LOCATIONS, mailtoHref } from "@/data/simple";
import {
  Button,
  ButtonLink,
  Choice,
  ChoiceGroup,
  Heading,
  Section,
  SpecList,
  TextField,
  Wordmark,
} from "@/components/ui";
import { ModalDialog } from "@/components/ModalDialog";
import { useSimpleContext } from "@/components/LocaleProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteImage } from "@/components/SiteImage";
import styles from "./certificate.module.css";

const THEMES = [
  { id: "graphite", name: { pl: "Grafit", en: "Graphite" }, bg: "#141414", fg: "#FFFFFF" },
  { id: "concrete", name: { pl: "Beton", en: "Concrete" }, bg: "#5A5A5A", fg: "#FFFFFF" },
  { id: "white", name: { pl: "Biel", en: "White" }, bg: "#FFFFFF", fg: "#141414" },
  { id: "brown", name: { pl: "Brąz", en: "Brown" }, bg: "#674E47", fg: "#FFFFFF" },
  { id: "orange", name: { pl: "Pomarańcz", en: "Orange" }, bg: "#F95D09", fg: "#141414" },
] as const;

const TEXT = {
  pl: {
    title: "Karty podarunkowe",
    lead: "Wybierz rodzaj karty, ułóż jej wygląd i\u00a0kwotę, a\u00a0potem wyślij nam gotową wiadomość. Kartę kupisz też od ręki w\u00a0każdym salonie.",
    formats: { digital: "Cyfrowa", physical: "Fizyczna" },
    formatNotes: {
      digital: "Wyślemy ją SMS-em lub e-mailem",
      physical: "Do odbioru w\u00a0wybranym salonie",
    },
    configure: "Ułóż kartę",
    businessTitle: "Prezenty dla zespołu",
    businessText: "Kupujesz karty dla firmy? Napisz, a\u00a0ustalimy warunki.",
    businessCta: "Zapytaj o\u00a0warunki",
    businessSubject: "Karty podarunkowe dla firm",
    dialog: "Konfigurator karty podarunkowej",
    close: "zamknij",
    back: "Wstecz",
    next: "Dalej",
    steps: ["Wygląd", "Kwota", "Dla kogo", "Zamówienie"],
    headings: ["Wybierz wygląd", "Wybierz kwotę", "Dla kogo jest karta", "Zadzwoń lub napisz"],
    own: "Własny pomysł",
    ownLabel: "Opisz swój pomysł",
    ownNote: "Opis trafi do wiadomości, a\u00a0szczegóły ustalimy razem.",
    fields: {
      recipient: "Imię obdarowanej osoby",
      sender: "Twój telefon",
      recipientPhone: "Telefon obdarowanej osoby",
      wish: "Życzenia",
    },
    summary: { format: "Rodzaj", design: "Wygląd", amount: "Kwota", recipient: "Dla kogo", wish: "Życzenia" },
    orderNote: "Nie prowadzimy sprzedaży online. Napisz do nas, zadzwoń albo przyjdź do salonu.",
    validity: "Karta jest ważna 12\u00a0miesięcy od daty zakupu.",
    write: "Napisz e-mail",
    subject: "Karta podarunkowa SIMPLE",
  },
  en: {
    title: "Gift cards",
    lead: "Choose the type of card, its design and amount, then send us the ready-made message. You can also buy a card on the spot at any barbershop.",
    formats: { digital: "Digital", physical: "Physical" },
    formatNotes: {
      digital: "We send it by text message or email",
      physical: "Pick it up at the barbershop you choose",
    },
    configure: "Design the card",
    businessTitle: "Gifts for your team",
    businessText: "Buying cards for a company? Write to us and we will agree the terms.",
    businessCta: "Ask about terms",
    businessSubject: "Corporate gift cards",
    dialog: "Gift card builder",
    close: "close",
    back: "Back",
    next: "Next",
    steps: ["Design", "Amount", "Recipient", "Order"],
    headings: ["Choose a design", "Choose an amount", "Who is it for", "Call or write to us"],
    own: "Your own idea",
    ownLabel: "Describe your idea",
    ownNote: "Your description goes into the message, and we will agree the details together.",
    fields: {
      recipient: "Recipient's name",
      sender: "Your phone number",
      recipientPhone: "Recipient's phone number",
      wish: "Message",
    },
    summary: { format: "Type", design: "Design", amount: "Amount", recipient: "For", wish: "Message" },
    orderNote: "We do not sell cards online. Write to us, call or visit a barbershop.",
    validity: "The card is valid for 12\u00a0months from the date of purchase.",
    write: "Write an email",
    subject: "SIMPLE gift card",
  },
};

type Format = "digital" | "physical";

const FORMATS: { id: Format; image: string; position?: string }[] = [
  { id: "digital", image: "/assets/images/photos/neon-sign.jpg", position: "50% 12%" },
  { id: "physical", image: "/assets/images/photos/storefront-sign.jpg" },
];

export default function CertificatePage() {
  const { locale } = useSimpleContext();
  const [builderOpen, setBuilderOpen] = useState(false);
  const [format, setFormat] = useState<Format>("digital");
  const [step, setStep] = useState(0);
  const [themeId, setThemeId] = useState<(typeof THEMES)[number]["id"] | "own">("graphite");
  const [ownDesign, setOwnDesign] = useState("");
  const [amount, setAmount] = useState<number>(250);
  const [recipient, setRecipient] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [wish, setWish] = useState("");

  const t = TEXT[locale];
  const theme = THEMES.find((item) => item.id === themeId);
  const design = theme ? theme.name[locale] : [t.own, ownDesign].filter(Boolean).join(": ");
  const lastStep = t.steps.length - 1;

  const summary = [
    { term: t.summary.format, value: t.formats[format] },
    { term: t.summary.design, value: design },
    { term: t.summary.amount, value: `${amount} PLN` },
    ...(recipient ? [{ term: t.summary.recipient, value: recipient }] : []),
    ...(wish ? [{ term: t.summary.wish, value: wish }] : []),
  ];

  const orderHref = mailtoHref(
    `${t.subject}: ${amount} PLN`,
    [
      ...summary,
      { term: t.fields.sender, value: senderPhone },
      { term: t.fields.recipientPhone, value: recipientPhone },
    ]
      .filter((item) => item.value)
      .map((item) => `${item.term}: ${item.value}`)
      .join("\n")
  );

  const openBuilder = (nextFormat: Format) => {
    setFormat(nextFormat);
    setStep(0);
    setBuilderOpen(true);
  };

  return (
    <>
      <SiteHeader />

      <main>
        <Section aria-labelledby="page-heading">
          <div className={styles.intro}>
            <Heading as="h1" size="display" id="page-heading">
              {t.title}
            </Heading>
            <p className={styles.lead}>{t.lead}</p>
          </div>

          <div className={styles.formats}>
            {FORMATS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={styles.format}
                aria-haspopup="dialog"
                onClick={() => openBuilder(item.id)}
              >
                <span className={styles.formatPhoto}>
                  <SiteImage
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    preload={item.id === "digital"}
                    style={{ objectPosition: item.position }}
                  />
                </span>
                <span className={styles.formatName}>{t.formats[item.id]}</span>
                <span className={styles.formatCta}>[ {t.configure} ]</span>
                <span className={styles.formatNote}>{t.formatNotes[item.id]}</span>
              </button>
            ))}
          </div>
        </Section>

        <Section tone="muted" aria-labelledby="business-heading">
          <div className={styles.business}>
            <Heading id="business-heading">{t.businessTitle}</Heading>
            <div className={styles.businessText}>
              <p className={styles.lead}>{t.businessText}</p>
              <ButtonLink variant="dark" bracketed href={mailtoHref(t.businessSubject)}>
                {t.businessCta}
              </ButtonLink>
            </div>
          </div>
        </Section>
      </main>

      <SiteFooter />

      {builderOpen ? (
        <ModalDialog
          className={styles.builder}
          aria-label={t.dialog}
          onDismiss={() => setBuilderOpen(false)}
        >
          <div className={styles.builderTop}>
            <Wordmark className={styles.builderLogo} />
            <button type="button" className={styles.close} onClick={() => setBuilderOpen(false)}>
              [ {t.close} ]
            </button>
          </div>

          <ol className={styles.steps}>
            {t.steps.map((label, index) => (
              <li key={label}>
                <button
                  type="button"
                  aria-current={index === step ? "step" : undefined}
                  onClick={() => setStep(index)}
                >
                  <span>{index + 1}</span> {label}
                </button>
              </li>
            ))}
          </ol>

          <div className={styles.builderBody}>
            <div
              className={styles.preview}
              style={{ backgroundColor: theme?.bg ?? "#EBEBEB", color: theme?.fg ?? "#141414" }}
            >
              <div className={styles.previewRow}>
                <Wordmark />
                <span>{t.formats[format]}</span>
              </div>
              <div>
                <p className={styles.previewAmount}>{amount} PLN</p>
                <p className={styles.previewName}>{recipient || COPY[locale].gift.title}</p>
              </div>
            </div>

            <div className={styles.controls}>
              <Heading as="h2" className={styles.stepTitle}>
                {t.headings[step]}
              </Heading>

              {step === 0 ? (
                <>
                  <div className={styles.swatches} role="group" aria-label={t.headings[0]}>
                    {THEMES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={item.id === themeId}
                        onClick={() => setThemeId(item.id)}
                      >
                        <span style={{ backgroundColor: item.bg }} />
                        {item.name[locale]}
                      </button>
                    ))}
                    <button
                      type="button"
                      aria-pressed={themeId === "own"}
                      onClick={() => setThemeId("own")}
                    >
                      <span aria-hidden="true">+</span>
                      {t.own}
                    </button>
                  </div>
                  {themeId === "own" ? (
                    <>
                      <TextField
                        label={t.ownLabel}
                        name="ownDesign"
                        value={ownDesign}
                        onChange={(e) => setOwnDesign(e.target.value)}
                      />
                      <p className={styles.note}>{t.ownNote}</p>
                    </>
                  ) : null}
                </>
              ) : null}

              {step === 1 ? (
                <ChoiceGroup aria-label={COPY[locale].gift.amounts}>
                  {GIFT_AMOUNTS.map((value) => (
                    <Choice
                      key={value}
                      selected={value === amount}
                      onClick={() => setAmount(value)}
                    >
                      {value}
                    </Choice>
                  ))}
                </ChoiceGroup>
              ) : null}

              {step === 2 ? (
                <>
                  <TextField
                    label={t.fields.recipient}
                    name="recipientName"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                  />
                  {format === "digital" ? (
                    <TextField
                      label={t.fields.recipientPhone}
                      name="recipientPhone"
                      type="tel"
                      value={recipientPhone}
                      onChange={(e) => setRecipientPhone(e.target.value)}
                    />
                  ) : null}
                  <TextField
                    label={t.fields.sender}
                    name="senderPhone"
                    type="tel"
                    autoComplete="tel"
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                  />
                  <TextField
                    label={t.fields.wish}
                    name="wish"
                    value={wish}
                    onChange={(e) => setWish(e.target.value)}
                  />
                  <p className={styles.note}>{t.formatNotes[format]}.</p>
                </>
              ) : null}

              {step === 3 ? (
                <>
                  <SpecList items={summary} />
                  <p>{t.orderNote}</p>
                  <SpecList
                    items={LOCATIONS.map((loc) => ({
                      term: loc.name,
                      value: <a href={loc.phoneHref}>{loc.phone}</a>,
                    }))}
                  />
                  <p className={styles.note}>{t.validity}</p>
                </>
              ) : null}

              <div className={styles.builderActions}>
                {step > 0 ? (
                  <Button variant="secondary" onClick={() => setStep(step - 1)}>
                    {t.back}
                  </Button>
                ) : null}
                {step < lastStep ? (
                  <Button variant="dark" onClick={() => setStep(step + 1)}>
                    {t.next}
                  </Button>
                ) : (
                  <ButtonLink variant="dark" bracketed href={orderHref}>
                    {t.write}
                  </ButtonLink>
                )}
              </div>
            </div>
          </div>
        </ModalDialog>
      ) : null}
    </>
  );
}
