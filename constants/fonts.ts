import { responsiveFontSize, verticalScale } from '@/utils/responsive';

export const fonts = {
  size: {
    tiny: responsiveFontSize(10),
    small: responsiveFontSize(11),
    regular: responsiveFontSize(12),
    medium: responsiveFontSize(14),
    large: responsiveFontSize(16),
    xlarge: responsiveFontSize(18),
    xxlarge: responsiveFontSize(20),
    huge: responsiveFontSize(22),
    massive: responsiveFontSize(24),
    hero: responsiveFontSize(32),
    title: responsiveFontSize(28),
  },
  
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: 'bold' as const,
  },
  
  lineHeight: {
    tight: verticalScale(16),
    normal: verticalScale(20),
    relaxed: verticalScale(24),
  },
};

