import Link from "next/link";
import styles from './Header.module.sass';

const Header = () => {
  return (
    <div className={styles.header}>
      <nav className={styles.header__nav}>
        <ul className={styles.header__list}>
          <li className={styles.header__item}>
            <Link href="/" className={styles.header__link}>
              Home
            </Link>
          </li>
          <li className={styles.header__item}>
            <Link href="/store" className={styles.header__link}>
              Store
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export { Header };