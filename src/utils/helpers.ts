import { ORDER_STATUS } from './constants';

const validateOrderStatus = (status: string) => {
  const validStatuses = ORDER_STATUS.map(({ value }) => value);

  return validStatuses.includes(status);
};

const getStatusLabel = (status: string) => {
  const validStatus = validateOrderStatus(status);

  if (!validStatus) {
    return null;
  }

  return ORDER_STATUS.filter(({ value }) => value === status)[0].label;
};

export { validateOrderStatus, getStatusLabel };
