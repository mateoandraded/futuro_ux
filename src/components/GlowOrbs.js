// GlowOrbs.js — pseudo-Gaussian "blurred orb" backgrounds for dark cards.
//
// React Native has no native CSS `filter: blur(...)` on solid layers. The
// next-best look is an SVG <RadialGradient> that fades from coloured-opaque
// at the centre to transparent at the edge. To the eye it reads exactly like
// the blurred halos in the web prototype, with no extra PNG assets needed.
import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Defs, RadialGradient, Stop, Rect } from 'react-native-svg';

// Renders an absolutely-positioned soft glow inside the parent.
//   color  — base hex, e.g. '#6518f8'
//   alpha  — peak opacity at the centre (0..1)
//   ...all positional/size props are absolute, in px.
export function GlowOrb({ color, alpha = 0.45, size = 220, left, right, top, bottom }) {
  const id = 'gorb-' + Math.round(Math.random() * 1e9);
  const pos = { position: 'absolute', width: size, height: size, left, right, top, bottom };
  return (
    <Svg width={size} height={size} style={pos} pointerEvents="none">
      <Defs>
        <RadialGradient id={id} cx="50%" cy="50%" r="50%">
          <Stop offset="0%"   stopColor={color} stopOpacity={alpha} />
          <Stop offset="55%"  stopColor={color} stopOpacity={alpha * 0.35} />
          <Stop offset="100%" stopColor={color} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Rect width={size} height={size} fill={`url(#${id})`} />
    </Svg>
  );
}
