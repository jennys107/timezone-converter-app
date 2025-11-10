import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
  Animated,
  PanResponder,
  Dimensions,
  StatusBar,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Plus,
  Clock,
  X,
  Pin,
  Trash2,
  Search,
  Check,
  ChevronDown,
  Settings,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Edit2,
} from 'lucide-react-native';
import { styles } from './styles';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface City {
  city: string;
  timezone: string;
}

interface TimeZone extends City {
  id: number;
  view: string;
}

interface WorkView {
  id: string;
  name: string;
}

const DEFAULT_CITIES: City[] = [
  { city: 'Shanghai', timezone: 'Asia/Shanghai' },
  { city: 'London', timezone: 'Europe/London' },
  { city: 'Tokyo', timezone: 'Asia/Tokyo' },
  { city: 'New York', timezone: 'America/New_York' },
  { city: 'Paris', timezone: 'Europe/Paris' },
  { city: 'Sydney', timezone: 'Australia/Sydney' },
  { city: 'Dubai', timezone: 'Asia/Dubai' },
  { city: 'Singapore', timezone: 'Asia/Singapore' },
  { city: 'Los Angeles', timezone: 'America/Los_Angeles' },
  { city: 'Toronto', timezone: 'America/Toronto' },
  { city: 'Mumbai', timezone: 'Asia/Kolkata' },
  { city: 'Hong Kong', timezone: 'Asia/Hong_Kong' },
  { city: 'Berlin', timezone: 'Europe/Berlin' },
  { city: 'Moscow', timezone: 'Europe/Moscow' },
  { city: 'São Paulo', timezone: 'America/Sao_Paulo' },
  { city: 'Bangkok', timezone: 'Asia/Bangkok' },
  { city: 'Istanbul', timezone: 'Europe/Istanbul' },
];

function partsForDateInZone(d: Date, timeZone: string) {
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZoneName: 'short',
  });
  const parts = fmt.formatToParts(d);
  const out: Record<string, string> = {};
  for (const p of parts) {
    if (p.type !== 'literal') out[p.type] = p.value;
  }
  return out;
}

function findUtcForWallClock(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  timeZone: string
): number | null {
  const approxUtc = Date.UTC(year, month - 1, day, hour, minute, 0);
  const step = 60 * 1000;
  const windowMs = 36 * 3600 * 1000;
  for (let t = approxUtc - windowMs; t <= approxUtc + windowMs; t += step) {
    const p = partsForDateInZone(new Date(t), timeZone);
    if (
      Number(p.year) === year &&
      Number(p.month) === month &&
      Number(p.day) === day &&
      Number(p.hour) === hour &&
      Number(p.minute) === minute
    ) {
      return t;
    }
  }
  return null;
}

function formatUtcIntoZone(utcMs: number, targetZone: string) {
  const d = new Date(utcMs);
  const parts = partsForDateInZone(d, targetZone);
  const hour = Number(parts.hour);
  const minute = Number(parts.minute);
  const y = Number(parts.year);
  const mo = Number(parts.month);
  const day = Number(parts.day);
  
  return {
    hour,
    minute,
    tzName: parts.timeZoneName || '',
    date: new Date(y, mo - 1, day),
    dateString: `${parts.day}/${parts.month}/${parts.year}`,
  };
}

function offsetMinutesForZone(timeZone: string, atDate: Date = new Date()) {
  const p = partsForDateInZone(atDate, timeZone);
  const asIfUtc = Date.UTC(
    Number(p.year),
    Number(p.month) - 1,
    Number(p.day),
    Number(p.hour),
    Number(p.minute),
    Number(p.second)
  );
  return Math.round((asIfUtc - atDate.getTime()) / (60 * 1000));
}

function gmtStringFromOffset(mins: number) {
  const sign = mins >= 0 ? '+' : '-';
  const abs = Math.abs(mins);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return `GMT${sign}${String(h).padStart(2, '0')}${m ? `:${String(m).padStart(2, '0')}` : ''}`;
}

function getDatesInRange(startDate: Date, days: number) {
  const dates = [];
  for (let i = 0; i < days; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    dates.push(date);
  }
  return dates;
}

