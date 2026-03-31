export const colors = {
  ink: '#E5EEF8',
  textPrimary: '#0F2138',
  textSecondary: '#5A6B84',
  textMuted: '#7F90A8',
  pageTop: '#07111F',
  pageBottom: '#EAF0F8',
  card: '#F7F4EE',
  cardStrong: '#101D31',
  cardAccent: '#D7A24B',
  line: '#D8E0EA',
  lineStrong: '#26415F',
  brand: '#C88A2B',
  brandDeep: '#85531A',
  success: '#1E8A63',
  danger: '#B44F40',
  warningSoft: '#FFF2D7',
  successSoft: '#E2F6EC',
  dangerSoft: '#F9E2DD'
};

export const radii = {
  lg: 24,
  md: 18,
  sm: 12,
  pill: 999
};

export const shadows = {
  card: {
    shadowColor: '#091321',
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6
  },
  soft: {
    shadowColor: '#091321',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4
  }
} as const;
