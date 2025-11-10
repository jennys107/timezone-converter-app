// styles.ts - Refined Mobile-First StyleSheet
import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    paddingTop: Platform.OS === 'ios' ? 56 : 12,
    zIndex: 1000,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    position: 'relative',
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  viewText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#A855F7',
  },
  settingsButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropdown: {
    position: 'absolute',
    top: 38,
    left: 0,
    backgroundColor: '#1E293B',
    borderRadius: 12,
    minWidth: 160,
    zIndex: 3000,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  dropdownItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  dropdownItemActive: {
    backgroundColor: '#334155',
  },
  dropdownText: {
    color: '#fff',
    fontSize: 14,
  },
  dropdownTextActive: {
    color: '#A855F7',
    fontWeight: '600',
  },
  dropdownAddItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  dropdownAddText: {
    color: '#A855F7',
    fontSize: 14,
  },
  settingsDropdown: {
    position: 'absolute',
    top: 38,
    left: 140,
    backgroundColor: '#1E293B',
    borderRadius: 12,
    minWidth: 150,
    zIndex: 3000,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  settingsText: {
    color: '#fff',
    fontSize: 14,
  },
  deleteText: {
    color: '#EF4444',
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Empty State
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    minHeight: 360,
    marginTop: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 16,
    marginBottom: 6,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 24,
  },
  emptyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#A855F7',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
  },
  emptyButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },

  // Zones Container
  zonesContainer: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  zoneCardWrapper: {
    marginBottom: 12,
    position: 'relative',
  },
  swipeActions: {
    position: 'absolute',
    right: 12,
    top: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    zIndex: 1,
  },
  deleteButton: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinButton: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#6366F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoneCard: {
    borderRadius: 18,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  zoneCardExpanded: {
    padding: 18,
  },
  zoneCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  zoneCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  zoneDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  zoneCity: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 2,
  },
  zoneOffset: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: '500',
  },
  zoneCardRight: {
    alignItems: 'flex-end',
  },
  zoneTime: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 2,
  },
  timeInput: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    minWidth: 120,
    textAlign: 'center',
  },
  zoneDate: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },

  // Date Selector
  dateSelector: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  calendarIconButton: {
    width: 44,
    height: 52,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  dateScroll: {
    flex: 1,
  },
  dateScrollContent: {
    gap: 6,
    paddingRight: 4,
  },
  dateButton: {
    width: 48,
    height: 52,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateButtonSelected: {
    backgroundColor: '#fff',
  },
  dateDayText: {
    fontSize: 10,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 2,
  },
  dateDayTextSelected: {
    color: '#1E293B',
  },
  dateDateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  dateDateTextSelected: {
    color: '#1E293B',
  },
  todayDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    marginTop: 3,
  },

  // Timeline Slider - Updated for 1-minute increments with tooltip
  timelineContainer: {
    marginTop: 16,
    height: 70,
    position: 'relative',
  },
  timelineScroll: {
    height: 70,
  },
  timelineContent: {
    paddingHorizontal: SCREEN_WIDTH / 2 - 20,
  },
  timeline: {
    height: 70,
    position: 'relative',
  },
  timelineMarkers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 24 * 60 * 2, // 2 pixels per minute for 1440 minutes in a day
  },
  timelineMarker: {
    width: 2,
    alignItems: 'center',
    position: 'relative',
  },
  timelineTick: {
    width: 1,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  timelineTickSmall: {
    width: 1,
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  timelineTickMedium: {
    width: 1,
    height: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  timelineTickLarge: {
    height: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    width: 2,
  },
  timelineLabel: {
    fontSize: 9,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 4,
    fontWeight: '500',
  },
  currentTimeIndicator: {
    position: 'absolute',
    top: -8,
    left: SCREEN_WIDTH / 2 - 20,
    width: 12,
    height: 12,
    zIndex: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  currentTimeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#EF4444',
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 8,
  },
  timeTooltip: {
    position: 'absolute',
    top: -32,
    backgroundColor: 'rgba(30, 41, 59, 0.95)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  timeTooltipText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  // Bottom Actions
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: Platform.OS === 'ios' ? 32 : 16,
    backgroundColor: 'rgba(15, 23, 42, 0.97)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  currentTimeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(99, 102, 241, 0.7)',
    paddingVertical: 12,
    borderRadius: 14,
  },
  calendarButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#6366F1',
    paddingVertical: 12,
    borderRadius: 14,
  },
  bottomButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 20,
    width: '100%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  modalClose: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalScroll: {
    maxHeight: 400,
  },

  // Search & City Options
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#334155',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 2,
    marginBottom: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
    paddingVertical: 8,
  },
  cityOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  cityOptionSelected: {
    backgroundColor: 'rgba(168, 85, 247, 0.2)',
    borderWidth: 1,
    borderColor: '#A855F7',
  },
  cityName: {
    fontSize: 15,
    color: '#fff',
    fontWeight: '600',
  },
  cityTimezone: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 2,
  },
  checkmark: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#A855F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addSelectedButton: {
    backgroundColor: '#A855F7',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  addSelectedButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },

  // Input
  input: {
    backgroundColor: '#334155',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: '#fff',
    fontSize: 15,
    marginBottom: 12,
  },

  // Modal Actions
  modalActions: {
    flexDirection: 'row',
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#334155',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  createButton: {
    flex: 1,
    backgroundColor: '#A855F7',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  createButtonDisabled: {
    opacity: 0.5,
  },
  createButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },

  // Calendar Section
  calendarSection: {
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 11,
    color: '#9CA3AF',
    marginBottom: 8,
    textTransform: 'uppercase',
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  selectedTimeBox: {
    backgroundColor: '#334155',
    borderRadius: 10,
    padding: 14,
  },
  selectedTime: {
    fontSize: 17,
    fontWeight: '600',
    color: '#fff',
  },
  selectedDate: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 4,
  },
  timeZoneList: {
    backgroundColor: '#334155',
    borderRadius: 10,
    padding: 14,
  },
  timeZoneRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 10,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  timeZoneName: {
    fontSize: 13,
    color: '#fff',
    fontWeight: '600',
  },
  timeZoneTimezone: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 2,
  },
  timeZoneTime: {
    fontSize: 13,
    color: '#A855F7',
    fontWeight: '600',
  },
  durationButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  durationButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#334155',
    alignItems: 'center',
  },
  durationButtonActive: {
    backgroundColor: '#A855F7',
  },
  durationButtonText: {
    color: '#fff',
    fontSize: 13,
  },
  durationButtonTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  calendarPrompt: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: 12,
  },
  calendarLinks: {
    gap: 10,
  },
  calendarLinkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 12,
    borderRadius: 10,
  },
  googleButton: {
    backgroundColor: '#3B82F6',
  },
  outlookButton: {
    backgroundColor: '#06B6D4',
  },
  appleButton: {
    backgroundColor: '#475569',
  },
  calendarLinkText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  calendarNote: {
    fontSize: 10,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 12,
  },

  // Full Calendar
  monthNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  monthButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },
  calendarHeader: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  calendarHeaderText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 10,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  calendarDay: {
    width: (SCREEN_WIDTH - 40 - 20 - 30) / 7,
    aspectRatio: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendarDaySelected: {
    backgroundColor: '#A855F7',
  },
  calendarDayToday: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  calendarDayText: {
    fontSize: 13,
    color: '#fff',
  },
  calendarDayTextSelected: {
    color: '#fff',
    fontWeight: 'bold',
  },
  calendarDayTextToday: {
    fontWeight: '600',
  },
});