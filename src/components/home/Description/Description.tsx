"use client"
import Image from "next/image";
import classNames from "classnames/bind";
import { useState } from "react";
import styles from './Description.module.css';

const PLACEHOLDER_IMAGE = "data:image/jpeg;base64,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";

const Description = () => {
  const [hasBorder, setBorder] = useState(false)

  const handleBorder = () => setBorder((prev) => !prev);

  const cx = classNames.bind(styles);
  const buttonStyles = cx('button', {
    'withBorder': hasBorder,
  })

  return (
    <section className="flex flex-col lg:flex-row items-center justify-between gap-8 py-16 px-4 max-w-6xl mx-auto bg-purple-100">
      <button
        type="button"
        onClick={handleBorder}
        className={buttonStyles}
      >
        <div className={cx('imageContainer')}>
          <Image
            src="/images/description.jpeg"
            alt="products marketplace"
            fill
            className={cx('image')}
            priority={false}
            quality={100}
            placeholder="blur"
            blurDataURL={PLACEHOLDER_IMAGE}
          />
        </div>
      </button>
      <div className="lg:w-1/2 text-center lg:text-left space-y-4">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">Welcome to our store</h2>
        <p className="text-lg text-gray-600 leading-relaxed">Find the best products here.</p>
      </div>
    </section>
  )
}

export { Description };