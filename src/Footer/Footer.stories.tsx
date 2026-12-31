import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { FaLinkedin } from "react-icons/fa6";
import {
  HiChatBubbleLeftRight,
  HiCommandLine,
  HiLightBulb,
  HiOutlineDocumentText,
  HiShieldCheck,
  HiSparkles,
} from "react-icons/hi2";
import { SiBluesky, SiDiscord, SiGithub, SiMastodon, SiX, SiYoutube } from "react-icons/si";
import { expect, userEvent, within } from "storybook/test";

import { desktopModes, phoneModes } from "../../.storybook/modes";
import Badge from "../Badge";
import Button from "../Button";
import Group from "../Group";
import InlineForm from "../InlineForm";
import { LinkProvider, type RouterLinkProps } from "../Link";
import Logo from "../Logo";
import SocialLinks from "../SocialLinks";
import Stack from "../Stack";
import { withInertLinks } from "../stories";
import Footer from "./";

const meta = {
  title: "Organisms/Footer",
  component: Footer,
  parameters: { bleed: true },
  decorators: [withInertLinks],
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Everything: the brand with a form and socials beside four columns, one of
 * badges, and a bottom row with a stack at either end.
 */
export const Complete: Story = {
  args: { surface: "muted" },
  parameters: { chromatic: { modes: desktopModes } },
  render: (args) => (
    <Footer {...args}>
      <Footer.Main>
        <Footer.Brand>
          <Stack gap="2xl">
            <Group>
              <Logo mono size={{ base: "xl", lg: "md" }} />
            </Group>
            <Stack gap="lg">
              <Footer.Text>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
              </Footer.Text>
              <InlineForm
                label="Lorem ipsum, monthly"
                name="email"
                placeholder="you@example.com"
                action="Dolor"
                onSubmit={() => undefined}
              />
              <SocialLinks aria-label="Lorem Ipsum elsewhere" spread="phone">
                <SocialLinks.Link href="https://github.com" label="GitHub" icon={SiGithub} />
                <SocialLinks.Link href="https://x.com" label="X" icon={SiX} />
                <SocialLinks.Link href="https://linkedin.com" label="LinkedIn" icon={FaLinkedin} />
                <SocialLinks.Link href="https://bsky.app" label="Bluesky" icon={SiBluesky} />
                <SocialLinks.Link
                  href="https://joinmastodon.org"
                  label="Mastodon"
                  icon={SiMastodon}
                />
                <SocialLinks.Link href="https://youtube.com" label="YouTube" icon={SiYoutube} />
              </SocialLinks>
            </Stack>
          </Stack>
        </Footer.Brand>
        <Footer.Columns>
          <Footer.Column title="Lorem">
            <Footer.Link href="/lorem">Ipsum dolor</Footer.Link>
            <Footer.Link href="/sit">Sit amet</Footer.Link>
            <Footer.Link href="/consectetur">Consectetur</Footer.Link>
            <Footer.Link href="/adipiscing">Adipiscing elit</Footer.Link>
          </Footer.Column>
          <Footer.Column title="Sed do">
            <Footer.Link href="/eiusmod">Eiusmod</Footer.Link>
            <Footer.Link href="/tempor">Tempor</Footer.Link>
            <Footer.Link href="/incididunt">Incididunt</Footer.Link>
            <Footer.Link href="/labore">Ut labore</Footer.Link>
            <Footer.Link href="/dolore">Et dolore</Footer.Link>
            <Footer.Link href="/magna">Magna aliqua</Footer.Link>
          </Footer.Column>
          <Footer.Column title="Ut enim">
            <Footer.Link href="https://example.com/minim" external>
              Ad minim
            </Footer.Link>
            <Footer.Link href="/veniam">Veniam</Footer.Link>
            <Footer.Link href="/nostrud">Quis nostrud</Footer.Link>
            <Footer.Link href="https://example.com/ullamco" external>
              Ullamco
            </Footer.Link>
            <Footer.Link href="/laboris">Laboris nisi</Footer.Link>
          </Footer.Column>
          <Footer.Column title="Duis aute">
            <Badge tone="success" icon={<HiShieldCheck />}>
              Irure dolor
            </Badge>
            <Badge tone="success" icon={<HiShieldCheck />}>
              In reprehenderit
            </Badge>
            <Footer.Link href="https://example.com/voluptate" external>
              Voluptate velit
            </Footer.Link>
          </Footer.Column>
        </Footer.Columns>
      </Footer.Main>
      <Footer.Bottom>
        <Footer.Stack>
          <Footer.Heading>Esse cillum</Footer.Heading>
          <Group gap="xxs">
            <Button
              href="https://example.com/lorem"
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
              shape="rounded"
              icon={<HiSparkles />}
              aria-label="Lorem (opens in a new tab)"
            >
              Lorem
            </Button>
            <Button
              href="https://example.com/ipsum"
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
              shape="rounded"
              icon={<HiChatBubbleLeftRight />}
              aria-label="Ipsum (opens in a new tab)"
            >
              Ipsum
            </Button>
            <Button
              href="https://example.com/dolor"
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
              shape="rounded"
              icon={<HiLightBulb />}
              aria-label="Dolor (opens in a new tab)"
            >
              Dolor
            </Button>
            <Button
              href="https://example.com/sit"
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
              shape="rounded"
              icon={<HiCommandLine />}
              aria-label="Sit amet (opens in a new tab)"
            >
              Sit amet
            </Button>
          </Group>
          <Group gap="xs">
            <Badge icon={<HiOutlineDocumentText />}>lorem.txt</Badge>
            <Badge icon={<HiOutlineDocumentText />}>ipsum.txt</Badge>
          </Group>
        </Footer.Stack>
        <Footer.Stack end>
          <Button href="https://discord.com" tone="violet" icon={<SiDiscord />}>
            Fugiat nulla pariatur
          </Button>
          <Footer.Links aria-label="Legal">
            <Footer.Link href="/lorem">Lorem</Footer.Link>
            <Footer.Link href="/ipsum">Ipsum</Footer.Link>
            <Footer.Link href="/dolor">Dolor sit</Footer.Link>
            <Footer.Link href="/amet">Amet</Footer.Link>
          </Footer.Links>
          <Footer.Copyright holder="Lorem Ipsum, Inc." since={2021} year={2026} />
        </Footer.Stack>
      </Footer.Bottom>
    </Footer>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByRole("navigation", { name: "Footer" });
    await expect(within(nav).getAllByRole("heading", { level: 2 })).toHaveLength(4);
    await expect(
      within(nav).getByRole("link", { name: "Ad minim (opens in a new tab)" }),
    ).toHaveAttribute("target", "_blank");
    await expect(canvas.getByRole("link", { name: "GitHub (opens in a new tab)" })).toHaveAttribute(
      "rel",
      "noopener noreferrer",
    );
    await expect(canvas.getByRole("navigation", { name: "Legal" })).toBeVisible();
  },
};

/** The same on a phone: the brand above the columns, two to a row, and the bottom stacked. */
export const CompletePhone: Story = {
  ...Complete,
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { modes: phoneModes } },
};

