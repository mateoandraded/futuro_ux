// App.js — root composition.
//
// Wires together:
//   · Font loading with expo-font (Satoshi + Clash Display).
//   · A small Text override that maps (fontFamily, fontWeight) to the matching
//     loaded font file. This lets every screen keep using fontWeight: '700'
//     etc. unchanged, without us touching 143 styles by hand.
//   · The onboarding flow → main app shell handoff.
//   · A swipeable bottom-tab navigator using react-native-pager-view (so you
//     can drag Home → Products → Portfolio → Profile with your finger).
//   · A simple modal-style nav stack for sub-screens (stock detail, fixed
//     detail, …) with iOS-style interactive back swipe from the left edge
//     and a spring slide-in transition.

import 'react-native-gesture-handler';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View, Text, TextInput, StatusBar, StyleSheet,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import PagerView from './src/components/Pager';
import Animated, { useSharedValue, useAnimatedStyle } from 'react-native-reanimated';

import { C, money, useTheme, useThemeMode, ThemeProvider } from './src/theme';
import { FTabBar, Toast } from './src/components/Primitives';
import { AppHeader } from './src/components/AppHeader';
import { StackHost } from './src/components/Motion';

import { LoginScreen, CreateAccountScreen, EmailPendingScreen, EmailVerifiedScreen } from './src/screens/Entry';
import { IdentityUploadScreen } from './src/screens/KYC';
import { PersonalInfoScreen, ContactInfoScreen } from './src/screens/PersonalContact';
import {
  BankAccountScreen, AssetsScreen, LiabilitiesScreen, IncomeScreen, PEPScreen,
} from './src/screens/Financial';
import { InvestorTypeScreen, OnboardingCompleteScreen } from './src/screens/InvestorComplete';

import { HomeScreen } from './src/screens/Home';
import { ProductsHubScreen } from './src/screens/ProductsHub';
import { StockListScreen, StockDetailScreen } from './src/screens/Stocks';
import { FixedIncomeListScreen, FixedIncomeDetailScreen } from './src/screens/FixedIncome';
import { PortfolioScreen } from './src/screens/Portfolio';
import { ProfileScreen } from './src/screens/Profile';
import { MovementsScreen, OrdersScreen } from './src/screens/Movements';
import {
  PersonalDataScreen, FinancialDataScreen, BankAccountsScreen,
  RiskProfileScreen, BenefitsScreen, DocumentsScreen,
} from './src/screens/ProfileData';
import { DepositSheet, NotificationsSheet, InvestSheet } from './src/screens/Sheets';
import { STOCKS, ISSUERS } from './src/data';

SplashScreen.preventAutoHideAsync().catch(() => {});

/* ─── Text override: family + weight → loaded font name ───
 *
 * expo-font registers each weight as its OWN family ("Satoshi-Bold", …), so
 * `fontFamily: 'Satoshi' + fontWeight: '700'` does NOT resolve on its own — we
 * must rewrite it to the exact loaded family ("Satoshi-Bold").
 *
 * On RN 0.81 / the new architecture `Text` and `TextInput` are plain function
 * components (the `component()` syntax) with NO `.render` field, so the old
 * `Comp.render` monkey-patch was a silent no-op and every label fell back to
 * the system font on-device. Instead we redefine the `Text`/`TextInput` getters
 * on the react-native module with a thin wrapper that injects the resolved
 * `fontFamily`. Because Babel compiles `<Text>` to `react-native.Text` accessed
 * at render time, every call site across the app picks up the wrapper — no need
 * to touch the ~150 inline `fontWeight` styles.
 */
