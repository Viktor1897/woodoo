"use client";

import Image from "next/image";
import { useState } from "react";
import { LOCATIONS, mailtoHref } from "@/data/simple";
import { Button, ButtonLink } from "@/components/ui";
import { ModalDialog } from "@/components/ModalDialog";
import { useSimpleContext } from "@/components/LocaleProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "./certificate.module.css";

const CARD_THEMES = [
  { id: "concrete", label: "Concrete", bg: "#5A5A5A", fg: "#FFFFFF", top: "4%", left: "46%" },
  { id: "obsidian", label: "Obsidian", bg: "#141414", fg: "#FFFFFF", top: "24%", left: "86%" },
  { id: "orange", label: "Safety Orange", bg: "#F95D09", fg: "#FFFFFF", top: "68%", left: "84%" },
  { id: "paper", label: "Editorial", bg: "#FFFFFF", fg: "#141414", top: "86%", left: "46%" },
  { id: "taupe", label: "Taupe", bg: "#674E47", fg: "#FFFFFF", top: "66%", left: "8%" },
];

const NOMINALS = [
  { value: 150, top: "14%", left: "78%" },
  { value: 250, top: "32%", left: "86%" },
  { value: 350, top: "52%", left: "88%" },
  { value: 500, top: "72%", left: "80%" },
  { value: 750, top: "86%", left: "60%" },
  { value: 1000, top: "86%", left: "32%" },
];

type Step = 1 | 2 | 3 | 4;

