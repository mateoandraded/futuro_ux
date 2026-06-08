// Primitives.js — shared UI building blocks (Button, Chip, Badge, Delta, Monogram,
// SearchBar, Header, AreaChart, TabBar, BottomSheet, Scroll). Maps the same
// visual language as app-ui.jsx / styles.css.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  View, Text, TextInput, Pressable, Image, ScrollView, StyleSheet,
  Animated, Dimensions, Modal, KeyboardAvoidingView, Platform,
} from 'react-native';
import { PressableScale } from './Motion';
import Reanimated, { useSharedValue, useAnimatedStyle, runOnJS } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Svg, { Path, Defs, LinearGradient as SvgLG, Stop, Line, Circle as SvgCircle } from 'react-native-svg';
import Icon from './Icon';
import { C, FONT, money } from '../theme';
import { LOGOS } from '../data';

/* ───────── Scroll ───────── */
export function Scroll({ children, pad = true, bg = C.bg, style }) {
  return (
    <ScrollView
      style={[{ flex: 1, backgroundColor: bg }, style]}
      contentContainerStyle={{ paddingHorizontal: pad ? 20 : 0, paddingBottom: 24 }}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}

/* ───────── Button ───────── */
export function FButton({ variant = 'primary', size = 'md', children, icon, block, onPress, disabled, style, textStyle }) {
  const h = size === 'sm' ? 36 : size === 'lg' ? 52 : 44;
  const fs = size === 'sm' ? 13 : size === 'lg' ? 16 : 14;
  const px = size === 'sm' ? 16 : size === 'lg' ? 24 : 20;

  let bg = C.purple, fg = '#fff', border = null;
  if (variant === 'secondary') { bg = C.surface; fg = C.navy; border = { borderWidth: 1.5, borderColor: C.g300 }; }
  if (variant === 'ghost')     { bg = 'transparent'; fg = C.purple; }
  if (variant === 'danger')    { bg = C.error; fg = '#fff'; }
  if (disabled)                { bg = C.g300; fg = C.g500; }

  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled}
      style={[{
        height: h, paddingHorizontal: px, borderRadius: 999,
        backgroundColor: bg, alignSelf: block ? 'stretch' : 'flex-start',
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
      }, border, style]}
    >
      {icon ? <Icon name={icon} size={size === 'sm' ? 16 : 18} color={fg} /> : null}
      <Text style={[{ fontFamily: FONT.body, fontWeight: '500', fontSize: fs, color: fg }, textStyle]}>{children}</Text>
    </PressableScale>
  );
}

/* ───────── Chip ───────── */
export function FChip({ children, selected, onPress }) {
  return (
    <PressableScale onPress={onPress} style={{
      height: 36, paddingHorizontal: 16, borderRadius: 999,
      backgroundColor: selected ? C.purple : C.g100,
      alignItems: 'center', justifyContent: 'center', flexDirection: 'row',
    }}>
      <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 13, color: selected ? '#fff' : C.g700 }}>{children}</Text>
    </PressableScale>
  );
}

/* ───────── Badge ───────── */
export function FBadge({ kind = 'pos', children }) {
  let bg = C.success100, fg = C.success;
  if (kind === 'neg')     { bg = C.error100; fg = C.error; }
  if (kind === 'flat')    { bg = C.g100; fg = C.g600; }
  if (kind === 'new')     { bg = C.purple100; fg = C.purple; }
  if (kind === 'rating')  { bg = C.navy50; fg = C.navy; }
  return (
    <View style={{ height: 22, paddingHorizontal: 8, borderRadius: 999, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: kind === 'rating' ? FONT.body : FONT.mono, fontWeight: kind === 'rating' ? '700' : '500', fontSize: kind === 'rating' ? 11 : 12, color: fg }}>{children}</Text>
    </View>
  );
}

/* ───────── Tri (crisp up/down triangle) ─────────
 * The design system renders deltas with a ▲/▼ glyph in Space Grotesk, but that
 * face's Latin subset has no geometric-triangle glyphs (digits/$/%/• are all
 * present). Drawing the marker as a tiny SVG keeps it pixel-crisp and identical
 * across iOS/Android instead of relying on per-glyph font fallback. */
export function Tri({ up, color, size = 9, style }) {
  const w = size, h = size * 0.82;
  const d = up ? `M${w / 2} 0 L${w} ${h} L0 ${h} Z` : `M0 0 L${w} 0 L${w / 2} ${h} Z`;
  return (
    <Svg width={w} height={h} style={[{ marginRight: 4 }, style]}>
      <Path d={d} fill={color} />
    </Svg>
  );
}

