"use client";

import { useState } from "react";
import { Button, Heading } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "@/components/subpages.module.css";

const NOMINALS = [150, 250, 350, 500];

export default function CertificatePage() {
  const { locale, openBooking } = useSimpleContext();
  const [format, setFormat] = useState<"digital" | "physical">("digital");
  const [design, setDesign] = useState<"simple" | "custom">("simple");
  const [nominal, setNominal] = useState<number>(250);
  const [recipient, setRecipient] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isPl = locale === "pl";

  return (
    <div className={styles.page}>
      <SiteHeader />

      <main className={styles.main}>
        <section className={styles.pageHero}>
          <div className={styles.container}>
            <p className={styles.eyebrow}>SIMPLE · POZNAŃ</p>
            <Heading as="h1" size="display">
              {isPl ? "KARTY PODARUNKOWE" : "GIFT CERTIFICATES"}
            </Heading>
            <p className={styles.lead}>
              {isPl
                ? "Wybierz format elektroniczny z natychmiastową wysyłką lub elegancką kartę fizyczną do odbioru w każdym z trzech salonów."
                : "Choose an instant digital certificate or a physical studio card available at all three Poznań locations."}
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.grid2}>
              <button
                type="button"
                className={`${styles.certTypeCard} ${styles.certTypeDigital}`}
                data-active={format === "digital" ? "true" : "false"}
                onClick={() => setFormat("digital")}
              >
                <span className={styles.cardIndex}>01 · E-CARD</span>
                <div>
                  <h2 className={styles.cardTitle}>
                    {isPl ? "ELEKTRONICZNY" : "DIGITAL"}
                  </h2>
                  <p className={styles.cardText} style={{ color: "rgba(255,255,255,0.75)", marginTop: "0.5rem" }}>
                    {isPl
                      ? "Wysłany na e-mail w 2 minuty. Ważny 12 miesięcy we wszystkich salonach."
                      : "Delivered by email in 2 minutes. Valid 12 months at all studios."}
                  </p>
                </div>
              </button>

              <button
                type="button"
                className={`${styles.certTypeCard} ${styles.certTypePhysical}`}
                data-active={format === "physical" ? "true" : "false"}
                onClick={() => setFormat("physical")}
              >
                <span className={styles.cardIndex}>02 · STUDIO CARD</span>
                <div>
                  <h2 className={styles.cardTitle}>
                    {isPl ? "FIZYCZNY" : "PHYSICAL"}
                  </h2>
                  <p className={styles.cardText} style={{ marginTop: "0.5rem" }}>
                    {isPl
                      ? "Matowy karton w minimalistycznej kopercie. Odbiór na Bukowskiej, Marcelinie lub Katowickiej."
                      : "Matte heavyweight card in an architectural sleeve. Pick up in-studio."}
                  </p>
                </div>
              </button>
            </div>

            <div className={styles.b2bBanner}>
              <div>
                <p className={styles.eyebrow}>B2B · CORPORATE</p>
                <h2 className={styles.cardTitle}>
                  {isPl
                    ? "ZAMÓWIENIA FIRMOWE I PREZENTY DLA ZESPOŁU"
                    : "CORPORATE ORDERS & TEAM GIFTING"}
                </h2>
              </div>
              <Button bracketed onClick={() => openBooking()}>
                {isPl ? "Omów warunki" : "Discuss terms"}
              </Button>
            </div>
          </div>
        </section>

        {/* 4-step Configurator */}
        <section className={styles.section}>
          <div className={styles.container}>
            <Heading className={styles.sectionTitleCenter}>
              {isPl ? "KONFIGURATOR KARTY" : "CERTIFICATE BUILDER"}
            </Heading>

            <div className={styles.builderGrid}>
              <form
                className={styles.card}
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div>
                  <p className={styles.cardIndex}>01 · {isPl ? "DESIGN" : "DESIGN"}</p>
                  <div className={styles.pillGroup} style={{ marginTop: "0.6rem" }}>
                    <button
                      type="button"
                      className={styles.pillBtn}
                      data-active={design === "simple" ? "true" : "false"}
                      onClick={() => setDesign("simple")}
                    >
                      {isPl ? "Design SIMPLE" : "SIMPLE Design"}
                    </button>
                    <button
                      type="button"
                      className={styles.pillBtn}
                      data-active={design === "custom" ? "true" : "false"}
                      onClick={() => setDesign("custom")}
                    >
                      {isPl ? "Wariant Orange" : "Orange Edition"}
                    </button>
                  </div>
                </div>

                <div>
                  <p className={styles.cardIndex}>02 · {isPl ? "NOMINAŁ" : "AMOUNT"}</p>
                  <div className={styles.pillGroup} style={{ marginTop: "0.6rem" }}>
                    {NOMINALS.map((val) => (
                      <button
                        key={val}
                        type="button"
                        className={styles.pillBtn}
                        data-active={nominal === val ? "true" : "false"}
                        onClick={() => setNominal(val)}
                      >
                        {val} PLN
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className={styles.cardIndex}>03 · {isPl ? "DLA KOGO" : "RECIPIENT"}</p>
                  <div className={styles.grid2} style={{ marginTop: "0.6rem" }}>
                    <input
                      id="recipient-name"
                      name="recipientName"
                      type="text"
                      required
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                      placeholder={isPl ? "Imię obdarowanego" : "Recipient name"}
                      className={styles.input}
                    />
                    <input
                      id="recipient-email"
                      name="recipientEmail"
                      type="email"
                      required
                      placeholder={isPl ? "Twój e-mail" : "Your email"}
                      className={styles.input}
                    />
                  </div>
                </div>

                <Button type="submit" bracketed>
                  {isPl ? "Dalej · Zamów kartę" : "Next · Order certificate"}
                </Button>

                {submitted ? (
                  <p className={styles.cardText} style={{ color: "var(--color-accent)", fontWeight: 600 }}>
                    {isPl
                      ? `Przygotowaliśmy zamówienie na kartę ${nominal} PLN (${format}). Skontaktujemy się e-mailowo, aby sfinalizować płatność.`
                      : `Prepared your ${nominal} PLN (${format}) certificate order. Check your email to complete checkout.`}
                  </p>
                ) : null}
              </form>

              <div className={styles.liveCertPreview} data-design={design}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontFamily: "var(--font-wordmark)", fontSize: "1.35rem" }}>
                    SIMPLE.
                  </strong>
                  <span style={{ fontSize: "0.75rem", letterSpacing: "0.14em" }}>
                    {format.toUpperCase()}
                  </span>
                </div>

                <div>
                  <p style={{ margin: 0, fontFamily: "var(--font-number)", fontSize: "2.25rem", fontWeight: 700 }}>
                    {nominal} PLN
                  </p>
                  <p style={{ margin: "0.35rem 0 0", opacity: 0.8 }}>
                    {recipient ? recipient.toUpperCase() : isPl ? "IMIENNA KARTA" : "PERSONAL GIFT"}
                  </p>
                </div>

                <span style={{ fontSize: "0.75rem", opacity: 0.75 }}>
                  BUKOWSKA 78 · MARCELIN · KATOWICKA 55B
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