/** Columns of links over a row: a documentation site's. */
export const Columns: Story = {
  render: (args) => (
    <Footer {...args}>
      <Footer.Main>
        <Footer.Columns>
          <Footer.Column title="Lorem">
            <Footer.Link href="/ipsum">Ipsum</Footer.Link>
            <Footer.Link href="/dolor">Dolor sit</Footer.Link>
            <Footer.Link href="/amet">Amet</Footer.Link>
          </Footer.Column>
          <Footer.Column title="Consectetur">
            <Footer.Link href="/adipiscing">Adipiscing</Footer.Link>
            <Footer.Link href="/elit">Elit</Footer.Link>
          </Footer.Column>
          <Footer.Column title="Sed do">
            <Footer.Link href="https://example.com/eiusmod" external>
              Eiusmod
            </Footer.Link>
            <Footer.Link href="https://example.com/tempor" external>
              Tempor
            </Footer.Link>
          </Footer.Column>
        </Footer.Columns>
      </Footer.Main>
      <Footer.Bottom>
        <Footer.Copyright holder="Lorem Ipsum, Inc." year={2026} />
        <SocialLinks aria-label="Lorem Ipsum elsewhere">
          <SocialLinks.Link href="https://github.com" label="GitHub" icon={SiGithub} />
          <SocialLinks.Link href="https://discord.com" label="Discord" icon={SiDiscord} />
        </SocialLinks>
      </Footer.Bottom>
    </Footer>
  ),
};

