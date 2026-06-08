// Icon.js — Phosphor icon wrapper. Maps the kebab-case names used in the original
// HTML prototype (which used the Phosphor web font: "ph ph-<name>") to the
// PascalCase component exports from phosphor-react-native.
import React from 'react';
import * as Ph from 'phosphor-react-native';

// Convert "trend-up" → "TrendUp"
function toPascal(name) {
  return name
    .split('-')
    .map(s => s.charAt(0).toUpperCase() + s.slice(1))
    .join('');
}

// A few web-only or alias names map to slightly different PascalCase exports.
const ALIASES = {
  'caret-left': 'CaretLeft',
  'caret-right': 'CaretRight',
  'caret-up': 'CaretUp',
  'caret-down': 'CaretDown',
  'envelope-simple': 'EnvelopeSimple',
  'eye-slash': 'EyeSlash',
  'check-circle': 'CheckCircle',
  'warning-circle': 'WarningCircle',
  'identification-card': 'IdentificationCard',
  'paper-plane-tilt': 'PaperPlaneTilt',
  'user-focus': 'UserFocus',
  'magnifying-glass': 'MagnifyingGlass',
  'sliders-horizontal': 'SlidersHorizontal',
  'share-network': 'ShareNetwork',
  'chart-line-up': 'ChartLineUp',
  'chart-pie-slice': 'ChartPieSlice',
  'chart-bar': 'ChartBar',
  'chart-polar': 'ChartPolar',
  'squares-four': 'SquaresFour',
  'currency-dollar': 'CurrencyDollar',
  'lock-laminated': 'Lock',
  'lock-key': 'LockKey',
  'arrows-left-right': 'ArrowsLeftRight',
  'arrow-right': 'ArrowRight',
  'arrow-down': 'ArrowDown',
  'shield-check': 'ShieldCheck',
  'sign-out': 'SignOut',
  'user-circle': 'UserCircle',
  'rocket-launch': 'RocketLaunch',
  'bell-slash': 'BellSlash',
  'file-text': 'FileText',
  'file-pdf': 'FilePdf',
  'clock-counter-clockwise': 'ClockCounterClockwise',
  'credit-card': 'CreditCard',
};

export default function Icon({ name, size = 24, fill = false, color = '#000', style }) {
  const Cmp = Ph[ALIASES[name] || toPascal(name)] || Ph.Circle;
  return <Cmp size={size} color={color} weight={fill ? 'fill' : 'regular'} style={style} />;
}
