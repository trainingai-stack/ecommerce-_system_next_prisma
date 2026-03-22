'use client';

import { ZoomIn } from 'lucide-react';
import Image from 'next/image';
import { Dialog } from 'radix-ui';
import { useState } from 'react';

import styles from './Gallery.module.css';
import Lightbox from '../Lightbox';

type GalleryProps = {
  images: string[];
};

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  const [featuredImage, setFeaturedImage] = useState(images[0]);
  console.log(images);

  return (
    <Dialog.Root>
      <div className={styles.wrapper}>
        <figure>
          <Image
            src={`/products/${featuredImage}`}
            alt=""
            width={320}
            height={240}
            style={{
              width: '320px',
              height: '240px'
            }}
          />
          <Dialog.Trigger asChild>
            <button className={styles.overlay}>
              <ZoomIn width={64} height={64} />
            </button>
          </Dialog.Trigger>
        </figure>
        <div className={`cluster ${styles.grid}`}>
          {images.map((img) => (
            <button
              key={img}
              aria-current={img === featuredImage ? 'true' : 'false'}
              onClick={() => setFeaturedImage(img)}
            >
              <Image src={`/products/${img}`} alt="" width={100} height={75} />
            </button>
          ))}
        </div>
      </div>

      <Lightbox title="Product Images" images={images} />
    </Dialog.Root>
  );
};

export default Gallery;
