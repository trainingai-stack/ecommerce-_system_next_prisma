import { Minus, Plus } from 'lucide-react';

import styles from './QtyGroup.module.css';

type QtyGroupProps = {
  qty: number;
  setQty: React.Dispatch<React.SetStateAction<number>>;
  countInStock: number;
  position?: 'widget' | 'default';
};

const QtyGroup: React.FC<QtyGroupProps> = ({
  qty,
  setQty,
  countInStock,
  position = 'default'
}) => {
  const handleMinus = () => {
    if (qty > 1) {
      setQty(qty - 1);
    }
  };

  const handlePlus = () => {
    if (qty < countInStock) {
      setQty(qty + 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 1;
    if (value >= 1 && value <= countInStock) {
      setQty(value);
    }
  };

  return (
    <div className={styles.wrapper} data-position={position}>
      <button
        className="button"
        data-size="small"
        disabled={qty <= 1}
        onClick={handleMinus}
      >
        <Minus />
        <span className="visually-hidden">Minus One</span>
      </button>
      <input type="text" name="qty" value={qty} onChange={handleInputChange} />
      <button
        className="button"
        data-size="small"
        disabled={qty >= countInStock}
        onClick={handlePlus}
      >
        <Plus />
        <span className="visually-hidden">Plus One</span>
      </button>
    </div>
  );
};

export default QtyGroup;
