import { Children, ReactNode } from "react";
import styles from "./Navbar.module.css";
import StarSeparator from "../svgs/StarSeparator";

interface NavBarProps {
  children?: ReactNode | ReactNode[];
}

export default function NavBar({ children }: NavBarProps) {
  const length = Children.count(children);
  return (
    <div className={styles.navwrap}>
      <nav className={styles.navbar}>
        {Children.map(children, (child: ReactNode, index: number) => {
          const useSeparator = index < length - 1;
          return (
            <>
              <div className={styles.navLink}>{child}</div>
              {useSeparator && <StarSeparator className={styles.separator} />}
            </>
          );
        })}
      </nav>
    </div>
  );
}
