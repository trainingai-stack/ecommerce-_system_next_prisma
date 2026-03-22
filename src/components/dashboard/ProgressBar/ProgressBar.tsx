import { Label, ProgressBar as AriaProgressBar } from 'react-aria-components';

import styles from './ProgressBar.module.css';

type ProgressBarProps = {
  value: number;
};

const ProgressBar: React.FC<ProgressBarProps> = ({ value }) => {
  return (
    <AriaProgressBar className={styles.wrapper} value={value}>
      {({ percentage, valueText }) => (
        <>
          <Label>{value === 100 ? 'Done' : 'Loading…'}</Label>
          <span className="value">{valueText}</span>
          <div data-field="bar" className="bar">
            <div
              data-field="fill"
              className="fill"
              style={{ width: percentage + '%' }}
            />
          </div>
        </>
      )}
    </AriaProgressBar>
  );
};

export default ProgressBar;
