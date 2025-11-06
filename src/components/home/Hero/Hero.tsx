import styles from "./Hero.module.css"

const Hero = () => {
  console.log(styles);

  return (
    <section className={styles.hero}>
      <div className={styles.hero__container}>
        <h1 className={styles.hero__title}>
          Discover Amazing Products
        </h1>
        <p className={styles.hero__subtitle}>
          Find the perfect items for your lifestyle with unbeatable prices
        </p>
        <div className={styles.hero__buttons}>
          <button className={`${styles.hero__button} ${styles['hero__button--primary']}`}>
            Shop Now
          </button>
          <button className={`${styles.hero__button} ${styles['hero__button--secondary']}`}>
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}

export { Hero };