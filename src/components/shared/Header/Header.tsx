import Link from "next/link";
import styles from './Header.module.sass';
import { cookies } from "next/headers";
import { validateAccessToken } from "app/utils/auth/validateAccessToken";

const Header = async () => {
  const customer = await validateAccessToken()

  console.log({ customer });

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
        {customer?.firstName && (
          <p>Welcome {customer?.firstName }</p>
        )}
        {!customer && (
          <Link href="/login" className={styles.header__link}>
            Login
          </Link>
        )}
      </nav>
    </div>
  )
}

export { Header };