/* ───────── Delta ───────── */
export function Delta({ value, size = 12, withBg = false }) {
  const up = value > 0, flat = value === 0;
  const color = flat ? C.g500 : up ? C.success : C.error;
  const txt = Math.abs(value).toFixed(2) + '%';
  const inner = (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {flat ? null : <Tri up={up} color={color} size={Math.round(size * 0.78)} />}
      <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: size, color }}>{txt}</Text>
    </View>
  );
  if (!withBg) return inner;
  const bg = flat ? C.g100 : up ? C.success100 : C.error100;
  return (
    <View style={{ height: 22, paddingHorizontal: 8, borderRadius: 999, backgroundColor: bg, flexDirection: 'row', alignItems: 'center' }}>
      {flat ? null : <Tri up={up} color={color} size={Math.round(size * 0.7)} />}
      <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: size, color }}>{txt}</Text>
    </View>
  );
}

/* ───────── Monogram (logo or coloured letters) ───────── */
const MONO_BG = ['#15158f', '#6518f8', '#008aff', '#d500cf', '#00c48c', '#0c0c6e'];
export function Monogram({ text, size = 40, radius = 8, idx = 0 }) {
  const logo = LOGOS[text];
  if (logo) {
    return (
      <View style={{ width: size, height: size, borderRadius: radius, overflow: 'hidden', backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, alignItems: 'center', justifyContent: 'center' }}>
        <Image source={logo} style={{ width: '100%', height: '100%' }} resizeMode="contain" />
      </View>
    );
  }
  return (
    <View style={{ width: size, height: size, borderRadius: radius, backgroundColor: MONO_BG[idx % MONO_BG.length], alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: FONT.disp, fontWeight: '700', fontSize: size * 0.36, color: '#fff' }}>{text}</Text>
    </View>
  );
}

/* ───────── SearchBar ───────── */
export function FSearchBar({ placeholder = 'Buscar', value, onChange }) {
  return (
    <View style={{ height: 44, borderRadius: 999, backgroundColor: C.g100, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16 }}>
      <Icon name="magnifying-glass" size={20} color={C.g500} />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={C.g500}
        value={value}
        onChangeText={onChange}
        style={{ flex: 1, fontFamily: FONT.body, fontSize: 14, color: C.g950, paddingVertical: 0 }}
      />
    </View>
  );
}

/* ───────── Header (top nav) ───────── */
export function FHeader({ title, onBack, action, dark }) {
  const fg = dark ? '#fff' : C.navy;
  return (
    <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, backgroundColor: dark ? 'transparent' : C.surface }}>
      {onBack ? (
        <Pressable onPress={onBack} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: dark ? 'rgba(255,255,255,0.14)' : C.g100, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="caret-left" size={20} color={fg} />
        </Pressable>
      ) : (<View style={{ width: 40 }} />)}
      <View style={{ position: 'absolute', left: 0, right: 0, alignItems: 'center', pointerEvents: 'none' }}>
        <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 17, color: fg }}>{title}</Text>
      </View>
      <View style={{ marginLeft: 'auto', flexDirection: 'row', gap: 4 }}>{action}</View>
    </View>
  );
}

/* ───────── SectionTitle ───────── */
export function SectionTitle({ children, action }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 12 }}>
      <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 20, color: C.navy }}>{children}</Text>
      {action}
    </View>
  );
}