let __futuroFontPatched = false;
function installTextFontResolver() {
  if (__futuroFontPatched) return;
  const RN = require('react-native');

  const WEIGHT_MAP = {
    Satoshi: {
      '100': 'Satoshi-Regular', '200': 'Satoshi-Regular', '300': 'Satoshi-Regular',
      '400': 'Satoshi-Regular', '500': 'Satoshi-Medium', '600': 'Satoshi-Medium',
      '700': 'Satoshi-Bold', '800': 'Satoshi-Bold', '900': 'Satoshi-Bold',
      normal: 'Satoshi-Regular', bold: 'Satoshi-Bold',
    },
    ClashDisplay: {
      '100': 'ClashDisplay-Medium', '200': 'ClashDisplay-Medium', '300': 'ClashDisplay-Medium',
      '400': 'ClashDisplay-Medium', '500': 'ClashDisplay-Medium', '600': 'ClashDisplay-Semibold',
      '700': 'ClashDisplay-Bold', '800': 'ClashDisplay-Bold', '900': 'ClashDisplay-Bold',
      normal: 'ClashDisplay-Medium', bold: 'ClashDisplay-Bold',
    },
    SpaceGrotesk: {
      '100': 'SpaceGrotesk-Regular', '200': 'SpaceGrotesk-Regular', '300': 'SpaceGrotesk-Regular',
      '400': 'SpaceGrotesk-Regular', '500': 'SpaceGrotesk-Medium', '600': 'SpaceGrotesk-Medium',
      '700': 'SpaceGrotesk-Bold', '800': 'SpaceGrotesk-Bold', '900': 'SpaceGrotesk-Bold',
      normal: 'SpaceGrotesk-Regular', bold: 'SpaceGrotesk-Bold',
    },
  };

  const resolveStyle = (style) => {
    const flat = StyleSheet.flatten(style) || {};
    const map = WEIGHT_MAP[flat.fontFamily];
    if (!map) return style;
    const key = String(flat.fontWeight != null ? flat.fontWeight : '400');
    const resolved = map[key] || map['400'];
    return [style, { fontFamily: resolved, fontWeight: undefined }];
  };

  const wrap = (key) => {
    try {
      const Orig = RN[key];
      if (!Orig) return;
      const Wrapped = React.forwardRef((props, ref) => {
        const next = props && props.style
          ? { ...props, ref, style: resolveStyle(props.style) }
          : (ref != null ? { ...props, ref } : props);
        return React.createElement(Orig, next);
      });
      Wrapped.displayName = 'Futuro' + key;
      Object.defineProperty(RN, key, { configurable: true, enumerable: true, get() { return Wrapped; } });
    } catch (e) { /* keep original on any failure */ }
  };
  wrap('Text');
  wrap('TextInput');
  __futuroFontPatched = true;
}
installTextFontResolver();

/* ─── Onboarding ─── */
function OnboardingFlow({ onComplete }) {
  const [screen, setScreen] = useState('login');
  const [email] = useState('maria@email.com');
  const go = useCallback((next) => setScreen(next), []);

  switch (screen) {
    case 'login':          return <LoginScreen onCreateAccount={() => go('createAccount')} onLogin={onComplete} />;
    case 'createAccount':  return <CreateAccountScreen onBack={() => go('login')} onSubmit={() => go('emailPending')} />;
    case 'emailPending':   return <EmailPendingScreen email={email} onBack={() => go('createAccount')} onVerified={() => go('emailVerified')} />;
    case 'emailVerified':  return <EmailVerifiedScreen onContinue={() => go('identityUpload')} onLater={() => go('login')} />;
    case 'identityUpload': return <IdentityUploadScreen onBack={() => go('emailVerified')} onSubmit={() => go('personalInfo')} />;
    case 'personalInfo':   return <PersonalInfoScreen onBack={() => go('identityUpload')} onNext={() => go('contactInfo')} />;
    case 'contactInfo':    return <ContactInfoScreen onBack={() => go('personalInfo')} onNext={() => go('bankAccount')} />;
    case 'bankAccount':    return <BankAccountScreen onBack={() => go('contactInfo')} onNext={() => go('assets')} />;
    case 'assets':         return <AssetsScreen onBack={() => go('bankAccount')} onNext={() => go('liabilities')} />;
    case 'liabilities':    return <LiabilitiesScreen onBack={() => go('assets')} onNext={() => go('income')} />;
    case 'income':         return <IncomeScreen onBack={() => go('liabilities')} onNext={() => go('pep')} />;
    case 'pep':            return <PEPScreen onBack={() => go('income')} onNext={() => go('investorType')} />;
    case 'investorType':   return <InvestorTypeScreen onBack={() => go('pep')} onComplete={() => go('complete')} />;
    case 'complete':       return <OnboardingCompleteScreen onStart={onComplete} />;
    default:               return <LoginScreen onCreateAccount={() => go('createAccount')} onLogin={onComplete} />;
  }
}

/* ─── Main app shell: swipeable bottom tabs + stack overlay ─── */
const TABS = ['home', 'products', 'portfolio', 'profile'];

