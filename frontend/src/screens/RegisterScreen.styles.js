import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#0F172A',
  },

  card: {
    width: '100%',
    maxWidth: 520,
    borderRadius: 24,
    paddingVertical: 24,
    paddingHorizontal: 16,
    backgroundColor: '#F8FAFC',
    elevation: 8,
  },

  title: {
    textAlign: 'center',
    marginBottom: 12,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  subtitle: {
    textAlign: 'center',
    marginBottom: 28,
    color: '#475569',
  },

  input: {
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
  },

  loader: {
    marginTop: 20,
  },

  button: {
    marginTop: 20,
    borderRadius: 12,
    backgroundColor: '#3B82F6',
  },

  buttonContent: {
    paddingVertical: 8,
  },
}); 