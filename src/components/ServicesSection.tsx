"use client";

import Image from "next/image";
import { useState } from "react";
import {
  COPY,
  SERVICES,
  SERVICE_TABS,
  type LocationItem,
  type ServiceCategory,
} from "@/data/simple";
import { Button, Heading } from "@/components/ui";
import { useSimpleContext } from "./LocaleProvider";
import styles from "./services-section.module.css";

interface ServicesSectionProps {
  branchId?: LocationItem["id"];
  titleOverride?: string;
}

export function ServicesSection({ branchId, titleOverride }: ServicesSectionProps) {
  const { locale, openBooking } = useSimpleContext();
  const [activeTab, setActiveTab] = useState<ServiceCategory>("haircuts");
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>("haircut");
  const [activeTooltip, setActiveTooltip] = useState<"barber" | "top" | "premium" | null>(
    null
  );
  const t = COPY[locale];

  const filtered = SERVICES.filter((s) => s.category === activeTab);

  return (
    <section id="services" className={styles.section} aria-labelledby="services-heading">
      <div className={styles.inner}>
        <Heading id="services-heading" className={styles.sectionTitle}>
          {titleOverride ?? t.services.title}
        </Heading>

        <div className={styles.regionTabs}>
          <span className={styles.regionTab} data-active="true">
            {t.services.regionActive}
          </span>
          <span className={styles.regionTab} data-active="false">
            {t.services.regionSecond}
          </span>
        </div>

        {/* Numbered expanding image-tab cards */}
        <div className={styles.tabsStrip} role="tablist" aria-label={t.services.title}>
          {SERVICE_TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={styles.tabCard}
                data-active={isActive ? "true" : "false"}
                onClick={() => {
                  setActiveTab(tab.id);
                  const first = SERVICES.find((s) => s.category === tab.id);
                  setExpandedServiceId(first ? first.id : null);
                }}
              >
                <Image
                  src={tab.image}
                  alt={tab.title[locale]}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className={styles.tabCardImg}
                />
                <span className={styles.tabCardScrim} aria-hidden="true" />
                <span className={styles.tabCardContent}>
                  <span className={styles.tabIndex}>{tab.index}</span>
                  <span className={styles.tabName}>{tab.title[locale]}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* 3-tier price table + expandable accordion rows */}
        <div className={styles.priceTableWrap} role="tabpanel">
          <div className={styles.tableHead}>
            <span className={styles.tableHeadService}>
              {locale === "pl" ? "Usługa" : "Service"}
            </span>
            <div className={styles.tierHeadCell}>
              <span>{t.services.tierBarber}</span>
              <button
                type="button"
                className={styles.qBadge}
                aria-label={t.services.tooltipBarber}
                onClick={() =>
                  setActiveTooltip((prev) => (prev === "barber" ? null : "barber"))
                }
              >
                ?
              </button>
            </div>
            <div className={styles.tierHeadCell}>
              <span>{t.services.tierTop}</span>
              <button
                type="button"
                className={styles.qBadge}
                aria-label={t.services.tooltipTop}
                onClick={() => setActiveTooltip((prev) => (prev === "top" ? null : "top"))}
              >
                ?
              </button>
            </div>
            <div className={styles.tierHeadCell}>
              <span>{t.services.tierPremium}</span>
              <button
                type="button"
                className={styles.qBadge}
                aria-label={t.services.tooltipPremium}
                onClick={() =>
                  setActiveTooltip((prev) => (prev === "premium" ? null : "premium"))
                }
              >
                ?
              </button>
            </div>
          </div>

          {activeTooltip ? (
            <div className={styles.tooltipBanner} role="status">
              <span>
                {activeTooltip === "barber"
                  ? `${t.services.tierBarber}: ${t.services.tooltipBarber}`
                  : activeTooltip === "top"
                    ? `${t.services.tierTop}: ${t.services.tooltipTop}`
                    : `${t.services.tierPremium}: ${t.services.tooltipPremium}`}
              </span>
              <button
                type="button"
                className={styles.tooltipClose}
                onClick={() => setActiveTooltip(null)}
              >
                ×
              </button>
            </div>
          ) : null}

          <div className={styles.rows}>
            {filtered.map((service) => {
              const isOpen = expandedServiceId === service.id;
              return (
                <div
                  key={service.id}
                  className={styles.rowItem}
                  data-open={isOpen ? "true" : "false"}
                >
                  <button
                    type="button"
                    className={styles.rowTrigger}
                    aria-expanded={isOpen}
                    onClick={() =>
                      setExpandedServiceId((prev) =>
                        prev === service.id ? null : service.id
                      )
                    }
                  >
                    <span className={styles.rowNameCell}>
                      <span className={styles.plusIcon} aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                      <span className={styles.rowName}>{service.name[locale]}</span>
                    </span>

                    {service.prices.flat !== undefined ? (
                      <span className={styles.flatPrice} data-colspan="3">
                        {service.prices.flat} PLN
                      </span>
                    ) : (
                      <>
                        <span className={styles.priceCell}>
                          {service.prices.barber} PLN
                        </span>
                        <span className={styles.priceCell}>{service.prices.top} PLN</span>
                        <span className={styles.priceCell}>
                          {service.prices.premium} PLN
                        </span>
                      </>
                    )}
                  </button>

                  {isOpen ? (
                    <div className={styles.rowDetails}>
                      <div className={styles.rowDetailsMeta}>
                        <span className={styles.durationBadge}>{service.duration}</span>
                        <p className={styles.rowNote}>{service.note[locale]}</p>
                      </div>
                      <Button
                        size="compact"
                        bracketed
                        onClick={() => openBooking({ branchId })}
                      >
                        {t.hero.cta}
                      </Button>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
