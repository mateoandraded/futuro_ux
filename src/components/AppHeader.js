// AppHeader.js — the single persistent top bar for the 4 main tabs.
//
// Lives ABOVE the pager (in MainApp), so swiping between tabs never moves it:
// the notifications bell stays pinned to the top-right while only the left side
// changes — a greeting + name on Inicio, or the section title on the others —
// crossfading on tab change. This makes the four tabs read as one header where
// "only the word changes", per design feedback.
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import Icon from './Icon';
import { useTheme, FONT } from '../theme';

const TITLES = { 1: 'Productos', 2: 'Portafolio', 3: 'Perfil' };

export function AppHeader({ tabIndex, onNotifications }) {
  const C = useTheme();
  const isHome = tabIndex === 0;
  return (
    <View style={{ height: 62, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, backgroundColor: C.bg }}>
      <View style={{ flex: 1, justifyContent: 'center' }}>
        {isHome ? (
          <Animated.View key="home" entering={FadeIn.duration(220)}>
            <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g500 }}>Buenas tardes,</Text>
            <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 24, color: C.navy }}>Washington Arellano</Text>
          </Animated.View>
        ) : (
          <Animated.View key={tabIndex} entering={FadeIn.duration(220)}>
            <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 24, color: C.navy }}>{TITLES[tabIndex]}</Text>
          </Animated.View>
        )}
      </View>
      <Pressable onPress={onNotifications} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: C.g100, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="bell" size={20} color={C.g700} />
        <View style={{ position: 'absolute', top: 9, right: 10, width: 7, height: 7, borderRadius: 3.5, backgroundColor: C.magenta, borderWidth: 1.5, borderColor: C.g100 }} />
      </Pressable>
    </View>
  );
}
