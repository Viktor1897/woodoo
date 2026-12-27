"use client";

import { useState } from "react";
import { COPY, GIFT_AMOUNTS, mailtoHref } from "@/data/simple";
import {
  ActionGroup,
  ButtonLink,
  Choice,
  ChoiceGroup,
  Heading,
  Section,
  Wordmark,
} from "@/components/ui";
import { useSimpleContext } from "./LocaleProvider";
import { SiteImage } from "./SiteImage";
import styles from "./gift-section.module.css";

export function GiftSection() {
  const { locale } = useSimpleContext();
  const [amount, setAmount] = useState<number>(250);
  const t = COPY[locale].gift;

  return (
    <Section aria-labelledby="gift-heading">
      <div className={styles.layout}>
        <div className={styles.stack} aria-hidden="true">
          <div className={styles.back}>
            <Wordmark />
          </div>
          <div className={styles.middle}>
            <Wordmark />
          </div>
          <div className={styles.front}>
            <SiteImage
              src="/assets/images/photos/neon-sign.jpg"
              alt=""
              fill
              sizes="(max-width: 900px) 76vw, 430px"
              style={{ objectPosition: "50% 10%" }}
            />
            <div className={styles.strip}>
              <Wordmark />
              <span className={styles.amount}>{amount} PLN</span>
            </div>
          </div>
        </div>

        <div className={styles.content}>
          <Heading id="gift-heading">{t.title}</Heading>
          <p className={styles.text}>{t.text}</p>
          <ChoiceGroup aria-label={t.amounts}>
            {GIFT_AMOUNTS.map((value) => (
              <Choice key={value} selected={value === amount} onClick={() => setAmount(value)}>
                {value}
              </Choice>
            ))}
          </ChoiceGroup>
          <ActionGroup className={styles.actions}>
            <ButtonLink
              variant="dark"
              bracketed
              href={mailtoHref(`${t.subject} SIMPLE: ${amount} PLN`)}
            >
              {t.order}
            </ButtonLink>
            <ButtonLink variant="ghost" href="/certificate">
              {t.design}
            </ButtonLink>
            <ButtonLink variant="ghost" href="/#locations">
              {t.visit}
            </ButtonLink>
          </ActionGroup>
        </div>
      </div>
    </Section>
  );
}