function MainApp({ onLogout }) {
  const C = useTheme();
  const { mode, setMode } = useThemeMode();
  const [tabIndex, setTabIndex] = useState(0);
  const [navStack, setNavStack] = useState([]); // empty = on tabs
  const [toast, setToast] = useState('');
  const [depositOpen, setDepositOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [investTarget, setInvestTarget] = useState(null); // { kind, item } | null
  const pagerRef = React.useRef(null);
  const toastTimer = React.useRef(null);

  const tabPos = useSharedValue(0);          // continuous pager offset (0..3) for the sliding dot
  const baseShift = useSharedValue(0);       // parallax for the tab pager under the first stack screen
  const onSubScreen = navStack.length > 0;

  const baseStyle = useAnimatedStyle(() => ({ transform: [{ translateX: baseShift.value }] }));

  const push = useCallback((entry) => setNavStack((s) => [...s, entry]), []);
  const pop = useCallback(() => setNavStack((s) => s.slice(0, -1)), []);
  const goToTab = useCallback((id) => {
    const idx = TABS.indexOf(id);
    setTabIndex(idx);                         // highlight updates instantly, no wait for settle
    pagerRef.current?.setPage(idx);           // animated scroll → onPageScroll glides the dot through
  }, []);
  const showToast = useCallback((m) => {
    setToast(m);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2600);
  }, []);
  const openNotif = useCallback(() => setNotifOpen(true), []);
  const openDeposit = useCallback(() => setDepositOpen(true), []);
  const openInvest = useCallback((target) => setInvestTarget(target), []);
  const goMovements = useCallback(() => push({ screen: 'movements' }), [push]);
  const goOrders = useCallback(() => push({ screen: 'orders' }), [push]);
  // The onboarding/login screens are designed light-only; make sure logging out
  // always returns the app to the light theme so they never render dark text.
  const handleLogout = useCallback(() => { setMode('light'); onLogout(); }, [setMode, onLogout]);

  // Memoize each page so a tab change re-renders cheaply (the bar updates
  // instantly) and PagerView doesn't re-layout its children mid-animation.
  const HomePage = useMemo(() => (
    <View key="home" style={{ flex: 1 }}>
      <HomeScreen
        onStock={(s) => push({ screen: 'stock-detail', data: s })}
        onProduct={(p) => push({ screen: 'fixed-detail', data: p })}
        onSeeStocks={() => push({ screen: 'stock-list' })}
        onSeeFixed={() => push({ screen: 'fixed-list' })}
        go={goToTab}
        onDeposit={openDeposit}
        onNotifications={openNotif}
      />
    </View>
  ), [push, goToTab, openDeposit, openNotif, mode]);
  const ProductsPage = useMemo(() => (
    <View key="products" style={{ flex: 1 }}>
      <ProductsHubScreen
        onCategory={(catId) => { push({ screen: catId === 'acciones' ? 'stock-list' : 'fixed-list' }); }}
        onNotifications={openNotif}
      />
    </View>
  ), [push, openNotif, mode]);
  // Portfolio holdings are lightweight rows; resolve them to the full market
  // instrument (with price/series/financials) before opening a detail screen.
  const openHolding = useCallback((i) => {
    if (i.ticker === 'Renta fija') {
      const full = ISSUERS.find((p) => p.mono === i.mono) || ISSUERS[0];
      push({ screen: 'fixed-detail', data: full });
    } else {
      const full = STOCKS.find((s) => s.ticker === i.ticker) || STOCKS[0];
      push({ screen: 'stock-detail', data: full });
    }
  }, [push]);
  const PortfolioPage = useMemo(() => (
    <View key="portfolio" style={{ flex: 1 }}>
      <PortfolioScreen
        onInstrument={openHolding}
        onNotifications={openNotif}
        onMovements={goMovements}
        onDeposit={openDeposit}
      />
    </View>
  ), [openHolding, openNotif, goMovements, openDeposit, mode]);
  const ProfilePage = useMemo(() => (
    <View key="profile" style={{ flex: 1 }}>
      <ProfileScreen
        go={goToTab} onLogout={handleLogout} onNotifications={openNotif}
        onMovements={goMovements} onOrders={goOrders} onToast={showToast}
        onNavigate={(screen) => push({ screen })}
        mode={mode} onSetMode={setMode}
      />
    </View>
  ), [goToTab, handleLogout, openNotif, goMovements, goOrders, showToast, push, mode, setMode]);

  // Renders a stack entry. `onBack` is StackHost's animated dismissal so the
  // hardware/header back button and the swipe gesture share one transition.
  const renderEntry = useCallback((entry, { onBack }) => {
    switch (entry.screen) {
      case 'stock-list':
        return <StockListScreen onBack={onBack} onStock={(s) => push({ screen: 'stock-detail', data: s })} />;
      case 'stock-detail':
        return <StockDetailScreen s={entry.data} onBack={onBack} onQuote={() => openInvest({ kind: 'stock', item: entry.data })} onShare={() => showToast('Enlace del emisor copiado')} />;
      case 'fixed-list':
        return <FixedIncomeListScreen onBack={onBack} onProduct={(p) => push({ screen: 'fixed-detail', data: p })} />;
      case 'fixed-detail':
        return <FixedIncomeDetailScreen p={entry.data} onBack={onBack} onInvest={() => openInvest({ kind: 'fixed', item: entry.data })} onShare={() => showToast('Enlace del título copiado')} />;
      case 'movements':
        return <MovementsScreen onBack={onBack} onDeposit={openDeposit} />;
      case 'orders':
        return <OrdersScreen onBack={onBack} onInstrument={(s) => push({ screen: 'stock-detail', data: s })} />;
      case 'personal-data':
        return <PersonalDataScreen onBack={onBack} onToast={showToast} />;
      case 'financial-data':
        return <FinancialDataScreen onBack={onBack} onToast={showToast} />;
      case 'bank-accounts':
        return <BankAccountsScreen onBack={onBack} onToast={showToast} />;
      case 'risk-profile':
        return <RiskProfileScreen onBack={onBack} onToast={showToast} />;
      case 'benefits':
        return <BenefitsScreen onBack={onBack} onToast={showToast} />;
      case 'documents':
        return <DocumentsScreen onBack={onBack} onToast={showToast} />;
      default:
        return null;
    }
  }, [push, openInvest, openDeposit, showToast, mode]);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      {/* Persistent top bar: bell stays pinned, only the title changes per tab. */}
      <View style={{ flex: 1 }}>
        <AppHeader tabIndex={tabIndex} onNotifications={openNotif} />
        <Animated.View style={[{ flex: 1 }, baseStyle]}>
          <PagerView
            ref={pagerRef}
            style={{ flex: 1 }}
            initialPage={0}
            onPageScroll={(e) => { tabPos.value = e.nativeEvent.position + e.nativeEvent.offset; }}
            onPageSelected={(e) => setTabIndex(e.nativeEvent.position)}
            scrollEnabled={!onSubScreen}
          >
            {HomePage}
            {ProductsPage}
            {PortfolioPage}
            {ProfilePage}
          </PagerView>
        </Animated.View>
      </View>

      {!onSubScreen && <FTabBar position={tabPos} activeIndex={tabIndex} onChange={goToTab} />}

      {/* Sub-screen overlay rides over the whole shell (header + pager + tab bar). */}
      {onSubScreen && (
        <StackHost stack={navStack} renderEntry={renderEntry} onPop={pop} baseShift={baseShift} />
      )}

      <DepositSheet open={depositOpen} onClose={() => setDepositOpen(false)} onSuccess={(amount) => { setDepositOpen(false); showToast('Depósito de ' + money(amount) + ' exitoso'); }} />
      <NotificationsSheet open={notifOpen} onClose={() => setNotifOpen(false)} />
      <InvestSheet target={investTarget} onClose={() => setInvestTarget(null)} onSuccess={(msg) => { setInvestTarget(null); showToast(msg); }} />
      <Toast msg={toast} />
    </View>
  );
}

