import type { Metadata } from "next";
import {
  ActionGroup,
  Button,
  ButtonLink,
  Card,
  Choice,
  ChoiceGroup,
  Eyebrow,
  Grid,
  Heading,
  RuledList,
  Section,
  SpecList,
  TextField,
  Wordmark,
} from "@/components/ui";
import styles from "./preview.module.css";

export const metadata: Metadata = {
  title: "Design system | SIMPLE Barbershop",
  robots: { index: false, follow: false },
};

const COLORS = [
  { token: "--color-canvas", use: "Page background" },
  { token: "--color-section-muted", use: "Discounts, cards" },
  { token: "--color-graphite", use: "Text, buttons, dark panels" },
  { token: "--color-text-muted", use: "Secondary text" },
  { token: "--color-taupe", use: "Academy only" },
  { token: "--color-accent", use: "Booking and the active map pin only" },
];

export default function DesignSystemPreview() {
  return (
    <main lang="en">
      <Section aria-labelledby="preview-title">
        <div className={styles.flow}>
          <Wordmark />
          <Heading as="h1" size="display" id="preview-title">
            Design system
          </Heading>
          <p>
            Concrete, graphite and one orange. Archivo in two widths. Corners are 4px on controls
            and square everywhere else.
          </p>
        </div>
      </Section>

      <Section id="colors" aria-labelledby="colors-title">
        <div className={styles.flow}>
          <Heading id="colors-title">Colors</Heading>
          <Grid className={styles.colors}>
            {COLORS.map((color) => (
              <div key={color.token}>
                <div className={styles.swatch} style={{ background: `var(${color.token})` }} />
                <strong>{color.token}</strong>
                <p>{color.use}</p>
              </div>
            ))}
          </Grid>
        </div>
      </Section>

      <Section id="type" aria-labelledby="type-title">
        <div className={styles.flow}>
          <Heading id="type-title">Headings</Heading>
          <Heading as="h3" size="name">
            Katowicka
          </Heading>
          <p>name: wide lettering for salons and the academy, never for sentences</p>
          <Heading as="h3" size="title">
            Strzyżenie męskie
          </Heading>
          <p>title: rows, cards and people</p>
          <Eyebrow index="01">Grunwald / Jeżyce</Eyebrow>
        </div>
      </Section>

      <Section tone="muted" id="actions" aria-labelledby="actions-title">
        <div className={styles.flow}>
          <Heading id="actions-title">Buttons and links</Heading>
          <ActionGroup>
            <Button bracketed popoverTarget="action-example">
              Booking only
            </Button>
            <Button variant="dark" bracketed>
              Main action
            </Button>
            <ButtonLink href="#colors" variant="secondary">
              Secondary link
            </ButtonLink>
            <ButtonLink href="#colors" variant="ghost">
              Text link
            </ButtonLink>
            <Button variant="dark" size="compact">
              Compact
            </Button>
            <Button disabled>Disabled</Button>
          </ActionGroup>
          <div popover="auto" id="action-example" className={styles.popover}>
            <div className={styles.flow}>
              <p>A button performs an action, a link goes to another place.</p>
              <Button popoverTarget="action-example" popoverTargetAction="hide" variant="dark">
                Close
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section id="controls" aria-labelledby="controls-title">
        <div className={styles.flow}>
          <Heading id="controls-title">Choices and fields</Heading>
          <ChoiceGroup aria-label="Amount">
            <Choice selected={false}>150</Choice>
            <Choice selected>250</Choice>
            <Choice selected={false}>350</Choice>
          </ChoiceGroup>
          <TextField label="Recipient's name" name="example" className={styles.field} />
        </div>
      </Section>

      <Section id="lists" aria-labelledby="lists-title">
        <div className={styles.flow}>
          <Heading id="lists-title">Lists and cards</Heading>
          <RuledList
            items={[
              { figure: "−20%", title: "First visit", text: "For new guests" },
              { figure: "−15%", title: "Students", text: "Mon–Thu 09:00–15:00" },
            ]}
          />
          <RuledList
            size="compact"
            items={[
              { figure: "01", title: "Flexible shifts" },
              { figure: "02", title: "Free parking" },
            ]}
          />
          <Grid>
            <Card>
              <Heading as="h3" size="title">
                Card with facts
              </Heading>
              <SpecList
                items={[
                  { term: "Phone", value: "786 677 659" },
                  { term: "Hours", value: "09:00–21:00" },
                ]}
              />
              <Button variant="dark">Action</Button>
            </Card>
          </Grid>
        </div>
      </Section>

      <Section tone="dark" id="dark-tone" aria-labelledby="dark-title">
        <div className={styles.flow}>
          <Heading id="dark-title">Dark tone</Heading>
          <p>data-theme=&quot;dark&quot; switches the semantic colors for everything inside.</p>
          <ActionGroup>
            <Button bracketed>Booking only</Button>
            <Button variant="secondary">Secondary</Button>
          </ActionGroup>
          <SpecList items={[{ term: "Phone", value: "786 677 659" }]} />
        </div>
      </Section>

      <Section tone="academy" id="academy-tone" aria-labelledby="academy-title">
        <div className={styles.flow}>
          <Heading id="academy-title">Academy tone</Heading>
          <p>For SIMPLE Academy blocks only.</p>
          <ActionGroup>
            <Button variant="secondary" bracketed>
              See courses
            </Button>
          </ActionGroup>
        </div>
      </Section>
    </main>
  );
}
