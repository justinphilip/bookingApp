import { StyleSheet } from 'react-native';
import { colors, fonts, spacing } from '@/constants';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  header: {
    paddingHorizontal: spacing.xxxl,
    paddingTop: spacing.header.top,
    paddingBottom: spacing.header.bottom,
    backgroundColor: colors.background.primary,
    borderBottomWidth: spacing.borderWidth.thin,
    borderBottomColor: colors.border.light,
  },
  headerTitle: {
    fontSize: fonts.size.title,
    fontWeight: fonts.weight.bold,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  headerSubtitle: {
    fontSize: fonts.size.large,
    color: colors.text.placeholder,
  },
  calendarContainer: {
    flex: 1,
    paddingHorizontal: spacing.xxxl,
  },
  weekView: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: spacing.xxxl,
  },
});

