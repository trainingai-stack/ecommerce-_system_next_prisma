import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Image from 'next/image';
import { Dialog } from 'radix-ui';
import { useState } from 'react';

import styles from './Lightbox.module.css';

type LightboxProps = {
  title: string;
  images: string[];
};

const Lightbox: React.FC<LightboxProps> = ({ title, images }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handlePrev = () => {
    if (currentImageIndex === 0) {
      setCurrentImageIndex(images.length - 1);
    } else {
      setCurrentImageIndex((prevIndex) => prevIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentImageIndex === images.length - 1) {
      setCurrentImageIndex(0);
    } else {
      setCurrentImageIndex((prevIndex) => prevIndex + 1);
    }
  };

  return (
    <Dialog.Portal>
      <Dialog.Overlay className={styles.overlay} />
      <Dialog.Content className={styles.content}>
        <Dialog.Title className="visually-hidden">{title}</Dialog.Title>
        <div className={styles.slider}>
          <Image
            src={`/products/${images[currentImageIndex]}`}
            alt=""
            width={1680}
            height={1261}
            style={{
              gridArea: 'show',
              width: 'auto',
              height: 'auto',
              objectFit: 'contain'
            }}
          />
          <button
            className="button"
            data-variant="ghost"
            data-size="small"
            style={{ gridArea: 'prev' }}
            onClick={handlePrev}
          >
            <span className="visually-hidden">Prev Image</span>
            <ChevronLeft width={64} height={64} />
          </button>
          <button
            className="button"
            data-variant="ghost"
            data-size="small"
            style={{ gridArea: 'next' }}
            onClick={handleNext}
          >
            <span className="visually-hidden">Next Image</span>
            <ChevronRight width={64} height={64} />
          </button>
        </div>
        <Dialog.Close className={styles.close} asChild>
          <button className="button" data-variant="ghost" data-size="small">
            <span className="visually-hidden">Close</span>
            <X />
          </button>
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  );
};

export default Lightbox;
