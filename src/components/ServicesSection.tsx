"use client";

import { useState } from "react";
import {
  COPY,
  SERVICES,
  SERVICE_TABS,
  type BarberLevel,
  type ServiceCategory,
} from "@/data/simple";
import { Heading, Section } from "@/components/ui";
import { useSimpleContext } from "./LocaleProvider";
import { SiteImage } from "./SiteImage";
import styles from "./services-section.module.css";

const LEVELS: { id: BarberLevel; name: string }[] = [
  { id: "barber", name: "Barber" },
  { id: "top", name: "Top Barber" },
  { id: "premium", name: "Premium Barber" },
];

export function ServicesSection() {
  const { locale } = useSimpleContext();
  const [category, setCategory] = useState<ServiceCategory>("haircuts");
  const [level, setLevel] = useState<BarberLevel>("barber");
  const t = COPY[locale].services;
  const services = SERVICES.filter((service) => service.category === category);

  return (
    <Section id="services" aria-labelledby="services-heading">
      <Heading id="services-heading" className={styles.title}>
        {t.title}
      </Heading>

      <div className={styles.layout} data-category={category}>
        {SERVICE_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={styles.category}
            aria-pressed={tab.id === category}
            onClick={() => setCategory(tab.id)}
          >
            <span className={styles.index}>{tab.index}</span>
            <span className={styles.picture}>
              <SiteImage
                src={tab.image}
                alt=""
                fill
                sizes="(max-width: 900px) 25vw, 34vw"
                style={{ objectPosition: tab.imagePosition }}
              />
            </span>
            <span className={styles.categoryName}>{tab.title[locale]}</span>
          </button>
        ))}

        <div className={styles.prices}>
          <div className={styles.levels} role="group" aria-label={t.levels}>
            {LEVELS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === level}
                onClick={() => setLevel(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <p className={styles.levelNote}>
            {t.levelNotes[level]}. {t.priceHeader}.
          </p>

          <table className={styles.table} data-level={level}>
            <thead>
              <tr>
                <th scope="col">{t.priceHeader}</th>
                {LEVELS.map((item) => (
                  <th key={item.id} scope="col">
                    {item.name}
                    <span className={styles.small}>{t.levelNotes[item.id]}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id}>
                  <th scope="row">
                    {service.name[locale]}
                    <span className={styles.small}>
                      {service.duration} · {service.note[locale]}
                    </span>
                  </th>
                  {LEVELS.map((item) => (
                    <td key={item.id} data-level={item.id}>
                      {typeof service.prices === "number"
                        ? service.prices
                        : service.prices[item.id]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  );
}