export default function App() {
  const [timeZones, setTimeZones] = useState<TimeZone[]>([]);
  const [mainZoneId, setMainZoneId] = useState<number | null>(null);
  const [masterUtc, setMasterUtc] = useState<number>(Date.now());
  const [isFollowingRealtime, setIsFollowingRealtime] = useState<boolean>(true);
  const [displayUtc, setDisplayUtc] = useState<number>(Date.now());

  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [swipedCard, setSwipedCard] = useState<number | null>(null);
  const [showAddZone, setShowAddZone] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCities, setSelectedCities] = useState<City[]>([]);
  
  const [workViews, setWorkViews] = useState<WorkView[]>([
    { id: '1', name: 'Work View' },
    { id: '2', name: 'Travel' },
    { id: '3', name: 'Clients' },
  ]);
  const [currentView, setCurrentView] = useState<WorkView>(workViews[0]);
  const [showViewDropdown, setShowViewDropdown] = useState(false);
  const [showSettingsDropdown, setShowSettingsDropdown] = useState(false);
  const [showAddViewModal, setShowAddViewModal] = useState(false);
  const [newViewName, setNewViewName] = useState('');
  const [showRenameModal, setShowRenameModal] = useState(false);
  const [renameValue, setRenameValue] = useState('');

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [showFullCalendar, setShowFullCalendar] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(new Date());

  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [meetingTitle, setMeetingTitle] = useState('');
  const [meetingDuration, setMeetingDuration] = useState(30);

  const [editingTimeZoneId, setEditingTimeZoneId] = useState<number | null>(null);
  const [timeInputValue, setTimeInputValue] = useState('');

  const timelineScrollRef = useRef<ScrollView>(null);
  const swipeAnims = useRef<{ [key: number]: Animated.Value }>({}).current;
  const isScrolling = useRef(false);
  const shouldSyncScroll = useRef(false);

  const filteredZones = timeZones.filter((z) => z.view === currentView.name);
  const mainZone = filteredZones.find((z) => z.id === mainZoneId) || filteredZones[0];
  const sortedZones = mainZone
    ? [mainZone, ...filteredZones.filter((z) => z.id !== mainZone.id)]
    : filteredZones;

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isFollowingRealtime) {
      interval = setInterval(() => {
        const now = Date.now();
        setMasterUtc(now);
        setDisplayUtc(now);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isFollowingRealtime]);

  useEffect(() => {
    if (isFollowingRealtime) {
      const now = new Date(displayUtc);
      setSelectedDate(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
    }
  }, [displayUtc, isFollowingRealtime]);

  useEffect(() => {
    if (expandedCard !== null && mainZone && timelineScrollRef.current) {
      const mainTime = formatUtcIntoZone(displayUtc, mainZone.timezone);
      const minutes = mainTime.hour * 60 + mainTime.minute;
      const scrollPosition = minutes * 2 - (SCREEN_WIDTH / 2 - 20);
      
      if (shouldSyncScroll.current || isFollowingRealtime) {
        timelineScrollRef.current.scrollTo({ x: scrollPosition, animated: false });
        shouldSyncScroll.current = false;
      }
    }
  }, [expandedCard, mainZone, isFollowingRealtime]);

  const handleTimelineScroll = (event: any) => {
    if (!mainZone) return;
    
    const scrollX = event.nativeEvent.contentOffset.x;
    const centerPosition = scrollX + (SCREEN_WIDTH / 2 - 20);
    const totalMinutes = Math.round(centerPosition / 2);
    const minutesInDay = totalMinutes % (24 * 60);
    const hour = Math.floor(minutesInDay / 60);
    const minute = minutesInDay % 60;
    
    const y = selectedDate.getFullYear();
    const mo = selectedDate.getMonth() + 1;
    const d = selectedDate.getDate();
    
    const found = findUtcForWallClock(y, mo, d, hour, minute, mainZone.timezone);
    
    if (found !== null) {
      setDisplayUtc(found);
      setMasterUtc(found);
    }
  };

  const handleScrollBeginDrag = () => {
    isScrolling.current = true;
    setIsFollowingRealtime(false);
  };

  const handleMomentumScrollEnd = (event: any) => {
    if (!mainZone) return;
    
    const scrollX = event.nativeEvent.contentOffset.x;
    const centerPosition = scrollX + (SCREEN_WIDTH / 2 - 20);
    const totalMinutes = Math.round(centerPosition / 2);
    
    const scrollPosition = totalMinutes * 2 - (SCREEN_WIDTH / 2 - 20);
    
    timelineScrollRef.current?.scrollTo({ x: scrollPosition, animated: true });
    
    const minutesInDay = totalMinutes % (24 * 60);
    const hour = Math.floor(minutesInDay / 60);
    const minute = minutesInDay % 60;
    
    const y = selectedDate.getFullYear();
    const mo = selectedDate.getMonth() + 1;
    const d = selectedDate.getDate();
    
    const found = findUtcForWallClock(y, mo, d, hour, minute, mainZone.timezone);
    
    if (found !== null) {
      setDisplayUtc(found);
      setMasterUtc(found);
    }
    
    setTimeout(() => {
      isScrolling.current = false;
    }, 100);
  };

  const zoneDisplayFor = (zone: TimeZone) => {
    const res = formatUtcIntoZone(displayUtc, zone.timezone);
    const tzAbbrev = res.tzName || gmtStringFromOffset(offsetMinutesForZone(zone.timezone, new Date(displayUtc)));
    return { ...res, tzAbbrev };
  };

  const addZones = () => {
    const newZones: TimeZone[] = selectedCities.map((c) => ({
      id: Date.now() + Math.random(),
      ...c,
      view: currentView.name,
    }));
    setTimeZones((prev) => [...prev, ...newZones]);
    if (!mainZoneId && newZones.length) setMainZoneId(newZones[0].id);
    setSelectedCities([]);
    setSearchQuery('');
    setShowAddZone(false);
  };

  const removeZone = (id: number) => {
    setTimeZones((prev) => prev.filter((z) => z.id !== id));
    if (mainZoneId === id) {
      const remaining = filteredZones.filter((z) => z.id !== id);
      setMainZoneId(remaining.length > 0 ? remaining[0].id : null);
    }
    setSwipedCard(null);
  };

  const pinZone = (id: number) => {
    const swipeAnim = getSwipeAnim(id);
    Animated.spring(swipeAnim, { 
      toValue: 0, 
      useNativeDriver: true,
      tension: 100,
      friction: 10
    }).start();
    
    setSwipedCard(null);
    setMainZoneId(id);
  };

  const resetToNow = () => {
    setIsFollowingRealtime(true);
    const now = Date.now();
    setMasterUtc(now);
    setDisplayUtc(now);
    setSelectedDate(new Date());
    shouldSyncScroll.current = true;
  };

  const toggleCity = (c: City) => {
    setSelectedCities((prev) =>
      prev.some((x) => x.city === c.city)
        ? prev.filter((x) => x.city !== c.city)
        : [...prev, c]
    );
  };

  const getFilteredCities = () =>
    !searchQuery.trim()
      ? DEFAULT_CITIES
      : DEFAULT_CITIES.filter(
          (c) =>
            c.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.timezone.toLowerCase().includes(searchQuery.toLowerCase())
        );

  const addWorkView = () => {
    if (!newViewName.trim()) return;
    const newView: WorkView = {
      id: Date.now().toString(),
      name: newViewName.trim(),
    };
    setWorkViews((prev) => [...prev, newView]);
    setCurrentView(newView);
    setNewViewName('');
    setShowAddViewModal(false);
  };

  const deleteCurrentView = () => {
    if (workViews.length <= 1) return;
    const remainingViews = workViews.filter((v) => v.id !== currentView.id);
    setWorkViews(remainingViews);
    setCurrentView(remainingViews[0]);
    setShowSettingsDropdown(false);
  };

  const renameCurrentView = () => {
    if (!renameValue.trim()) return;
    setWorkViews((prev) =>
      prev.map((v) => (v.id === currentView.id ? { ...v, name: renameValue.trim() } : v))
    );
    setCurrentView({ ...currentView, name: renameValue.trim() });
    setRenameValue('');
    setShowRenameModal(false);
  };

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setShowFullCalendar(false);
    
    if (!mainZone) return;
    
    const currentTime = formatUtcIntoZone(displayUtc, mainZone.timezone);
    const y = date.getFullYear();
    const mo = date.getMonth() + 1;
    const d = date.getDate();
    const hour = currentTime.hour;
    const minute = currentTime.minute;
    
    const found = findUtcForWallClock(y, mo, d, hour, minute, mainZone.timezone);
    if (found) {
      setMasterUtc(found);
      setDisplayUtc(found);
      setIsFollowingRealtime(false);
      shouldSyncScroll.current = true;
    }
  };

  const handleTimeClick = (zoneId: number) => {
    const zone = sortedZones.find(z => z.id === zoneId);
    if (!zone) return;
    
    const { hour, minute } = zoneDisplayFor(zone);
    setTimeInputValue(`${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`);
    setEditingTimeZoneId(zoneId);
  };

  const handleTimeInputSubmit = () => {
    if (!editingTimeZoneId) return;
    
    const zone = sortedZones.find(z => z.id === editingTimeZoneId);
    if (!zone) return;
    
    const input = timeInputValue.trim();
    let hour = 0;
    let minute = 0;
    
    const time24Regex = /^(\d{1,2}):(\d{2})$/;
    const time12Regex = /^(\d{1,2}):(\d{2})\s*(am|pm)$/i;
    const time24NoColonRegex = /^(\d{3,4})$/;
    
    let match = input.match(time24Regex);
    if (match) {
      hour = parseInt(match[1]);
      minute = parseInt(match[2]);
    } else {
      match = input.match(time12Regex);
      if (match) {
        hour = parseInt(match[1]);
        minute = parseInt(match[2]);
        const period = match[3].toLowerCase();
        
        if (period === 'pm' && hour !== 12) {
          hour += 12;
        } else if (period === 'am' && hour === 12) {
          hour = 0;
        }
      } else {
        match = input.match(time24NoColonRegex);
        if (match) {
          const timeStr = match[1].padStart(4, '0');
          hour = parseInt(timeStr.substring(0, 2));
          minute = parseInt(timeStr.substring(2, 4));
        }
      }
    }
    
    if (hour < 0 || hour > 23 || minute < 0 || minute > 59) {
      setEditingTimeZoneId(null);
      setTimeInputValue('');
      return;
    }
    
    const y = selectedDate.getFullYear();
    const mo = selectedDate.getMonth() + 1;
    const d = selectedDate.getDate();
    
    const found = findUtcForWallClock(y, mo, d, hour, minute, zone.timezone);
    if (found !== null) {
      setDisplayUtc(found);
      setMasterUtc(found);
      setIsFollowingRealtime(false);
      shouldSyncScroll.current = true;
    }
    
    setEditingTimeZoneId(null);
    setTimeInputValue('');
  };

  const getSwipeAnim = (id: number) => {
    if (!swipeAnims[id]) {
      swipeAnims[id] = new Animated.Value(0);
    }
    return swipeAnims[id];
  };

  const createPanResponder = (id: number) =>
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 5,
      onPanResponderGrant: () => {
        if (expandedCard === id) {
          setExpandedCard(null);
        }
      },
      onPanResponderMove: (_, g) => {
        if (g.dx < 0 && g.dx > -180) {
          const anim = getSwipeAnim(id);
          anim.setValue(g.dx);
        }
      },
      onPanResponderRelease: (_, g) => {
        const anim = getSwipeAnim(id);
        if (g.dx < -70) {
          Animated.spring(anim, { 
            toValue: -100, 
            useNativeDriver: true,
            tension: 100,
            friction: 10
          }).start();
          setSwipedCard(id);
        } else {
          Animated.spring(anim, { 
            toValue: 0, 
            useNativeDriver: true,
            tension: 100,
            friction: 10
          }).start();
          setSwipedCard(null);
        }
      },
    });

  const displayTime = (h: number, m: number) => {
    const ampm = h >= 12 ? 'pm' : 'am';
    const hh = h % 12 || 12;
    return `${hh}:${String(m).padStart(2, '0')} ${ampm}`;
  };

  const formatDateShort = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const formatDateMedium = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const formatDateLong = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  const generateCalendarDays = (month: Date) => {
    const year = month.getFullYear();
    const monthIndex = month.getMonth();
    const firstDay = new Date(year, monthIndex, 1);
    const lastDay = new Date(year, monthIndex + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, monthIndex, i));
    }
    return days;
  };

  const isSameDay = (d1: Date, d2: Date) => {
    return d1.getFullYear() === d2.getFullYear() &&
           d1.getMonth() === d2.getMonth() &&
           d1.getDate() === d2.getDate();
  };

  const generateCalendarUrl = (platform: 'google' | 'outlook' | 'apple') => {
    const startTime = new Date(displayUtc);
    const endTime = new Date(displayUtc + meetingDuration * 60 * 1000);
    
    const formatDateTime = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const title = meetingTitle || 'Meeting';
    const start = formatDateTime(startTime);
    const end = formatDateTime(endTime);

    if (platform === 'google') {
      return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${end}`;
    } else if (platform === 'outlook') {
      return `https://outlook.live.com/calendar/0/deeplink/compose?subject=${encodeURIComponent(title)}&startdt=${startTime.toISOString()}&enddt=${endTime.toISOString()}`;
    }
    return '';
  };

  const getTimeGradient = (hour: number): [string, string] => {
    if (hour < 6) return ['#1E293B', '#0F172A'];
    if (hour < 12) return ['#F59E0B', '#EF4444'];
    if (hour < 18) return ['#3B82F6', '#8B5CF6'];
    if (hour < 22) return ['#6366F1', '#4C1D95'];
    return ['#1E293B', '#0F172A'];
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0F172A', '#1E293B']} style={styles.gradient}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <TouchableOpacity 
                onPress={() => setShowViewDropdown(!showViewDropdown)} 
                style={styles.viewButton}
              >
                <Text style={styles.viewText}>{currentView.name}</Text>
                <ChevronDown size={14} color="#A855F7" />
              </TouchableOpacity>
              
              <TouchableOpacity 
                onPress={() => setShowSettingsDropdown(!showSettingsDropdown)}
                style={styles.settingsButton}
              >
                <Settings size={16} color="#fff" />
              </TouchableOpacity>

              {showViewDropdown && (
                <View style={styles.dropdown}>
                  {workViews.map((view) => (
                    <TouchableOpacity
                      key={view.id}
                      onPress={() => {
                        setCurrentView(view);
                        setShowViewDropdown(false);
                      }}
                      style={[
                        styles.dropdownItem,
                        view.id === currentView.id && styles.dropdownItemActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dropdownText,
                          view.id === currentView.id && styles.dropdownTextActive,
                        ]}
                      >
                        {view.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                  <TouchableOpacity
                    onPress={() => {
                      setShowViewDropdown(false);
                      setShowAddViewModal(true);
                    }}
                    style={styles.dropdownAddItem}
                  >
                    <Plus size={14} color="#A855F7" />
                    <Text style={styles.dropdownAddText}>Add New View</Text>
                  </TouchableOpacity>
                </View>
              )}

              {showSettingsDropdown && (
                <View style={styles.settingsDropdown}>
                  <TouchableOpacity
                    onPress={() => {
                      setRenameValue(currentView.name);
                      setShowSettingsDropdown(false);
                      setShowRenameModal(true);
                    }}
                    style={styles.settingsItem}
                  >
                    <Edit2 size={14} color="#fff" />
                    <Text style={styles.settingsText}>Rename View</Text>
                  </TouchableOpacity>
                  {workViews.length > 1 && (
                    <TouchableOpacity
                      onPress={deleteCurrentView}
                      style={styles.settingsItem}
                    >
                      <Trash2 size={14} color="#EF4444" />
                      <Text style={[styles.settingsText, styles.deleteText]}>Delete View</Text>
                    </TouchableOpacity>
                  )}
                </View>
              )}
            </View>

            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TouchableOpacity onPress={() => setShowAddZone(true)} style={styles.addButton}>
                <Plus size={18} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity onPress={resetToNow} style={styles.addButton}>
                <Clock size={16} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          {sortedZones.length === 0 ? (
            <View style={styles.emptyState}>
              <Clock size={40} color="rgba(255,255,255,0.3)" />
              <Text style={styles.emptyTitle}>No Time Zones Yet</Text>
              <Text style={styles.emptyDescription}>Add your first time zone to {currentView.name}</Text>
              <TouchableOpacity onPress={() => setShowAddZone(true)} style={styles.emptyButton}>
                <Plus size={16} color="#fff" />
                <Text style={styles.emptyButtonText}>Add Zone</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.zonesContainer}>
              {sortedZones.map((zone) => {
                const isMain = zone.id === mainZoneId;
                const isExpanded = expandedCard === zone.id;
                const { hour, minute, tzAbbrev, date, dateString } = zoneDisplayFor(zone);
                const pan = createPanResponder(zone.id);
                const gradient = getTimeGradient(hour);
                const swipeAnim = getSwipeAnim(zone.id);
                const isEditingTime = editingTimeZoneId === zone.id;

                return (
                  <View key={zone.id} style={styles.zoneCardWrapper}>
                    <Animated.View
                      {...pan.panHandlers}
                      style={{ transform: [{ translateX: swipeAnim }] }}
                    >
                      <TouchableOpacity
                        onPress={() => {
                          if (swipedCard !== zone.id) {
                            setExpandedCard(isExpanded ? null : zone.id);
                          } else {
                            Animated.spring(swipeAnim, { 
                              toValue: 0, 
                              useNativeDriver: true,
                              tension: 100,
                              friction: 10
                            }).start();
                            setSwipedCard(null);
                          }
                        }}
                        activeOpacity={0.9}
                      >
                        <LinearGradient
                          colors={gradient}
                          style={[styles.zoneCard, isExpanded && styles.zoneCardExpanded]}
                        >
                          <View style={styles.zoneCardHeader}>
                            <View style={styles.zoneCardLeft}>
                              {isMain ? (
                                <Pin size={14} color="#fff" />
                              ) : (
                                <View style={styles.zoneDot} />
                              )}
                              <View>
                                <Text style={styles.zoneCity}>{zone.city}</Text>
                                <Text style={styles.zoneOffset}>{tzAbbrev}</Text>
                              </View>
                            </View>
                            <View style={styles.zoneCardRight}>
                              {isEditingTime ? (
                                <TextInput
                                  value={timeInputValue}
                                  onChangeText={setTimeInputValue}
                                  onSubmitEditing={handleTimeInputSubmit}
                                  onBlur={handleTimeInputSubmit}
                                  placeholder="HH:MM or HHMM"
                                  placeholderTextColor="rgba(255,255,255,0.5)"
                                  style={styles.timeInput}
                                  keyboardType="default"
                                  autoFocus
                                  selectTextOnFocus
                                />
                              ) : (
                                <TouchableOpacity onPress={() => handleTimeClick(zone.id)}>
                                  <Text style={styles.zoneTime}>{displayTime(hour, minute)}</Text>
                                </TouchableOpacity>
                              )}
                              <Text style={styles.zoneDate}>{formatDateMedium(date)}</Text>
                            </View>
                          </View>

                          {isExpanded && (
                            <>
                              <View style={styles.dateSelector}>
                                <TouchableOpacity
                                  onPress={() => setShowFullCalendar(true)}
                                  style={styles.calendarIconButton}
                                >
                                  <CalendarIcon size={18} color="#fff" />
                                </TouchableOpacity>
                                
                                <ScrollView
                                  horizontal
                                  showsHorizontalScrollIndicator={false}
                                  contentContainerStyle={styles.dateScrollContent}
                                  style={styles.dateScroll}
                                >
                                  {getDatesInRange(
                                    new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
                                    29
                                  ).map((date, idx) => {
                                    const isSelected = isSameDay(date, selectedDate);
                                    const isToday = isSameDay(date, new Date());
                                    return (
                                      <TouchableOpacity
                                        key={idx}
                                        onPress={() => handleDateSelect(date)}
                                        style={[
                                          styles.dateButton,
                                          isSelected && styles.dateButtonSelected,
                                        ]}
                                      >
                                        <Text
                                          style={[
                                            styles.dateDayText,
                                            isSelected && styles.dateDayTextSelected,
                                          ]}
                                        >
                                          {date.toLocaleDateString('en-US', { weekday: 'short' })}
                                        </Text>
                                        <Text
                                          style={[
                                            styles.dateDateText,
                                            isSelected && styles.dateDateTextSelected,
                                          ]}
                                        >
                                          {date.getDate()}
                                        </Text>
                                        {isToday && !isSelected && <View style={styles.todayDot} />}
                                      </TouchableOpacity>
                                    );
                                  })}
                                </ScrollView>
                              </View>

                              <View style={styles.timelineContainer}>
                                <View style={styles.currentTimeIndicator}>
                                  <View style={styles.currentTimeDot} />
                                  <View style={styles.timeTooltip}>
                                    <Text style={styles.timeTooltipText}>
                                      {displayTime(hour, minute)}
                                    </Text>
                                  </View>
                                </View>
                                
                                <ScrollView
                                  ref={timelineScrollRef}
                                  horizontal
                                  showsHorizontalScrollIndicator={false}
                                  onScroll={handleTimelineScroll}
                                  onScrollBeginDrag={handleScrollBeginDrag}
                                  onMomentumScrollEnd={handleMomentumScrollEnd}
                                  scrollEventThrottle={16}
                                  style={styles.timelineScroll}
                                  contentContainerStyle={styles.timelineContent}
                                  decelerationRate="fast"
                                  snapToInterval={2}
                                >
                                  <View style={styles.timeline}>
                                    <View style={styles.timelineMarkers}>
                                      {Array.from({ length: 24 * 60 + 1 }, (_, i) => {
                                        const isHour = i % 60 === 0;
                                        const is15Min = i % 15 === 0;
                                        const is5Min = i % 5 === 0;
                                        
                                        return (
                                          <View key={i} style={styles.timelineMarker}>
                                            <View style={
                                              isHour 
                                                ? styles.timelineTickLarge 
                                                : is15Min 
                                                  ? styles.timelineTickMedium 
                                                  : is5Min
                                                    ? styles.timelineTickSmall
                                                    : styles.timelineTick
                                            } />
                                            {isHour && (
                                              <Text style={styles.timelineLabel}>
                                                {i === 0 ? '12am' : i === 12 * 60 ? '12pm' : i < 12 * 60 ? `${i / 60}am` : `${(i / 60) - 12}pm`}
                                              </Text>
                                            )}
                                          </View>
                                        );
                                      })}
                                    </View>
                                  </View>
                                </ScrollView>
                              </View>
                            </>
                          )}
                        </LinearGradient>
                      </TouchableOpacity>
                    </Animated.View>
                    
                    {swipedCard === zone.id && (
                      <View style={styles.swipeActions}>
                        {!isMain && (
                          <TouchableOpacity onPress={() => pinZone(zone.id)} style={styles.pinButton}>
                            <Pin size={16} color="#fff" />
                          </TouchableOpacity>
                        )}
                        <TouchableOpacity onPress={() => removeZone(zone.id)} style={styles.deleteButton}>
                          <Trash2 size={16} color="#fff" />
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          )}
        </ScrollView>

        {sortedZones.length > 0 && (
          <View style={styles.bottomActions}>
            <TouchableOpacity onPress={resetToNow} style={styles.currentTimeButton}>
              <Clock size={16} color="#fff" />
              <Text style={styles.bottomButtonText}>Now</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowCalendarModal(true)} style={styles.calendarButton}>
              <CalendarIcon size={16} color="#fff" />
              <Text style={styles.bottomButtonText}>Add to Calendar</Text>
            </TouchableOpacity>
          </View>
        )}

        <Modal visible={showAddZone} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Add Time Zones</Text>
                <TouchableOpacity onPress={() => setShowAddZone(false)} style={styles.modalClose}>
                  <X size={16} color="#fff" />
                </TouchableOpacity>
              </View>
              <View style={styles.searchContainer}>
                <Search size={16} color="#9CA3AF" />
                <TextInput
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholder="Search city or timezone..."
                  placeholderTextColor="#9CA3AF"
                  style={styles.searchInput}
                />
              </View>
              <ScrollView style={styles.modalScroll}>
                {getFilteredCities().map((city) => {
                  const isSelected = selectedCities.some((c) => c.city === city.city);
                  return (
                    <TouchableOpacity
                      key={city.city}
                      onPress={() => toggleCity(city)}
                      style={[styles.cityOption, isSelected && styles.cityOptionSelected]}
                    >
                      <View>
                        <Text style={styles.cityName}>{city.city}</Text>
                        <Text style={styles.cityTimezone}>{city.timezone}</Text>
                      </View>
                      {isSelected && (
                        <View style={styles.checkmark}>
                          <Check size={14} color="#fff" />
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
              {selectedCities.length > 0 && (
                <TouchableOpacity onPress={addZones} style={styles.addSelectedButton}>
                  <Text style={styles.addSelectedButtonText}>
                    Add {selectedCities.length} {selectedCities.length === 1 ? 'Zone' : 'Zones'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </Modal>

        <Modal visible={showAddViewModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>New View</Text>
                <TouchableOpacity onPress={() => setShowAddViewModal(false)} style={styles.modalClose}>
                  <X size={16} color="#fff" />
                </TouchableOpacity>
              </View>
              <TextInput
                value={newViewName}
                onChangeText={setNewViewName}
                placeholder="Enter view name..."
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                autoFocus
              />
              <View style={styles.modalActions}>
                <TouchableOpacity onPress={() => setShowAddViewModal(false)} style={styles.cancelButton}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={addWorkView}
                  style={[styles.createButton, !newViewName.trim() && styles.createButtonDisabled]}
                  disabled={!newViewName.trim()}
                >
                  <Text style={styles.createButtonText}>Create</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        <Modal visible={showRenameModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Rename View</Text>
                <TouchableOpacity onPress={() => setShowRenameModal(false)} style={styles.modalClose}>
                  <X size={16} color="#fff" />
                </TouchableOpacity>
              </View>
              <TextInput
                value={renameValue}
                onChangeText={setRenameValue}
                placeholder="Enter new name..."
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                autoFocus
              />
              <View style={styles.modalActions}>
                <TouchableOpacity onPress={() => setShowRenameModal(false)} style={styles.cancelButton}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={renameCurrentView}
                  style={[styles.createButton, !renameValue.trim() && styles.createButtonDisabled]}
                  disabled={!renameValue.trim()}
                >
                  <Text style={styles.createButtonText}>Rename</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        <Modal visible={showFullCalendar} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Select Date</Text>
                <TouchableOpacity onPress={() => setShowFullCalendar(false)} style={styles.modalClose}>
                  <X size={16} color="#fff" />
                </TouchableOpacity>
              </View>
              
              <View style={styles.monthNavigation}>
                <TouchableOpacity
                  onPress={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1))}
                  style={styles.monthButton}
                >
                  <ChevronLeft size={18} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.monthText}>
                  {calendarMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </Text>
                <TouchableOpacity
                  onPress={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1))}
                  style={styles.monthButton}
                >
                  <ChevronRight size={18} color="#fff" />
                </TouchableOpacity>
              </View>

              <View style={styles.calendarHeader}>
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                  <Text key={i} style={styles.calendarHeaderText}>{day}</Text>
                ))}
              </View>

              <View style={styles.calendarGrid}>
                {generateCalendarDays(calendarMonth).map((day, i) => {
                  if (!day) {
                    return <View key={`empty-${i}`} style={styles.calendarDay} />;
                  }
                  const isSelected = isSameDay(day, selectedDate);
                  const isToday = isSameDay(day, new Date());
                  return (
                    <TouchableOpacity
                      key={i}
                      onPress={() => handleDateSelect(day)}
                      style={[
                        styles.calendarDay,
                        isSelected && styles.calendarDaySelected,
                        isToday && !isSelected && styles.calendarDayToday,
                      ]}
                    >
                      <Text
                        style={[
                          styles.calendarDayText,
                          isSelected && styles.calendarDayTextSelected,
                          isToday && !isSelected && styles.calendarDayTextToday,
                        ]}
                      >
                        {day.getDate()}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>
        </Modal>

        <Modal visible={showCalendarModal} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { maxHeight: '90%' }]}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Add to Calendar</Text>
                <TouchableOpacity onPress={() => setShowCalendarModal(false)} style={styles.modalClose}>
                  <X size={16} color="#fff" />
                </TouchableOpacity>
              </View>

              <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.calendarSection}>
                  <Text style={styles.sectionLabel}>Selected Time</Text>
                  <View style={styles.selectedTimeBox}>
                    <Text style={styles.selectedTime}>
                      {displayTime(new Date(displayUtc).getHours(), new Date(displayUtc).getMinutes())}
                    </Text>
                    <Text style={styles.selectedDate}>{formatDateLong(selectedDate)}</Text>
                  </View>
                </View>

                <View style={styles.calendarSection}>
                  <Text style={styles.sectionLabel}>Meeting Title (Optional)</Text>
                  <TextInput
                    value={meetingTitle}
                    onChangeText={setMeetingTitle}
                    placeholder="Team Meeting"
                    placeholderTextColor="#9CA3AF"
                    style={styles.input}
                  />
                </View>

                <View style={styles.calendarSection}>
                  <Text style={styles.sectionLabel}>Duration</Text>
                  <View style={styles.durationButtons}>
                    {[15, 30, 60, 120].map((duration) => (
                      <TouchableOpacity
                        key={duration}
                        onPress={() => setMeetingDuration(duration)}
                        style={[
                          styles.durationButton,
                          meetingDuration === duration && styles.durationButtonActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.durationButtonText,
                            meetingDuration === duration && styles.durationButtonTextActive,
                          ]}
                        >
                          {duration < 60 ? `${duration}m` : `${duration / 60}h`}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                {mainZone && sortedZones.length > 1 && (
                  <View style={styles.calendarSection}>
                    <Text style={styles.sectionLabel}>Time Across Zones</Text>
                    <View style={styles.timeZoneList}>
                      {sortedZones.slice(0, 4).map((zone, idx) => {
                        const { hour, minute } = zoneDisplayFor(zone);
                        const isLast = idx === Math.min(3, sortedZones.length - 1);
                        return (
                          <View key={zone.id} style={[styles.timeZoneRow, isLast && { borderBottomWidth: 0, marginBottom: 0, paddingBottom: 0 }]}>
                            <View>
                              <Text style={styles.timeZoneName}>{zone.city}</Text>
                              <Text style={styles.timeZoneTimezone}>{zone.timezone}</Text>
                            </View>
                            <Text style={styles.timeZoneTime}>{displayTime(hour, minute)}</Text>
                          </View>
                        );
                      })}
                    </View>
                  </View>
                )}

                <Text style={styles.calendarPrompt}>Add this meeting to:</Text>

                <View style={styles.calendarLinks}>
                  <TouchableOpacity
                    onPress={() => {
                      const url = generateCalendarUrl('google');
                      console.log('Google Calendar:', url);
                    }}
                    style={[styles.calendarLinkButton, styles.googleButton]}
                  >
                    <CalendarIcon size={18} color="#fff" />
                    <Text style={styles.calendarLinkText}>Google Calendar</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => {
                      const url = generateCalendarUrl('outlook');
                      console.log('Outlook Calendar:', url);
                    }}
                    style={[styles.calendarLinkButton, styles.outlookButton]}
                  >
                    <CalendarIcon size={18} color="#fff" />
                    <Text style={styles.calendarLinkText}>Outlook Calendar</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.calendarNote}>
                  Times are automatically converted with DST adjustments
                </Text>
              </ScrollView>
            </View>
          </View>
        </Modal>
      </LinearGradient>
    </View>
  );
}