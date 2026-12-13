import * as stylex from "@stylexjs/stylex";
import { ThemeProvider } from "next-themes";
import type { FC, ReactNode } from "react";

const styles = stylex.create({
  // The system's scheme until `ThemeProvider` sets the reader's choice.
  html: { colorScheme: "light dark" },
});

export interface RootLayoutProps {
  children: ReactNode;
  /** Defaults to `en`. */
  lang?: string;
}

/**
 * A Next.js app's `<html>`, for `app/layout.tsx`: the fonts, and the color
 * scheme, set before the page paints.
 */
const RootLayout: FC<RootLayoutProps> = ({ children, lang = "en" }) => (
  // `ThemeProvider`'s script changes `<html>` before React hydrates.
  <html lang={lang} suppressHydrationWarning {...stylex.props(styles.html)}>
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@300..700&family=Work+Sans:ital,wght@0,100..900;1,100..900&display=swap"
      />
    </head>
    <body>
      <ThemeProvider>{children}</ThemeProvider>
    </body>
  </html>
);

export default RootLayout;
