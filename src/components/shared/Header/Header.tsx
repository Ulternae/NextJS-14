import Link from "next/link";
import styles from './Header.module.sass';
import { cookies } from "next/headers";

const Header = () => {
  const cookiesStore = cookies();
  const token = cookiesStore.get("accessToken")?.value
  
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
          <li className={styles.header__item}>
            <Link href="/test" className={styles.header__link}>
              Test
            </Link>
          </li>
        </ul>
        {token && (
          <p>Welcome</p>
        )}
        {!token && (
          <Link href="/login" className={styles.header__link}>
            Login
          </Link>
        )}
      </nav>
    </div>
  )
}

export { Header };