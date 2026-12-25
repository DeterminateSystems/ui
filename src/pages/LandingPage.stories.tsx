import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  HiArrowDownTray,
  HiOutlineBookOpen,
  HiOutlineCube,
  HiOutlineForward,
  HiOutlineShieldCheck,
} from "react-icons/hi2";
import { expect } from "storybook/test";

import { desktopModes, phoneModes, wideDesktopModes } from "../../.storybook/modes";
import Badge from "../Badge";
import Button from "../Button";
import CallToAction from "../CallToAction";
import Card from "../Card";
import CodeBlock from "../CodeBlock";
import Container from "../Container";
import FeatureCard from "../FeatureCard";
import FeatureGrid from "../FeatureGrid";
import Grid from "../Grid";
import Group from "../Group";
import Hero from "../Hero";
import Logo from "../Logo";
import PageLayout from "../PageLayout";
import ResourceCard from "../ResourceCard";
import Stack from "../Stack";
import { Heading, Padding, Text, withInertLinks } from "../stories";

const meta = {
  title: "Pages/LandingPage",
  component: PageLayout,
  args: { width: "wide", content: null },
  parameters: { bleed: true, controls: { include: ["width"] } },
  decorators: [withInertLinks],
  render: ({ width }) => (
    <PageLayout
      width={width}
      header={
        <Container as="header" size="2xl">
          <Padding block="sm">
            <Group justify="between">
              <Logo />
              <Button size="sm" href="#">
                Lorem
              </Button>
            </Group>
          </Padding>
        </Container>
      }
      content={
        <Padding block="xl">
          <Stack gap="none">
            <Hero
              aside={
                <Hero.Visual backdrop="tonal">
                  <CodeBlock
                    title="lorem.nix"
                    lang="nix"
                    code={`{
  inputs.lorem.url = "https://example.com/ipsum";

  outputs = { self, lorem }: {
    # Consectetur adipiscing elit.
    amet = lorem.sit;
  };
}`}
                  />
                </Hero.Visual>
              }
            >
              <Hero.Title>Lorem ipsum dolor sit amet elit</Hero.Title>
              <Hero.Description>
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </Hero.Description>
              <Group>
                <Button variant="primary" tone="magenta" icon={<HiArrowDownTray />} href="#">
                  Tempor incididunt
                </Button>
                <Button icon={<HiOutlineBookOpen />} href="#">
                  Ut labore
                </Button>
              </Group>
            </Hero>

            <Stack gap="6xl">
              <FeatureGrid
                title="Quis autem vel eum iure"
                description="Reprehenderit qui in ea voluptate velit esse quam nihil."
              >
                <FeatureGrid.Panel icon={HiOutlineForward} title="At vero eos et accusamus">
                  Et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum.
                </FeatureGrid.Panel>
                <FeatureGrid.Panel icon={HiOutlineShieldCheck} title="Deleniti atque corrupti">
                  Quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.
                </FeatureGrid.Panel>
                <FeatureGrid.Panel icon={HiOutlineCube} title="Similique sunt in culpa">
                  Qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
                </FeatureGrid.Panel>
              </FeatureGrid>

              <Stack gap="xl">
                <FeatureCard
                  side="start"
                  backdrop="tonal"
                  tone="violet"
                  visual={
                    <Card filled>
                      <Card.Body>
                        <Stack as="ul">
                          <li>Adipiscing</li>
                          <li>Eiusmod</li>
                          <li>
                            <Group justify="between" wrap={false}>
                              Incididunt
                              <Badge tone="warning">Tempor</Badge>
                            </Group>
                          </li>
                        </Stack>
                      </Card.Body>
                    </Card>
                  }
                >
                  <Card.Header>
                    <Card.Title as="h2">Duis aute irure dolor in reprehenderit</Card.Title>
                    <Card.Description>
                      Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.
                    </Card.Description>
                  </Card.Header>
                  <Card.Footer>
                    <Button href="#">Excepteur sint</Button>
                  </Card.Footer>
                </FeatureCard>

                <Grid columns={{ base: 1, md: 2 }} gap="xl">
                  <FeatureCard
                    side="top"
                    backdrop="pale"
                    visual={
                      <CodeBlock
                        code="lorem ipsum --dolor sit"
                        label="Lorem command"
                        copy={false}
                        lang="shellscript"
                      />
                    }
                  >
                    <Card.Header>
                      <Card.Title as="h2">Ut enim ad minim veniam</Card.Title>
                      <Card.Description>
                        Quis nostrud exercitation ullamco laboris nisi ut aliquip.
                      </Card.Description>
                    </Card.Header>
                  </FeatureCard>
                  <FeatureCard
                    side="top"
                    backdrop="pale"
                    tone="orange"
                    visual={
                      <CodeBlock
                        code="amet consectetur --elit"
                        label="Amet command"
                        copy={false}
                        lang="shellscript"
                      />
                    }
                  >
                    <Card.Header>
                      <Card.Title as="h2">Nemo enim ipsam voluptatem</Card.Title>
                      <Card.Description>
                        Quia voluptas sit aspernatur aut odit aut fugit sed quia.
                      </Card.Description>
                    </Card.Header>
                  </FeatureCard>
                </Grid>
              </Stack>

              <Stack gap="2xl">
                <Group justify="between">
                  <Heading size="section">Temporibus autem</Heading>
                  <Button href="#">Quibusdam et aut</Button>
                </Group>
                <Grid columns={{ base: 1, lg: 3 }} gap="xl">
                  <ResourceCard
                    href="#"
                    title="Itaque earum rerum hic tenetur a sapiente"
                    description="Ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat, sed do eiusmod tempor incididunt ut labore et dolore."
                    author="Dolor Amet"
                    date={<time dateTime="2026-06-18">June 18, 2026</time>}
                  />
                  <ResourceCard
                    href="#"
                    title="Cumque nihil impedit quo minus"
                    description="Id quod maxime placeat facere possimus, omnis voluptas assumenda est."
                    author="Dolor Amet"
                    date={<time dateTime="2026-04-22">April 22, 2026</time>}
                  />
                  <ResourceCard
                    href="#"
                    title="Omnis dolor repellendus"
                    description="Quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae."
                    author="Elit Tempor"
                    date={<time dateTime="2026-03-19">March 19, 2026</time>}
                  />
                </Grid>
              </Stack>

              <CallToAction>
                <Card.Header>
                  <Card.Title as="h2">Consequuntur magni dolores</Card.Title>
                </Card.Header>
                <Card.Footer>
                  <Button variant="primary" tone="magenta" icon={<HiArrowDownTray />} href="#">
                    Tempor incididunt
                  </Button>
                </Card.Footer>
              </CallToAction>
            </Stack>
          </Stack>
        </Padding>
      }
      footer={
        <Container size="2xl">
          <Padding block="lg">
            <Text size="sm" muted>
              © Lorem ipsum
            </Text>
          </Padding>
        </Container>
      }
    />
  ),
} satisfies Meta<typeof PageLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * A `Hero`, a `FeatureGrid`, `FeatureCard`s, `ResourceCard`s, and a `CallToAction`, which alone has
 * the brand's colors.
 */
export const Default: Story = {
  globals: { viewport: { value: "desktop" } },
  parameters: { chromatic: { modes: desktopModes } },
};

/** The narrow layout: the content narrower than the header, on a screen wide enough to show it. */
export const Narrow: Story = {
  args: { width: "narrow" },
  globals: { viewport: { value: "wideDesktop" } },
  parameters: { chromatic: { modes: wideDesktopModes } },
};

/** On a phone, where everything stacks. */
export const Phone: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
  play: async ({ canvasElement }) => {
    const page = canvasElement.ownerDocument.documentElement;
    await expect(page.scrollWidth).toBeLessThanOrEqual(page.clientWidth);
  },
};
