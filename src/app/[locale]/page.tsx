"use client";
import { useTranslations } from "next-intl";
import DecorativeBgHeroBt from "../components/decoration/DecorativeBgHeroBt";
import DecorativeSeparator from "../components/decoration/DecorativeSeparator";
import PageSection from "../components/PageSection";
import ScrollableGallery from "../components/project-gallery/ScrollableGallery";
import RocketGraphic from "../components/RocketGraphic";
import ArrowDownSvg from "../components/svgs/ArrowDown";


export default function Home() {
  const heroText = useTranslations("Hero");
  const aboutText = useTranslations("About");
  return (
    <>
      <PageSection idElement="hero" classes="relative hero">
        <h1>Irene Clemente Aracil</h1>
        <h2>{heroText("subtitle")}</h2>
        <DecorativeBgHeroBt />
      </PageSection>
      <PageSection idElement="about" classes="about">
        <div>
          <h1>About</h1>
          <div className="aboutText marginContent">
            <p>{aboutText("about0")}</p>
            <p>{aboutText("about1")}</p>
            <p>{aboutText("about2")}</p>
            <p>{aboutText("about3")}</p>
            <a
              href="IreneClemente-CV.pdf"
              className="flex flex-row items-center w-fit bg-brand-gray-200 mt-10 rounded-xl text-brand-blue-950 font-extrabold cursor-pointer"
            >
              {aboutText("download")}
              <ArrowDownSvg className="size-10 fill-brand-blue-950" />
            </a>
          </div>
        </div>
        <RocketGraphic />
      </PageSection>
      <DecorativeSeparator />
      <PageSection idElement="projects">
        <ScrollableGallery />
      </PageSection>
    </>
  );
}
