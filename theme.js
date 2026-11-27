import { Platform, StyleSheet } from 'react-native';

export const colors = {
  paper: '#F8F3E9',
  surface: '#FFFCF6',
  ink: '#242A3A',
  muted: '#5C5B65',
  line: '#E5D9CA',
  wine: '#762D49',
  blush: '#F2E1E7',
  sage: '#E3EBDF',
  forest: '#35523A',
};

export const serif = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  default: 'Georgia, serif',
});

export const shared = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paper },
  column: { width: '100%', maxWidth: 680, alignSelf: 'center' },
  eyebrow: { color: colors.wine, fontSize: 12, fontWeight: '700', letterSpacing: 1.7 },
  title: { fontFamily: serif, fontSize: 34, color: colors.ink },
  muted: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 12 },
  empty: { textAlign: 'center', padding: 28, color: colors.muted, fontSize: 15 },
  button: {
    backgroundColor: colors.wine,
    borderRadius: 12,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  buttonLabel: { color: '#FFFFFF', fontSize: 15, fontWeight: '700', textAlign: 'center' },
  pressed: { opacity: 0.75 },
});