export default function CertificatePage() {
  const { locale } = useSimpleContext();
  const [modalOpen, setModalOpen] = useState(false);
  const [format, setFormat] = useState<"digital" | "physical">("digital");
  const [step, setStep] = useState<Step>(1);
  const [designMode, setDesignMode] = useState<"simple" | "custom">("simple");
  const [customDesign, setCustomDesign] = useState("");
  const [themeId, setThemeId] = useState(CARD_THEMES[0].id);
  const [nominal, setNominal] = useState(250);
  const [recipientName, setRecipientName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [wish, setWish] = useState("");

  const isPl = locale === "pl";
  const activeTheme = CARD_THEMES.find((t) => t.id === themeId) ?? CARD_THEMES[0];

  const steps: { id: Step; label: string }[] = [
    { id: 1, label: isPl ? "Design" : "Design" },
    { id: 2, label: isPl ? "Nominał" : "Amount" },
    { id: 3, label: isPl ? "Komu" : "Recipient" },
    { id: 4, label: isPl ? "Kontakt" : "Contact" },
  ];

  const openBuilder = (selectedFormat: "digital" | "physical") => {
    setFormat(selectedFormat);
    setStep(1);
    setModalOpen(true);
  };

  const design = designMode === "custom" ? `Custom: ${customDesign || "-"}` : activeTheme.label;
  const orderHref = mailtoHref(
    `SIMPLE Gift Card: ${nominal} PLN (${format})`,
    `Format: ${format}\nDesign: ${design}\nAmount: ${nominal} PLN\nRecipient: ${recipientName || "-"}\nSender phone: ${senderPhone || "-"}\nRecipient phone: ${recipientPhone || "-"}\nMessage: ${wish || "-"}`
  );

  return (
    <div className={styles.page}>
      <SiteHeader />

      <main className={styles.main}>
        <h1 className={styles.visuallyHidden}>
          {isPl ? "Karty podarunkowe SIMPLE" : "SIMPLE gift cards"}
        </h1>
        <div className={styles.gridWrap}>
          <button
            type="button"
            className={styles.typeBtn}
            onClick={() => openBuilder("digital")}
          >
            <div className={styles.typeCardMedia}>
              <Image
                src="/assets/images/editorial/gallery-fade.jpg"
                alt={isPl ? "Elektroniczny certyfikat" : "Digital gift card"}
                fill
                sizes="(max-width: 1000px) 100vw, 480px"
                className={styles.typeCardImg}
              />
              <span className={styles.typeCardScrim} aria-hidden="true" />
              <div className={styles.typeCardBadge}>
                <span className={styles.giftRedTag}>GIFT CARD</span>
                <span className={styles.typeCardBrand}>SIMPLE.</span>
              </div>
            </div>
            <span className={styles.typeLabel}>
              {isPl ? "ELEKTRONICZNY" : "DIGITAL"}
            </span>
          </button>

          <button
            type="button"
            className={styles.typeBtn}
            onClick={() => openBuilder("physical")}
          >
            <div className={styles.typeCardMedia}>
              <Image
                src="/assets/images/editorial/gallery-interior.jpg"
                alt={isPl ? "Fizyczny certyfikat" : "Physical gift card"}
                fill
                sizes="(max-width: 1000px) 100vw, 480px"
                className={styles.typeCardImg}
              />
              <span className={styles.typeCardScrim} aria-hidden="true" />
              <div className={styles.typeCardBadge}>
                <span className={styles.giftRedTag}>GIFT CARD</span>
                <span className={styles.typeCardBrand}>SIMPLE.</span>
              </div>
            </div>
            <span className={styles.typeLabel}>
              {isPl ? "FIZYCZNY" : "PHYSICAL"}
            </span>
          </button>

          <div className={styles.b2bBlock}>
            <p className={styles.b2bText}>
              {isPl
                ? "SZUKASZ PREZENTÓW DLA ZESPOŁU? WYŚLIJ ZAPYTANIE, A OMÓWIMY SPECJALNE WARUNKI."
                : "LOOKING FOR CORPORATE GIFTS? SEND A REQUEST FOR SPECIAL TEAM PRICING."}
            </p>
            <ButtonLink
              bracketed
              href={mailtoHref(isPl ? "Karty podarunkowe dla firm" : "Corporate gift cards")}
            >
              {isPl ? "Omów warunki" : "Discuss terms"}
            </ButtonLink>
          </div>
        </div>
      </main>

      <SiteFooter />

      {/* Full-Screen 4-Step Configurator Modal */}
      {modalOpen ? (
        <ModalDialog
          className={styles.modal}
          onDismiss={() => setModalOpen(false)}
          aria-label={isPl ? "Konfigurator certyfikatu" : "Certificate builder"}
        >
          <button
            type="button"
            className={styles.closeBtn}
            aria-label={isPl ? "Zamknij" : "Close"}
            onClick={() => setModalOpen(false)}
          >
            ×
          </button>

          {/* Mobile horizontal stepper */}
          <div className={styles.mobileStepper}>
            {steps.map((s) => (
              <button
                key={s.id}
                type="button"
                className={styles.stepBtn}
                data-active={step === s.id ? "true" : "false"}
                onClick={() => setStep(s.id)}
              >
                {s.label}
              </button>
            ))}
            <span
              className={styles.mobileStepProgress}
              style={{ transform: `translateX(${(step - 1) * 100}%)` }}
            />
          </div>

          <div className={styles.modalBody}>
            {/* Desktop vertical stepper */}
            <div className={styles.stepper}>
              {steps.map((s, idx) => (
                <div key={s.id} style={{ display: "grid", justifyItems: "center", gap: "8px" }}>
                  <button
                    type="button"
                    className={styles.stepBtn}
                    data-active={step === s.id ? "true" : "false"}
                    onClick={() => setStep(s.id)}
                  >
                    {s.label}
                  </button>
                  {idx < steps.length - 1 ? (
                    <span
                      className={styles.stepArrow}
                      data-active={step > s.id ? "true" : "false"}
                      aria-hidden="true"
                    >
                      ↓
                    </span>
                  ) : null}
                </div>
              ))}
            </div>

            {/* Central Preview Stage */}
            <div className={styles.stageArea}>
              <h2 className={styles.stageTitle}>
                {step === 1
                  ? isPl
                    ? "WYBIERZ SWÓJ DESIGN"
                    : "CHOOSE YOUR DESIGN"
                  : step === 2
                    ? isPl
                      ? "WYBIERZ NOMINAŁ"
                      : "CHOOSE AMOUNT"
                    : step === 3
                      ? isPl
                        ? "KOMU WYSYŁAMY"
                        : "RECIPIENT DETAILS"
                      : isPl
                        ? "ZAMÓW TELEFONICZNIE LUB E-MAILEM"
                        : "CALL OR WRITE TO ORDER"}
              </h2>

              {step === 1 ? (
                <div className={styles.designToggle}>
                  <button
                    type="button"
                    className={styles.designToggleBtn}
                    data-active={designMode === "simple" ? "true" : "false"}
                    onClick={() => setDesignMode("simple")}
                  >
                    {isPl ? "design SIMPLE" : "SIMPLE design"}
                  </button>
                  <button
                    type="button"
                    className={styles.designToggleBtn}
                    data-active={designMode === "custom" ? "true" : "false"}
                    onClick={() => setDesignMode("custom")}
                  >
                    {isPl ? "własny wariant" : "custom style"}
                  </button>
                </div>
              ) : null}

              <div className={styles.stageCircle}>
                <div
                  className={styles.previewSquare}
                  data-tilted={step === 3 ? "true" : "false"}
                  style={{
                    backgroundColor: activeTheme.bg,
                    color: activeTheme.fg,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong style={{ fontFamily: "var(--font-wordmark)", fontSize: "1rem" }}>
                      SIMPLE.
                    </strong>
                    <span style={{ fontSize: "10px", letterSpacing: "0.14em", opacity: 0.75 }}>
                      {format.toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p style={{ margin: 0, fontFamily: "var(--font-number)", fontSize: "1.4rem", fontWeight: 700 }}>
                      {nominal} PLN
                    </p>
                    <p style={{ margin: "4px 0 0", fontSize: "11px", textTransform: "uppercase", opacity: 0.85 }}>
                      {recipientName || (isPl ? "KARTA PODARUNKOWA" : "GIFT CARD")}
                    </p>
                  </div>
                </div>

                {/* Step 1: Radial Swatch Wheel */}
                {step === 1 && designMode === "simple"
                  ? CARD_THEMES.map((theme) => (
                      <button
                        key={theme.id}
                        type="button"
                        aria-label={theme.label}
                        className={styles.swatchDot}
                        data-active={theme.id === themeId ? "true" : "false"}
                        style={{
                          backgroundColor: theme.bg,
                          top: theme.top,
                          left: theme.left,
                        }}
                        onClick={() => setThemeId(theme.id)}
                      />
                    ))
                  : null}

                {/* Step 2: Radial Denomination Dial */}
                {step === 2
                  ? NOMINALS.map((n) => (
                      <button
                        key={n.value}
                        type="button"
                        className={styles.nominalDialBtn}
                        data-active={nominal === n.value ? "true" : "false"}
                        style={{ top: n.top, left: n.left }}
                        onClick={() => setNominal(n.value)}
                      >
                        {nominal === n.value ? (
                          <span className={styles.activeMarkDot} aria-hidden="true" />
                        ) : null}
                        <span>{n.value}</span>
                      </button>
                    ))
                  : null}
              </div>
            </div>

            {/* Step 1: Custom design brief */}
            {step === 1 && designMode === "custom" ? (
              <div className={styles.rightPanel}>
                <input
                  id="cert-custom-design"
                  name="customDesign"
                  type="text"
                  value={customDesign}
                  onChange={(e) => setCustomDesign(e.target.value)}
                  placeholder={isPl ? "OPISZ SWÓJ POMYSŁ" : "DESCRIBE YOUR IDEA"}
                  aria-label={isPl ? "Opisz swój pomysł" : "Describe your idea"}
                  className={styles.underlineInput}
                />
                <p className={styles.helperNote}>
                  {isPl
                    ? "Opis dołączymy do wiadomości, a szczegóły ustalimy po kontakcie."
                    : "Your description is added to the email; we agree the details with you."}
                </p>
              </div>
            ) : null}

            {/* Step 3: Underline Form */}
            {step === 3 ? (
              <div className={styles.rightPanel}>
                <input
                  id="cert-recipient"
                  name="recipientName"
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder={isPl ? "IMIĘ" : "NAME"}
                  aria-label={isPl ? "Imię" : "Name"}
                  className={styles.underlineInput}
                />
                <input
                  id="cert-sender-phone"
                  name="senderPhone"
                  type="tel"
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  placeholder={isPl ? "TELEFON NADAWCY" : "SENDER PHONE"}
                  aria-label={isPl ? "Telefon nadawcy" : "Sender phone"}
                  className={styles.underlineInput}
                />
                <input
                  id="cert-recipient-phone"
                  name="recipientPhone"
                  type="tel"
                  value={recipientPhone}
                  onChange={(e) => setRecipientPhone(e.target.value)}
                  placeholder={isPl ? "TELEFON ODBIORCY" : "RECIPIENT PHONE"}
                  aria-label={isPl ? "Telefon odbiorcy" : "Recipient phone"}
                  className={styles.underlineInput}
                />
                <input
                  id="cert-wish"
                  name="wish"
                  type="text"
                  value={wish}
                  onChange={(e) => setWish(e.target.value)}
                  placeholder={isPl ? "DODAJ ŻYCZENIA" : "ADD MESSAGE"}
                  aria-label={isPl ? "Dodaj życzenia" : "Add message"}
                  className={styles.underlineInput}
                />
                <p className={styles.helperNote}>
                  {format === "digital"
                    ? isPl
                      ? "Certyfikat zostanie wysłany SMS-em oraz e-mailem."
                      : "Certificate will be delivered via SMS and email."
                    : isPl
                      ? "Kartę odbierzesz w wybranym salonie."
                      : "Pick the card up at any of our studios."}
                </p>
              </div>
            ) : null}

            {/* Step 4: Call or Write Summary Card (No online checkout) */}
            {step === 4 ? (
              <div className={styles.rightPanel}>
                <div className={styles.summaryCard}>
                  <p className={styles.summaryName}>
                    {recipientName || (isPl ? "KARTA PODARUNKOWA" : "GIFT CARD")}
                  </p>
                  {recipientPhone ? (
                    <p className={styles.summaryPhone}>{recipientPhone}</p>
                  ) : null}
                  <p style={{ margin: 0, fontFamily: "var(--font-number)", fontWeight: 700, color: "var(--color-accent)" }}>
                    {nominal} PLN · {format.toUpperCase()}
                  </p>
                  {wish ? (
                    <p style={{ margin: 0, fontSize: "13px", color: "#535353" }}>{wish}</p>
                  ) : null}
                  <p style={{ margin: "0.25rem 0 0", fontSize: "13px", color: "#535353" }}>
                    {isPl
                      ? "Karty sprzedajemy bezpośrednio w salonach lub po kontakcie telefonicznym / e-mailowym:"
                      : "Certificates are issued in-studio or by phone / email:"}
                  </p>
                  <a
                    href={LOCATIONS[0].phoneHref}
                    style={{ fontSize: "15px", fontWeight: 700, color: "#000000", textDecoration: "none" }}
                  >
                    {LOCATIONS[0].phone} ({LOCATIONS[0].name[locale]})
                  </a>
                </div>
              </div>
            ) : null}
          </div>

          <div className={styles.modalFooter}>
            {step === 4 ? (
              <p className={styles.validityNote}>
                {isPl
                  ? "Certyfikat jest ważny przez 12 miesięcy od daty zakupu w salonie."
                  : "Valid for 12 months from studio purchase across all locations."}
              </p>
            ) : null}

            {step < 4 ? (
              <Button bracketed onClick={() => setStep((s) => (s + 1) as Step)}>
                {isPl ? "Dalej" : "Next"}
              </Button>
            ) : (
              <ButtonLink
                href={orderHref}
                bracketed
              >
                {isPl ? "Napisz e-mail" : "Write email"}
              </ButtonLink>
            )}
          </div>
        </ModalDialog>
      ) : null}
    </div>
  );
}
