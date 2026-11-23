import type { Metadata } from "next";
import {
  ActionGroup,
  Button,
  ButtonLink,
  Card,
  Eyebrow,
  Grid,
  Heading,
  Section,
} from "@/components/ui";
import styles from "./preview.module.css";

export const metadata: Metadata = {
  title: "Design System | SIMPLE Barbershop",
  robots: { index: false, follow: false },
};

export default function DesignSystemPreview() {
  return (
    <main lang="en">
      <Section id="start" aria-labelledby="preview-title">
        <div className={styles.flow}>
          <Eyebrow index="00">SIMPLE Barbershop · Architectural System</Eyebrow>
          <Heading as="h1" size="display" id="preview-title">
            Design System
          </Heading>
          <p>
            Industrial brutalist-minimalist primitives for SIMPLE Barbershop Poznań: concrete-gray
            canvas (#F5F5F5 / #FFFFFF), architectural charcoal (#141414), warm taupe (#674E47), and
            high-visibility safety orange (#F95D09) with 15px rounded bracketed CTAs.
          </p>
          <ActionGroup>
            <ButtonLink href="#blocks" bracketed>
              View surfaces
            </ButtonLink>
            <ButtonLink href="#dark-tone" variant="secondary">
              Dark tone
            </ButtonLink>
            <ButtonLink href="#actions" variant="dark">
              Dark action
            </ButtonLink>
          </ActionGroup>
        </div>
      </Section>

      <Section tone="muted" bordered id="blocks" aria-labelledby="blocks-title">
        <div className={styles.flow}>
          <Eyebrow index="01">Surfaces &amp; Grid</Eyebrow>
          <Heading id="blocks-title">Sections and architectural cards</Heading>
          <Grid>
            <Card>
              <Eyebrow index="01">Services</Eyebrow>
              <Heading as="h3" size="title">
                Pricing tiers
              </Heading>
              <p>Hairline-bordered tabular layout for Barber, Top Barber, and Premium Barber.</p>
            </Card>
            <Card>
              <Eyebrow index="02">Locations</Eyebrow>
              <Heading as="h3" size="title">
                Three studios
              </Heading>
              <p>Bukowska 78, Świerzawska 4 (Marcelin), and Katowicka 55B (Academy).</p>
            </Card>
            <Card>
              <Eyebrow index="03">Team</Eyebrow>
              <Heading as="h3" size="title">
                Editorial portraits
              </Heading>
              <p>Sharp 0px frames with direct booking triggers and zero drop shadows.</p>
            </Card>
          </Grid>
        </div>
      </Section>

      <Section tone="dark" id="dark-tone" aria-labelledby="dark-title">
        <div className={styles.flow}>
          <Eyebrow index="02">Dark Anchor Tone · #141414</Eyebrow>
          <Heading id="dark-title">Architectural charcoal</Heading>
          <p>
            Used for dark contrast sections and overlays. Hairline borders switch automatically to
            #2E2E2E.
          </p>
          <ActionGroup>
            <Button bracketed>Book Online</Button>
            <ButtonLink href="#actions" variant="secondary">
              Secondary on dark
            </ButtonLink>
          </ActionGroup>
        </div>
      </Section>

      <Section bordered id="actions" aria-labelledby="actions-title">
        <div className={styles.flow}>
          <Eyebrow index="03">Interactive Controls</Eyebrow>
          <Heading id="actions-title">Buttons and links</Heading>
          <ActionGroup>
            <Button popoverTarget="action-example">Primary CTA</Button>
            <ButtonLink href="#start" variant="secondary">
              Secondary link
            </ButtonLink>
            <Button variant="dark">Pine green</Button>
            <ButtonLink href="#start" variant="ghost">
              Ghost link
            </ButtonLink>
            <Button disabled>Disabled</Button>
          </ActionGroup>
          <div popover="auto" id="action-example" className={styles.popover}>
            <div className={styles.flow}>
              <p>A button performs an action, while a link navigates to another destination.</p>
              <Button popoverTarget="action-example" popoverTargetAction="hide" variant="secondary">
                Close
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
