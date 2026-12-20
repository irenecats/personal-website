import DecorativeFooter from "./decoration/DecorativeFooter";
import SocialLink, { SocialEnum } from "./SocialLink";

interface Props {
  idElement?: string;
}

export default function Footer({ idElement }: Props) {
  return (
    <div className="relative pointer-events-none z-10 overflow-clip">
      <DecorativeFooter />
      <footer
        id={idElement}
        className="flex flex-row justify-center gap-6 snap-end py-6 md:py-10 bg-brand-gray-200"
      >
        <SocialLink social={SocialEnum.EMAIL} className="social" />
        <SocialLink social={SocialEnum.LINKEDIN} className="social" />
        <SocialLink social={SocialEnum.GITHUB} className="social" />
      </footer>
    </div>
  );
}