/** One row, the copyright and the socials: the least a footer can be. */
export const Row: Story = {
  render: (args) => (
    <Footer {...args}>
      <Footer.Bottom>
        <Footer.Copyright holder="Lorem Ipsum, Inc." year={2026} />
        <SocialLinks aria-label="Lorem Ipsum elsewhere">
          <SocialLinks.Link href="https://github.com" label="GitHub" icon={SiGithub} />
          <SocialLinks.Link href="https://x.com" label="X" icon={SiX} />
          <SocialLinks.Link href="https://bsky.app" label="Bluesky" icon={SiBluesky} />
          <SocialLinks.Link href="https://discord.com" label="Discord" icon={SiDiscord} />
        </SocialLinks>
      </Footer.Bottom>
    </Footer>
  ),
};

/** The copyright over a row of policies, with the socials at the end. */
export const Policies: Story = {
  render: (args) => (
    <Footer {...args}>
      <Footer.Bottom>
        <Stack gap="xs">
          <Footer.Copyright holder="Lorem Ipsum, Inc." year={2026} />
          <Footer.Links aria-label="Legal">
            <Footer.Link href="/lorem">Lorem</Footer.Link>
            <Footer.Link href="/ipsum">Ipsum dolor</Footer.Link>
            <Footer.Link href="/dolor">Dolor sit</Footer.Link>
            <Footer.Link href="/consectetur">Consectetur</Footer.Link>
            <Footer.Link href="/amet">Amet</Footer.Link>
            <Footer.Link href="https://example.com/adipiscing" external>
              Adipiscing
            </Footer.Link>
            <Footer.Link href="https://example.com/elit" external>
              Elit
            </Footer.Link>
          </Footer.Links>
        </Stack>
        <SocialLinks aria-label="Lorem Ipsum elsewhere">
          <SocialLinks.Link href="https://discord.com" label="Discord" icon={SiDiscord} />
          <SocialLinks.Link href="https://github.com" label="GitHub" icon={SiGithub} />
          <SocialLinks.Link href="https://joinmastodon.org" label="Mastodon" icon={SiMastodon} />
          <SocialLinks.Link href="https://linkedin.com" label="LinkedIn" icon={FaLinkedin} />
        </SocialLinks>
      </Footer.Bottom>
    </Footer>
  ),
};

const RouterLink = ({ href, children, ...props }: RouterLinkProps) => (
  <a {...props} href={href} data-routed>
    {children}
  </a>
);

/**
 * Links left out leave no gap, links in a fragment are still a list, and the site's router has
 * them.
 */
export const Links: Story = {
  tags: ["!dev"],
  parameters: { chromatic: { disableSnapshot: true } },
  render: function Render(args) {
    const [all, setAll] = useState(true);

    return (
      <LinkProvider component={RouterLink}>
        <Button onClick={() => setAll(false)}>Fewer</Button>
        <Footer {...args}>
          <Footer.Main>
            <Footer.Columns>
              <Footer.Column title="Lorem">
                <Footer.Link href="/ipsum">Ipsum</Footer.Link>
                {null}
                <>
                  {all ? <Footer.Link href="/dolor">Dolor</Footer.Link> : null}
                  <Footer.Link href="/sit">Sit</Footer.Link>
                </>
              </Footer.Column>
            </Footer.Columns>
          </Footer.Main>
          <Footer.Bottom>
            <Footer.Links aria-label="Legal">
              {all ? <Footer.Link href="/elit">Elit</Footer.Link> : null}
              <Footer.Link href="/amet">Amet</Footer.Link>
            </Footer.Links>
            <SocialLinks aria-label="Elsewhere">
              {all ? <SocialLinks.Link href="https://x.com" label="X" icon={SiX} /> : null}
              <SocialLinks.Link href="https://github.com" label="GitHub" icon={SiGithub} />
            </SocialLinks>
          </Footer.Bottom>
        </Footer>
      </LinkProvider>
    );
  },
  play: async ({ canvas }) => {
    const items = (name: string, role: "navigation" | "list") =>
      within(canvas.getByRole(role, { name })).getAllByRole("listitem");
    await expect(items("Footer", "navigation")).toHaveLength(3);
    await expect(canvas.getByRole("link", { name: "Dolor" })).toHaveAttribute("data-routed");

    // The links that stay are the same elements, so one with focus keeps it.
    const kept = () => ["Sit", "Amet", /GitHub/].map((name) => canvas.getByRole("link", { name }));
    const before = kept();
    await userEvent.click(canvas.getByRole("button", { name: "Fewer" }));
    await expect(items("Footer", "navigation")).toHaveLength(2);
    await expect(items("Legal", "navigation")).toHaveLength(1);
    await expect(items("Elsewhere", "list")).toHaveLength(1);
    await expect(kept().every((link, i) => link === before[i])).toBe(true);
  },
};
