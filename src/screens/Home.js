// Home.js — Home screen + Cover-Flow 3D carousel.
//
// IMPORTANT (the 3D carousel): the original web prototype uses `perspective`,
// `transformStyle: preserve-3d`, and `rotateY` on DOM nodes. React Native
// supports all of these natively via the `transform` style array — no DOM,
// no CSS, no `Transform: { perspective, rotateY, ... }`. You get true 3D
// rotation on iOS/Android. The trick is the order of transforms: RN applies
// them in array order, so we put `{ perspective }` FIRST, then `{ translateX }`,
// `{ rotateY }`, and `{ scale }` to match the web composite.
import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, Image, Linking } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring, withTiming, runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from '../components/Icon';
import { C, FONT, money, useTheme } from '../theme';
import { FButton, FBadge, Delta, Monogram, SectionTitle, Tri } from '../components/Primitives';
import { GlowOrb } from '../components/GlowOrbs';
import { ISSUERS, STOCKS, SLIDES } from '../data';

const CARD_W = 286;
const CARD_H = 232;

/* ───── Balance card "face" ───── */
function BalanceFace({ hidden, setHidden, onDeposit, go }) {
  return (
    <View style={{ width: '100%', height: '100%', borderRadius: 18, overflow: 'hidden', backgroundColor: '#04043d' }}>
      <LinearGradient colors={['#0a0a5e', '#06064f', '#040436']} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} start={{ x: 0.5, y: 0 }} end={{ x: 0.5, y: 1 }} />
      <GlowOrb color="#6518f8" alpha={0.55} size={260} left={-100} top={-150} />
      <GlowOrb color="#008aff" alpha={0.45} size={240} right={-110} bottom={-150} />
      <View style={{ padding: 20, flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 12, letterSpacing: 0.8, color: 'rgba(255,255,255,0.55)' }}>SALDO DISPONIBLE</Text>
          <Pressable onPress={() => setHidden((h) => !h)} style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.07)', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={hidden ? 'eye-slash' : 'eye'} size={18} color="rgba(255,255,255,0.7)" />
          </Pressable>
        </View>
        <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 36, color: '#fff', marginTop: 14 }}>{hidden ? '••••••' : money(48250.75)}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Tri up color="#4ff0bd" size={10} />
            <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 13, color: '#4ff0bd' }}>8.42%</Text>
          </View>
          <Text style={{ fontFamily: FONT.body, fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{hidden ? '' : '+ ' + money(1204.30) + ' este mes'}</Text>
        </View>
        <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.10)', marginVertical: 14 }} />
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <FButton variant="primary" size="md" icon="trend-up" block onPress={() => go('products')}>Invertir</FButton>
          </View>
          <View style={{ flex: 1 }}>
            <FButton size="md" icon="plus" block onPress={onDeposit}
              style={{ backgroundColor: 'rgba(255,255,255,0.10)', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.22)' }}
              textStyle={{ color: '#fff' }}>
              Depositar
            </FButton>
          </View>
        </View>
      </View>
    </View>
  );
}

function SlideFace({ src }) {
  return (
    <View style={{ width: '100%', height: '100%', borderRadius: 18, overflow: 'hidden' }}>
      <Image source={src} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
    </View>
  );
}

/* ───── Cover-Flow 3D carousel ─────
 *
 * `position` is a SharedValue that represents the fractional carousel index
 * (e.g. 0.0 = centred on slide 0, 0.5 = halfway between 0 and 1). Every slide
 * derives its transform from `position - i`, so dragging your finger moves
 * ALL the slides at once in real time — not just at release. When the user
 * lets go, position springs to the nearest integer.
 */
const SlideCard = ({ position, i, n, child, onTap }) => {
  const aStyle = useAnimatedStyle(() => {
    // shortest signed offset to centre (handles position growing unbounded)
    let o = (((i - position.value) % n) + n) % n;
    if (o > n / 2) o -= n;
    const abs = Math.abs(o);
    const far = abs >= 2;
    const dir = o < 0 ? -1 : 1;
    // Interpolate translation/scale/rotation continuously for natural feel.
    const tx = abs >= 1 ? dir * CARD_W * 0.7 : dir * CARD_W * 0.7 * abs;
    const sc = far ? 0.6 : abs >= 1 ? 0.82 : 1 - abs * 0.18;
    const rot = abs >= 1 ? dir * -40 : dir * -40 * abs;
    return {
      transform: [
        { perspective: 1100 },
        { translateX: tx },
        { rotateY: `${rot}deg` },
        { scale: sc },
      ],
      opacity: far ? 0 : 1,
      zIndex: abs < 0.5 ? 5 : 3,
    };
  });
  const dimStyle = useAnimatedStyle(() => {
    let o = (((i - position.value) % n) + n) % n;
    if (o > n / 2) o -= n;
    const abs = Math.abs(o);
    return { opacity: abs >= 2 ? 0 : Math.min(0.22, abs * 0.22) };
  });
  return (
    <Animated.View style={[{ position: 'absolute', width: CARD_W, height: CARD_H }, aStyle]}>
      <Pressable onPress={onTap} style={{ flex: 1 }}>
        {child}
        <Animated.View pointerEvents="none" style={[{ position: 'absolute', inset: 0, width: '100%', height: '100%', backgroundColor: '#000', borderRadius: 18 }, dimStyle]} />
      </Pressable>
    </Animated.View>
  );
};