/* ───────── AreaChart (SVG) ───────── */
export function AreaChart({ data, w = 360, h = 160, color = C.purple, up = true }) {
  const min = Math.min(...data), max = Math.max(...data);
  const pad = (max - min) * 0.12 || 1;
  const lo = min - pad, hi = max + pad;
  const X = (i) => (i / (data.length - 1)) * w;
  const Y = (v) => h - ((v - lo) / (hi - lo)) * h;
  const line = data.map((v, i) => `${i === 0 ? 'M' : 'L'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  const area = line + ` L${w},${h} L0,${h} Z`;
  const stroke = up ? color : C.error;
  const gid = 'g' + Math.round(Math.random() * 1e6);
  return (
    <Svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <Defs>
        <SvgLG id={gid} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor={stroke} stopOpacity="0.16" />
          <Stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </SvgLG>
      </Defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <Line key={f} x1="0" y1={h * f} x2={w} y2={h * f} stroke={C.g100} strokeWidth="1" strokeDasharray="3 4" />
      ))}
      <Path d={area} fill={`url(#${gid})`} />
      <Path d={line} fill="none" stroke={stroke} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <SvgCircle cx={X(data.length - 1)} cy={Y(data[data.length - 1])} r="4" fill={stroke} />
      <SvgCircle cx={X(data.length - 1)} cy={Y(data[data.length - 1])} r="8" fill={stroke} fillOpacity="0.16" />
    </Svg>
  );
}

/* ───────── chartGeometry (shared) ───────── */
function chartGeometry(data, w, h) {
  const min = Math.min(...data), max = Math.max(...data);
  const pad = (max - min) * 0.14 || 1;
  const lo = min - pad, hi = max + pad;
  const xs = data.map((_, i) => (i / (data.length - 1)) * w);
  const ys = data.map((v) => h - ((v - lo) / (hi - lo)) * h);
  const line = data.map((v, i) => `${i === 0 ? 'M' : 'L'}${xs[i].toFixed(1)},${ys[i].toFixed(1)}`).join(' ');
  const area = line + ` L${w},${h} L0,${h} Z`;
  return { xs, ys, line, area };
}

/* ───────── InteractiveChart ─────────
 * Area chart with a draggable scrubber: dragging (or tapping) along the chart
 * snaps a cursor to the nearest data point and reports it through `onScrub`, so
 * the screen can show the value/▲▼ at that exact point — the "touch the line to
 * read the price" behaviour real trading apps have. Snapping to points keeps it
 * smooth without animating SVG path props. */
export function InteractiveChart({ data, w = 356, h = 170, color = C.purple, up = true, onScrub, formatValue }) {
  const stroke = up ? color : C.error;
  const { xs, ys, line, area } = useMemo(() => chartGeometry(data, w, h), [data, w, h]);
  const n = data.length;
  const gid = useMemo(() => 'ig' + Math.round(Math.random() * 1e6), []);
  const lastIdx = useSharedValue(-1);
  const [tip, setTip] = useState(null); // { x, y, v }
  const fmt = formatValue || ((v) => money(v));

  const apply = useCallback((i) => {
    if (i < 0) { setTip(null); onScrub && onScrub(null); }
    else { setTip({ x: xs[i], y: ys[i], v: data[i] }); onScrub && onScrub({ i, value: data[i] }); }
  }, [xs, ys, data, onScrub]);

  const idxAt = (x) => {
    'worklet';
    const clamped = Math.max(0, Math.min(w, x));
    return Math.round((clamped / w) * (n - 1));
  };

  const gesture = Gesture.Pan()
    .activeOffsetX([-6, 6])
    .failOffsetY([-14, 14])
    .onStart((e) => { const i = idxAt(e.x); lastIdx.value = i; runOnJS(apply)(i); })
    .onUpdate((e) => { const i = idxAt(e.x); if (i !== lastIdx.value) { lastIdx.value = i; runOnJS(apply)(i); } })
    .onFinalize(() => { lastIdx.value = -1; runOnJS(apply)(-1); });

  // Tooltip bubble position, clamped within the chart width.
  const bubbleW = 78;
  const bubbleX = tip ? Math.max(0, Math.min(w - bubbleW, tip.x - bubbleW / 2)) : 0;

  return (
    <GestureDetector gesture={gesture}>
      <View style={{ width: w, height: h + 6 }}>
        <Svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
          <Defs>
            <SvgLG id={gid} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor={stroke} stopOpacity="0.18" />
              <Stop offset="100%" stopColor={stroke} stopOpacity="0" />
            </SvgLG>
          </Defs>
          {[0.25, 0.5, 0.75].map((f) => (
            <Line key={f} x1="0" y1={h * f} x2={w} y2={h * f} stroke={C.g100} strokeWidth="1" strokeDasharray="3 4" />
          ))}
          <Path d={area} fill={`url(#${gid})`} />
          <Path d={line} fill="none" stroke={stroke} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          {tip ? (
            <>
              <Line x1={tip.x} y1={0} x2={tip.x} y2={h} stroke={C.g300} strokeWidth="1" strokeDasharray="2 3" />
              <SvgCircle cx={tip.x} cy={tip.y} r="9" fill={stroke} fillOpacity="0.16" />
              <SvgCircle cx={tip.x} cy={tip.y} r="4.5" fill={stroke} stroke="#fff" strokeWidth="2" />
            </>
          ) : (
            <>
              <SvgCircle cx={xs[n - 1]} cy={ys[n - 1]} r="8" fill={stroke} fillOpacity="0.16" />
              <SvgCircle cx={xs[n - 1]} cy={ys[n - 1]} r="4" fill={stroke} />
            </>
          )}
        </Svg>
        {tip ? (
          <View pointerEvents="none" style={{ position: 'absolute', top: -2, left: bubbleX, width: bubbleW, alignItems: 'center' }}>
            <View style={{ backgroundColor: C.inkSurface, borderRadius: 8, paddingVertical: 4, paddingHorizontal: 8 }}>
              <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 12, color: '#fff' }}>{fmt(tip.v)}</Text>
            </View>
          </View>
        ) : null}
      </View>
    </GestureDetector>
  );
}

