import { Metadata } from "next";
import DecorativeBgHeroTp from "../components/decoration/DecorativeBgHeroTp";
import Footer from "../components/Footer";
import NavLink from "../components/navbar/NavLink";
import NavBar from "../components/navbar/Navbar";
import "./global.css";
import { Inter, Diphylleia } from "next/font/google";
import Providers from "./Providers";
import { localeOptions } from "../const/LocaleOptions";
import LocaleSwitcher from "../components/LocaleSwitcher";
import { ExpandableButton } from "../components/buttons/ExpandableButton";

// ---- METADATA
export const metadata: Metadata = {
  title: "Irene Clemente's portfolio",
  description: "Generated with Next js",
};
// ---- FONTS
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const diphylleia = Diphylleia({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-diphylleia",
});

// ---- INTERNATIONALIZATION
export async function generateStaticParams() {
  return localeOptions.map((value) => ({ locale: value }));
}
async function getMessages(locale: string) {
  const messageModule = await import(`../../../messages/${locale}.json`);

  return messageModule.default;
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const messages = await getMessages(locale);

  return (
    <html lang={locale} className={`${inter.variable} ${diphylleia.variable}`}>
      <body
        className="antialiased bg-brand-blue-950 text-brand-gray-200 overflow-x-clip"
      >
        <Providers messages={messages} locale={locale}>
          {/*<InteractiveBackground />*/}
          <ExpandableButton />
          <DecorativeBgHeroTp />
          <NavBar>
            <NavLink title="about" href="#about" />
            <NavLink title="projects" href="#projects" />
            <NavLink title="contact" href="#contact" />
          </NavBar>
          <LocaleSwitcher />
          <main className={`px-8 relative pointer-events-none overflow-x-clip`}>
            {children}
          </main>
          <Footer idElement="contact" />
        </Providers>
      </body>
    </html>
  );
}
