import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  middleSection: {
    backgroundColor: '#F1F5F9',
    width: '90%',
    maxWidth: 380,
    borderRadius: 20,
    paddingVertical: 70,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 15 },
    shadowOpacity: 0.25,
    shadowRadius: 25,
    elevation: 15,
  },
  title: {
    fontSize: 52,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 18,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 19,
    color: '#334155',
    marginVertical: 8,
    fontWeight: '500',
  },
  header: {
    backgroundColor: '#2544AD',
    paddingVertical: 40,
    alignItems: 'center',
    marginHorizontal: 10,
    marginTop: 10,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerLink: {
    color: "#CBD5E1",
    fontSize: 14,
    fontWeight: "600",
  },
  loading: {
    marginTop: 40,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  sectionTitle: {
    color: '#555',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
    letterSpacing: 1,
    marginTop: 24,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 28,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: '#2544AD',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    elevation: 3,
  },
  quickActionEmoji: {
    fontSize: 24,
  },
  quickActionText: {
    color: '#fff',
    fontWeight: '700',
    marginTop: 6,
    fontSize: 11,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  seeAllText: {
    color: '#2544AD',
    fontSize: 13,
    fontWeight: '600',
  },
  emptyText: {
    color: '#94A3B8',
    fontSize: 14,
    marginBottom: 28,
  },
  notebooksScroll: {
    marginBottom: 28,
  },
  notebookCard: {
    backgroundColor: '#E9F0F8',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    width: 140,
    elevation: 2,
  },
  notebookEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  notebookTitle: {
    color: '#1E2937',
    fontWeight: '700',
    fontSize: 14,
  },
  notebookDescription: {
    color: '#555',
    fontSize: 12,
    marginTop: 4,
  },
  actionButtonsGroup: {
    flexDirection: 'row',
    gap: 12,
  },
  deleteText: {
    color: '#EF4444',
    fontSize: 13,
    fontWeight: '600',
  },
  noteCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    elevation: 2,
  },
  noteCardDefault: {
    backgroundColor: '#E9F0F8',
    borderWidth: 0,
  },
  noteCardSelected: {
    backgroundColor: '#2544AD',
    borderWidth: 1,
    borderColor: '#2544AD',
  },
  noteTitle: {
    fontWeight: '700',
    fontSize: 15,
  },
  noteContent: {
    fontSize: 13,
    marginTop: 4,
  },
  fixedButtonContainer: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
  },
  fixedButton: {
    backgroundColor: '#2544AD',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    elevation: 4,
  },
  fixedButtonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
  },
});