function BalanceCarousel({ hidden, setHidden, onDeposit, go }) {
  const items = [
    { kind: 'balance' },
    { kind: 'slide', src: SLIDES.s2, url: 'https://www.youtube.com/watch?v=GPlT-fm38QI' },
    { kind: 'slide', src: SLIDES.s3, url: 'https://www.bancoguayaquil.com/conocenos/accionistas/' },
    { kind: 'slide', src: SLIDES.s4, url: 'https://www.futurocasadevalores.com/comunidad/premium/' },
  ];
  const n = items.length;
  const position = useSharedValue(0);
  const dragStart = useSharedValue(0);
  const [index, setIndex] = useState(0); // mirror for dot indicator

  // Spring to a RAW target (may be < 0 or >= n) so the animation always takes
  // the SHORT path — e.g. slide 4 → slide 1 rolls forward through the seam
  // instead of rewinding all the way back. Dot index = wrapped value.
  const snap = (target) => {
    position.value = withSpring(target, { damping: 18, stiffness: 160, mass: 0.7 }, (finished) => {
      if (finished) runOnJS(setIndex)((((target % n) + n) % n));
    });
  };
  // Jump to slide `i` by the nearest direction from where we are right now.
  const goToDot = (i) => {
    const cur = position.value;
    let target = i;
    while (target - cur > n / 2) target -= n;
    while (cur - target > n / 2) target += n;
    snap(target);
  };

  const pan = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .failOffsetY([-15, 15])
    .onStart(() => { dragStart.value = position.value; })
    .onUpdate((e) => {
      // 1 full card width = move by 1 slide
      position.value = dragStart.value - e.translationX / (CARD_W * 0.9);
    })
    .onEnd((e) => {
      // project a short flick so a quick swipe advances one slide
      const projected = position.value - (e.velocityX / (CARD_W * 0.9)) * 0.15;
      const target = Math.round(projected);
      runOnJS(snap)(target);
    });

  const handleTap = (item) => {
    if (item.kind === 'balance') return go('portfolio');
    if (item.url) Linking.openURL(item.url);
  };

  return (
    <View style={{ marginTop: 4 }}>
      <GestureDetector gesture={pan}>
        <Animated.View style={{ height: CARD_H, alignItems: 'center', justifyContent: 'center' }}>
          {items.map((it, i) => (
            <SlideCard
              key={i}
              position={position}
              i={i}
              n={n}
              child={
                it.kind === 'balance'
                  ? <BalanceFace hidden={hidden} setHidden={setHidden} onDeposit={onDeposit} go={go} />
                  : <SlideFace src={it.src} />
              }
              onTap={() => {
                const curWrapped = (((Math.round(position.value) % n) + n) % n);
                if (curWrapped === i) handleTap(it);
                else goToDot(i);
              }}
            />
          ))}
        </Animated.View>
      </GestureDetector>
      <View style={{ flexDirection: 'row', gap: 7, justifyContent: 'center', marginTop: 14 }}>
        {items.map((_, i) => (
          <Pressable key={i} onPress={() => goToDot(i)}>
            <View style={{
              width: i === index ? 18 : 6, height: 6, borderRadius: 99,
              backgroundColor: i === index ? C.purple : C.g300,
            }} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

/* ───── Home screen ───── */
export function HomeScreen({ onStock, onProduct, go, onSeeStocks, onSeeFixed, onDeposit }) {
  const C = useTheme();
  const [hidden, setHidden] = useState(false);
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <BalanceCarousel hidden={hidden} setHidden={setHidden} onDeposit={onDeposit} go={go} />

        <View style={{ marginTop: 28 }}>
          <SectionTitle action={<FButton variant="ghost" size="sm" onPress={onSeeFixed}>Ver todos</FButton>}>Destacados</SectionTitle>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}>
          {ISSUERS.slice(0, 3).map((p) => (
            <Pressable key={p.id} onPress={() => onProduct(p)} style={{ width: 210, backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, padding: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Monogram text={p.mono} size={36} idx={p.idx} />
                <FBadge kind="rating">{p.rating}</FBadge>
              </View>
              <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 14, color: C.navy, marginTop: 12, lineHeight: 18 }}>{p.name}</Text>
              <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 2 }}>{p.type}</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 14 }}>
                <View>
                  <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g600 }}>Ganancia</Text>
                  <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 18, color: C.success }}>{p.gain.toFixed(2)}%</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g600 }}>Plazo</Text>
                  <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 14, color: C.navy }}>{p.days} días</Text>
                </View>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        <View style={{ marginTop: 28 }}>
          <SectionTitle action={<FButton variant="ghost" size="sm" onPress={onSeeStocks}>Ver todos</FButton>}>Mercado accionario</SectionTitle>
        </View>
        <View style={{ backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, overflow: 'hidden' }}>
          {STOCKS.slice(0, 4).map((s, i) => <StockRow key={s.id} s={s} onPress={() => onStock(s)} last={i === 3} />)}
        </View>
      </ScrollView>
    </View>
  );
}

export function StockRow({ s, onPress, last }) {
  return (
    <Pressable onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: last ? 0 : 1, borderBottomColor: C.g100 }}>
      <Monogram text={s.mono} size={36} radius={99} idx={s.idx} />
      <View style={{ flex: 1 }}>
        <Text numberOfLines={1} style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 14, color: C.navy }}>{s.name}</Text>
        <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 2 }}>{s.ticker}</Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 14, color: C.navy }}>{money(s.price)}</Text>
        <View style={{ marginTop: 2 }}><Delta value={s.change} /></View>
      </View>
      <Icon name="caret-right" size={16} color={C.g400} />
    </Pressable>
  );
}
