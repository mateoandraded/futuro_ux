// Motion.js — animation building blocks used across the app.
//
//  · PressableScale  — Pressable that pulses to scale 0.96 on press-in for
//    that "alive" tap feedback the original web prototype didn't have.
//
//  · StackHost       — an iOS-style card navigator for the sub-screen overlay.
//    It renders the top screen above the one beneath it (a deeper stack entry,
//    or the tab pager via `baseShift`) and animates a single `progress` value:
//      progress 0 → top fully covers, the layer beneath is parallaxed left + dimmed
//      progress 1 → top is off to the right, the layer beneath sits at rest
//    Pushing animates 1→0 (slide in). Popping — by button or an interactive
//    left-edge swipe — animates 0→1 so the top slides OFF revealing the screen
//    underneath, instead of re-sliding the previous screen in from the right.
//    This makes "go back" actually look like going back, and a swipe-back from
//    a flow returns you to exactly the screen/menu you came from.

import React, { useCallback, useEffect, useRef } from 'react';
import { Pressable, View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, useAnimatedReaction,
  withSpring, withTiming, runOnJS, useReducedMotion,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { C } from '../theme';

const SCREEN_W = Dimensions.get('window').width;

// Standard motion constants (kept in sync with the reanimated guidance).
const ENTER_SPRING  = { damping: 22, stiffness: 210, mass: 0.75 };
const SETTLE_SPRING = { damping: 20, stiffness: 240, mass: 0.7 };
const POP_DURATION  = 220;
const PARALLAX      = SCREEN_W * 0.24;   // how far the under-layer shifts left
const DIM_MAX       = 0.16;              // peak dim on the under-layer

/* ─── PressableScale ─── */
export function PressableScale({ children, onPress, style, disabled, hitSlop, scaleTo = 0.96 }) {
  const s = useSharedValue(1);
  const reduced = useReducedMotion();
  const aStyle = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      onPressIn={() => { if (!reduced) s.value = withTiming(scaleTo, { duration: 80 }); }}
      onPressOut={() => { s.value = withSpring(1, { damping: 14, stiffness: 220 }); }}
      hitSlop={hitSlop}
      disabled={disabled}
    >
      <Animated.View style={[style, aStyle]}>{children}</Animated.View>
    </Pressable>
  );
}

/* ─── StackHost ─── */
// stack       — array of nav entries (length ≥ 1 while mounted)
// renderEntry — (entry) => ReactNode for a given stack entry
// onPop       — called once the pop animation/gesture completes
// baseShift   — optional SharedValue the host writes to so the parent can
//               parallax the content sitting beneath the first stack screen
//               (the tab pager). Left at 0 whenever a deeper screen is beneath.
export function StackHost({ stack, renderEntry, onPop, baseShift }) {
  const depth = stack.length;
  const progress = useSharedValue(1);     // start off-screen so the first push slides in
  const reduced = useReducedMotion();
  const prevDepth = useRef(0);

  // Push → animate in (1→0). Pop → the slide-off already played, so the newly
  // revealed top must appear settled (0) with no second animation.
  useEffect(() => {
    const grew = depth > prevDepth.current;
    prevDepth.current = depth;
    if (reduced) { progress.value = 0; return; }
    if (grew) {
      progress.value = 1;
      progress.value = withSpring(0, ENTER_SPRING);
    } else {
      progress.value = 0;
    }
  }, [depth, reduced]);

  const top = stack[depth - 1];
  const under = depth >= 2 ? stack[depth - 2] : null;
  const hasUnder = under != null;

  const topStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: progress.value * SCREEN_W }],
  }));
  const underStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: -PARALLAX * (1 - progress.value) }],
  }));
  const dimStyle = useAnimatedStyle(() => ({
    opacity: DIM_MAX * (1 - progress.value),
  }));

  // Drive the parent's pager parallax only while the first screen is on top.
  useAnimatedReaction(
    () => progress.value,
    (p) => { if (baseShift) baseShift.value = hasUnder ? 0 : -PARALLAX * (1 - p); },
    [hasUnder]
  );

  // Animated dismissal shared by the header/back button and the swipe gesture:
  // slide the top card off to the right, then pop the stack once it lands.
  const requestPop = useCallback(() => {
    if (reduced) { onPop(); return; }
    progress.value = withTiming(1, { duration: POP_DURATION }, (finished) => {
      if (finished) runOnJS(onPop)();
    });
  }, [reduced, onPop]);

  const gesture = Gesture.Pan()
    .activeOffsetX([14, 9999])      // horizontal intent only; let vertical scroll pass
    .failOffsetY([-16, 16])
    .onUpdate((e) => {
      // Only react to drags that began near the left edge (iOS-style).
      if (e.absoluteX - e.translationX > 44) return;
      progress.value = Math.max(0, Math.min(1, e.translationX / SCREEN_W));
    })
    .onEnd((e) => {
      const shouldPop = progress.value > 0.4 || e.velocityX > 850;
      if (shouldPop) {
        progress.value = withTiming(1, { duration: POP_DURATION }, (finished) => {
          if (finished) runOnJS(onPop)();
        });
      } else {
        progress.value = withSpring(0, SETTLE_SPRING);
      }
    });

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      {under ? (
        <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: C.bg }, underStyle]}>
          {renderEntry(under, { onBack: onPop })}
          <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.dim, dimStyle]} />
        </Animated.View>
      ) : null}
      <GestureDetector gesture={gesture}>
        <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: C.bg }, styles.topShadow, topStyle]}>
          {renderEntry(top, { onBack: requestPop })}
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  layer: { backgroundColor: '#fff' },
  dim: { backgroundColor: '#05054f' },
  topShadow: {
    shadowColor: '#05054f',
    shadowOffset: { width: -3, height: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 16,
  },
});