/* ───────── TabBar ───────── */
const TABS = [
  { id: 'home', label: 'Inicio', icon: 'house' },
  { id: 'products', label: 'Productos', icon: 'squares-four' },
  { id: 'portfolio', label: 'Portafolio', icon: 'chart-pie-slice' },
  { id: 'profile', label: 'Perfil', icon: 'user' },
];
// `position` is a SharedValue holding the continuous pager offset (0..3). The
// dot indicator slides with it in real time, so swiping or tapping a tab makes
// it glide through the bar instead of snapping. `activeIndex` drives the
// discrete icon fill/colour (updated instantly on tap, no settle delay).
export function FTabBar({ position, activeIndex = 0, onChange }) {
  const barW = useSharedValue(0);
  const indStyle = useAnimatedStyle(() => {
    const tabW = barW.value / TABS.length;
    const p = position ? position.value : activeIndex;
    return {
      opacity: barW.value > 0 ? 1 : 0,
      transform: [{ translateX: p * tabW + tabW / 2 - 3 }],
    };
  });
  return (
    <View
      onLayout={(e) => { barW.value = e.nativeEvent.layout.width; }}
      style={{ flexDirection: 'row', height: 56, backgroundColor: C.bg, borderTopWidth: 1, borderTopColor: C.g200 }}
    >
      {TABS.map((t, i) => {
        const on = i === activeIndex;
        return (
          <Pressable key={t.id} onPress={() => onChange(t.id)} style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4 }}>
            <Icon name={t.icon} size={24} fill={on} color={on ? C.purple : C.g400} />
            <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 11, color: on ? C.purple : C.g400 }}>{t.label}</Text>
          </Pressable>
        );
      })}
      <Reanimated.View pointerEvents="none" style={[{ position: 'absolute', bottom: 4, left: 0, width: 6, height: 6, borderRadius: 3, backgroundColor: C.purple }, indStyle]} />
    </View>
  );
}

/* ───────── BottomSheet ───────── */
export function BottomSheet({ open, onClose, title, children, maxHeightPct = 85 }) {
  const screenH = Dimensions.get('window').height;
  const tY = useRef(new Animated.Value(screenH)).current;
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (open) {
      Animated.parallel([
        Animated.timing(fade, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.spring(tY, { toValue: 0, useNativeDriver: true, bounciness: 8, speed: 14 }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(fade, { toValue: 0, duration: 180, useNativeDriver: true }),
        Animated.timing(tY, { toValue: screenH, duration: 220, useNativeDriver: true }),
      ]).start();
    }
  }, [open]);

  if (!open) return null;

  return (
    <Modal transparent visible={open} animationType="none" onRequestClose={onClose}>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(5,5,79,0.40)', opacity: fade }]}>
        <Pressable style={{ flex: 1 }} onPress={onClose} />
      </Animated.View>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}
      >
        <Animated.View style={{
          backgroundColor: C.surface, borderTopLeftRadius: 20, borderTopRightRadius: 20,
          paddingHorizontal: 20, paddingBottom: 40, paddingTop: 8,
          maxHeight: (screenH * maxHeightPct) / 100,
          transform: [{ translateY: tY }],
        }}>
          <View style={{ width: 36, height: 4, borderRadius: 99, backgroundColor: C.g300, alignSelf: 'center', marginBottom: 18 }} />
          {title ? <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 20, color: C.navy, marginBottom: 16 }}>{title}</Text> : null}
          {children}
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

/* ───────── Toast ───────── */
export function Toast({ msg }) {
  if (!msg) return null;
  return (
    <View style={{
      position: 'absolute', bottom: 94, left: 0, right: 0, alignItems: 'center', zIndex: 200,
    }} pointerEvents="none">
      <View style={{
        backgroundColor: '#1a1a23', borderRadius: 12, paddingVertical: 14, paddingHorizontal: 18,
        flexDirection: 'row', alignItems: 'center', gap: 10,
      }}>
        <Icon name="check-circle" size={20} fill color="#4ff0bd" />
        <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 14, color: '#fff' }}>{msg}</Text>
      </View>
    </View>
  );
}
