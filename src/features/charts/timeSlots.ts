export const SLOTS_PER_DAY = 48;
export const HOURS_PER_DAY = 24;
export const SLOT_MINUTES = 30;

export const formatSlotLabel = (slotIndex: number): string => {
  const totalMinutes = slotIndex * SLOT_MINUTES;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
};

export const formatHourLabel = (hour: number): string => `${String(hour).padStart(2, '0')}:00`;

export const SLOT_LABEL_STOPS = [0, 12, 24, 36, 47] as const;
export const HOUR_LABEL_STOPS = [0, 6, 12, 18, 23] as const;