/* ─── Root ─── */
export default function App() {
  const [onboarded, setOnboarded] = useState(false);
  const [fontsLoaded] = useFonts({
    'Satoshi-Regular':       require('./assets/fonts/Satoshi-Regular.ttf'),
    'Satoshi-Medium':        require('./assets/fonts/Satoshi-Medium.ttf'),
    'Satoshi-Bold':          require('./assets/fonts/Satoshi-Bold.ttf'),
    'ClashDisplay-Medium':   require('./assets/fonts/ClashDisplay-Medium.ttf'),
    'ClashDisplay-Semibold': require('./assets/fonts/ClashDisplay-Semibold.ttf'),
    'ClashDisplay-Bold':     require('./assets/fonts/ClashDisplay-Bold.ttf'),
    'SpaceGrotesk-Regular':  require('./assets/fonts/SpaceGrotesk-Regular.ttf'),
    'SpaceGrotesk-Medium':   require('./assets/fonts/SpaceGrotesk-Medium.ttf'),
    'SpaceGrotesk-Bold':     require('./assets/fonts/SpaceGrotesk-Bold.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync().catch(() => {});
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <Shell onboarded={onboarded} setOnboarded={setOnboarded} />
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

// Theme-aware shell: drives the status bar + safe-area background from the
// active palette so dark mode paints the whole screen (incl. notch area) black.
function Shell({ onboarded, setOnboarded }) {
  const C = useTheme();
  const { mode, setMode } = useThemeMode();
  // The onboarding/login screens are designed light-only (white backgrounds).
  // Force the light theme whenever they're shown so dark text never turns white.
  useEffect(() => { if (!onboarded) setMode('light'); }, [onboarded, setMode]);
  return (
    <>
      <StatusBar barStyle={mode === 'dark' ? 'light-content' : 'dark-content'} backgroundColor={C.bg} />
      <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
        {onboarded
          ? <MainApp onLogout={() => setOnboarded(false)} />
          : <OnboardingFlow onComplete={() => setOnboarded(true)} />
        }
      </SafeAreaView>
    </>
  );
}
