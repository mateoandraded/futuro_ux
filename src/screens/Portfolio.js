// Portfolio.js — Renta variable / Renta fija / Composición (donut)
import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import Animated, { FadeIn, FadeInDown, useReducedMotion } from 'react-native-reanimated';
import Svg, { Circle as SvgCircle } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from '../components/Icon';
import { C, FONT, money, pct } from '../theme';
import { Monogram, InteractiveChart, Delta, Tri } from '../components/Primitives';
import { GlowOrb } from '../components/GlowOrbs';
import { HOLDINGS, PORTFOLIO_RANGE_SERIES } from '../data';

function BalanceCard({ hidden, setHidden }) {
  const totalCurrent = HOLDINGS.reduce((s, h) => s + h.value, 0);
  const totalInitial = HOLDINGS.reduce((s, h) => s + h.value / (1 + h.change / 100), 0);
  const totalGain = totalCurrent - totalInitial;
  const totalGainPct = (totalGain / totalInitial) * 100;

  return (
    <View style={{ borderRadius: 18, overflow: 'hidden', backgroundColor: '#04043d', padding: 20 }}>
      <LinearGradient colors={['#0a0a5e', '#06064f', '#040436']} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} start={{ x: 0.5, y: 0 }} end={{ x: 0.5, y: 1 }} />
      <GlowOrb color="#6518f8" alpha={0.55} size={240} left={-90} top={-140} />
      <GlowOrb color="#008aff" alpha={0.45} size={220} right={-100} bottom={-140} />
      <View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 12, letterSpacing: 0.8, color: 'rgba(255,255,255,0.55)' }}>BALANCE TOTAL</Text>
          <Pressable onPress={() => setHidden((h) => !h)} style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.07)', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={hidden ? 'eye-slash' : 'eye'} size={18} color="rgba(255,255,255,0.7)" />
          </Pressable>
        </View>
        <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 36, color: '#fff', marginTop: 12 }}>{hidden ? '••••••' : money(totalCurrent)}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Tri up={totalGain >= 0} color={totalGain >= 0 ? '#4ff0bd' : C.error} size={10} />
            <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 13, color: totalGain >= 0 ? '#4ff0bd' : C.error }}>
              {Math.abs(totalGainPct).toFixed(2)}%
            </Text>
          </View>
          <Text style={{ fontFamily: FONT.body, fontSize: 13, color: 'rgba(255,255,255,0.40)' }}>
            {totalGain >= 0 ? '+' : '-'}{money(Math.abs(totalGain))} histórico
          </Text>
        </View>
        <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.08)', marginVertical: 14 }} />
        <View style={{ flexDirection: 'row' }}>
          {[
            { k: 'Inversión', v: money(totalInitial) },
            { k: 'Ganancia', v: money(totalGain) },
            { k: 'Rentabilidad', v: pct(totalGainPct) },
          ].map((it, i) => (
            <React.Fragment key={it.k}>
              {i > 0 ? <View style={{ width: 1, height: 30, backgroundColor: 'rgba(255,255,255,0.10)', marginTop: 2 }} /> : null}
              <View style={{ flex: 1, alignItems: 'center' }}>
                <Text style={{ fontFamily: FONT.body, fontSize: 11, color: 'rgba(255,255,255,0.45)', marginBottom: 5 }}>{it.k}</Text>
                <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 15, color: '#fff' }}>{hidden ? '••••' : it.v}</Text>
              </View>
            </React.Fragment>
          ))}
        </View>
      </View>
    </View>
  );
}

function TopTabs({ active, onChange }) {
  const tabs = ['Renta variable', 'Renta fija', 'Composición'];
  return (
    <View style={{ flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: C.g200, marginTop: 4 }}>
      {tabs.map((t) => {
        const on = active === t;
        return (
          <Pressable key={t} onPress={() => onChange(t)} style={{ flex: 1, paddingTop: 12, paddingBottom: 10, alignItems: 'center' }}>
            <Text style={{ fontFamily: FONT.body, fontWeight: on ? '700' : '500', fontSize: 13, color: on ? C.navy : C.g500 }}>{t}</Text>
            {on ? <View style={{ position: 'absolute', bottom: -1, left: '15%', right: '15%', height: 2.5, borderRadius: 2, backgroundColor: C.purple }} /> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const RANGES = ['1M', '3M', '6M', '1A', 'TODO'];

function RentaVariableList({ onInstrument }) {
  const stocks = HOLDINGS.filter((h) => h.ticker !== 'Renta fija');
  const [range, setRange] = useState('TODO');
  const [scrub, setScrub] = useState(null);
  const reduced = useReducedMotion();
  const series = PORTFOLIO_RANGE_SERIES[range];
  const startV = series[0];
  const endV = series[series.length - 1];
  const rangeUp = endV - startV >= 0;
  const shownV = scrub ? scrub.value : endV;
  const shownPct = ((shownV - startV) / startV) * 100;

  const selectRange = (r) => { setScrub(null); setRange(r); };

  return (
    <View style={{ marginTop: 20 }}>
      <View style={{ backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, paddingVertical: 16, marginBottom: 20 }}>
        <View style={{ paddingHorizontal: 16, flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
          <View>
            <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 11, letterSpacing: 1, color: C.g500 }}>DESEMPEÑO</Text>
            <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 20, color: C.navy, marginTop: 4 }}>{money(shownV)}</Text>
            <View style={{ marginTop: 2 }}><Delta value={Number(shownPct.toFixed(2))} /></View>
          </View>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {RANGES.map((r) => {
              const on = r === range;
              return (
                <Pressable key={r} onPress={() => selectRange(r)} style={{ paddingHorizontal: 9, paddingVertical: 4, borderRadius: 99, backgroundColor: on ? C.purple : 'transparent' }}>
                  <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 11, color: on ? '#fff' : C.g400 }}>{r}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
        <View style={{ paddingHorizontal: 6, minHeight: 128 }}>
          {reduced ? (
            <InteractiveChart key={range} data={series} w={322} h={120} up={rangeUp} onScrub={setScrub} formatValue={(v) => money(v, 0)} />
          ) : (
            <Animated.View key={range} entering={FadeIn.duration(240)}>
              <InteractiveChart data={series} w={322} h={120} up={rangeUp} onScrub={setScrub} formatValue={(v) => money(v, 0)} />
            </Animated.View>
          )}
        </View>
      </View>

      <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 18, color: C.navy, marginBottom: 12 }}>Mis Acciones</Text>
      <View style={{ backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, overflow: 'hidden' }}>
        {stocks.map((s, i) => {
          const row = (
            <Pressable onPress={() => onInstrument?.(s)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: i === stocks.length - 1 ? 0 : 1, borderBottomColor: C.g100 }}>
              <Monogram text={s.mono} size={36} radius={99} idx={s.idx} />
              <View style={{ flex: 1 }}>
                <Text numberOfLines={1} style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 14, color: C.navy }}>{s.name}</Text>
                <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 2 }}>{s.units} acciones</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 14, color: C.navy }}>{money(s.value)}</Text>
                <View style={{ marginTop: 2 }}><Delta value={s.change} /></View>
              </View>
            </Pressable>
          );
          return reduced
            ? <View key={s.id}>{row}</View>
            : <Animated.View key={s.id} entering={FadeInDown.delay(Math.min(i, 8) * 45).duration(280)}>{row}</Animated.View>;
        })}
      </View>
    </View>
  );
}

const DONUT_COLORS = ['#6518f8', '#008aff', '#d500cf', '#00c48c', '#15158f', '#ffab00', '#7b61ff'];

function ComposicionChart() {
  const [view, setView] = useState('clase'); // 'clase' | 'empresa'
  const [sel, setSel] = useState(null);      // selected segment index | null
  const total = HOLDINGS.reduce((s, h) => s + h.value, 0);

  const segments = useMemo(() => {
    if (view === 'clase') {
      const stocksValue = HOLDINGS.filter((h) => h.ticker !== 'Renta fija').reduce((s, h) => s + h.value, 0);
      const fixedValue = HOLDINGS.filter((h) => h.ticker === 'Renta fija').reduce((s, h) => s + h.value, 0);
      return [
        { key: 'acc', label: 'Acciones', val: stocksValue, color: C.blue, mono: null },
        { key: 'rf', label: 'Renta fija', val: fixedValue, color: C.purple, mono: null },
      ];
    }
    return HOLDINGS.slice().sort((a, b) => b.value - a.value).map((h, i) => ({
      key: h.id, label: h.name, val: h.value, color: DONUT_COLORS[i % DONUT_COLORS.length], mono: h.mono, idx: h.idx,
    }));
  }, [view]);

  const R = 62, CIRC = 2 * Math.PI * R;
  let cumulative = 0;
  const arcs = segments.map((s, i) => {
    const len = (s.val / total) * CIRC;
    const arc = { len, offset: -cumulative, color: s.color, i };
    cumulative += len;
    return arc;
  });
  const selSeg = sel != null ? segments[sel] : null;
  const switchView = (v) => { setSel(null); setView(v); };

  return (
    <View style={{ paddingTop: 20 }}>
      {/* Segmented control */}
      <View style={{ flexDirection: 'row', backgroundColor: C.g100, borderRadius: 999, padding: 3, gap: 3, marginBottom: 22 }}>
        {[{ id: 'clase', label: 'Por clase de activo' }, { id: 'empresa', label: 'Por empresa' }].map((t) => {
          const on = view === t.id;
          return (
            <Pressable key={t.id} onPress={() => switchView(t.id)} style={{ flex: 1, paddingVertical: 9, borderRadius: 999, backgroundColor: on ? C.surface : 'transparent' }}>
              <Text style={{ textAlign: 'center', fontFamily: FONT.body, fontWeight: on ? '700' : '500', fontSize: 13, color: on ? C.navy : C.g600 }}>{t.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <View style={{ alignItems: 'center', marginBottom: 22 }}>
        <View style={{ width: 168, height: 168 }}>
          <Svg width={168} height={168} viewBox="0 0 168 168" style={{ transform: [{ rotate: '-90deg' }] }}>
            <SvgCircle cx={84} cy={84} r={R} fill="none" stroke={C.g100} strokeWidth={16} />
            {arcs.map((a) => (
              <SvgCircle
                key={a.i} cx={84} cy={84} r={R} fill="none" stroke={a.color}
                strokeWidth={sel === a.i ? 22 : 16}
                strokeDasharray={`${a.len} ${CIRC - a.len}`}
                strokeDashoffset={a.offset}
                strokeLinecap="butt"
                opacity={sel == null || sel === a.i ? 1 : 0.25}
              />
            ))}
          </Svg>
          <View style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 }} pointerEvents="none">
            <Text numberOfLines={1} style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 22, color: C.navy }}>{money(selSeg ? selSeg.val : total, 0)}</Text>
            <Text numberOfLines={1} style={{ fontFamily: FONT.body, fontSize: 11, color: C.g500, marginTop: 2 }}>{selSeg ? `${((selSeg.val / total) * 100).toFixed(1)}% · ${selSeg.label}` : 'Valor total'}</Text>
          </View>
        </View>
      </View>

      {/* Legend / breakdown — tap a row to highlight its slice */}
      <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 18, color: C.navy, marginBottom: 12 }}>
        {view === 'clase' ? 'Distribución por clase' : 'Distribución por empresa'}
      </Text>
      <View style={{ backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, overflow: 'hidden' }}>
        {segments.map((s, i) => {
          const on = sel === i;
          return (
            <Pressable key={s.key} onPress={() => setSel(on ? null : i)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16, backgroundColor: on ? C.purple50 : 'transparent', borderBottomWidth: i === segments.length - 1 ? 0 : 1, borderBottomColor: C.g100 }}>
              {s.mono ? (
                <Monogram text={s.mono} size={32} radius={8} idx={s.idx} />
              ) : (
                <View style={{ width: 14, height: 14, borderRadius: 4, backgroundColor: s.color }} />
              )}
              <Text style={{ flex: 1, fontFamily: FONT.body, fontWeight: '500', fontSize: 14, color: C.navy }}>{s.label}</Text>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 14, color: C.navy }}>{((s.val / total) * 100).toFixed(1)}%</Text>
                <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 12, color: C.g500, marginTop: 2 }}>{money(s.val)}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function RentaFijaList({ onInstrument }) {
  const fixed = HOLDINGS.filter((h) => h.ticker === 'Renta fija');
  return (
    <View style={{ marginTop: 20 }}>
      <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 18, color: C.navy, marginBottom: 12 }}>Títulos Activos</Text>
      <View style={{ gap: 12 }}>
        {fixed.map((f) => {
          const initial = f.value / (1 + f.change / 100);
          return (
            <Pressable key={f.id} onPress={() => onInstrument?.(f)} style={{ backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, padding: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <Monogram text={f.mono} size={40} radius={8} idx={f.idx} />
                <View>
                  <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 14, color: C.navy }}>{f.name}</Text>
                  <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.success, marginTop: 2 }}>Activo • Vence en 72 días</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', backgroundColor: C.navy50, borderRadius: 12, padding: 12 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g600, marginBottom: 4 }}>Invertido</Text>
                  <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 15, color: C.navy }}>{money(initial)}</Text>
                </View>
                <View style={{ width: 1, backgroundColor: C.g200, marginHorizontal: 12 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g600, marginBottom: 4 }}>Tasa anual</Text>
                  <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 15, color: C.success }}>{f.change.toFixed(2)}%</Text>
                </View>
                <View style={{ width: 1, backgroundColor: C.g200, marginHorizontal: 12 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g600, marginBottom: 4 }}>Al final</Text>
                  <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 15, color: C.navy }}>{money(f.value)}</Text>
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function QuickAction({ icon, label, onPress }) {
  return (
    <Pressable onPress={onPress} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 44, borderRadius: 12, backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200 }}>
      <Icon name={icon} size={18} color={C.purple} />
      <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 14, color: C.navy }}>{label}</Text>
    </Pressable>
  );
}

export function PortfolioScreen({ onInstrument, onMovements, onDeposit }) {
  const [hidden, setHidden] = useState(false);
  const [tab, setTab] = useState('Renta variable');
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={{ paddingHorizontal: 20, backgroundColor: C.bg }}>
        <TopTabs active={tab} onChange={setTab} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ paddingTop: 16 }}>
          <BalanceCard hidden={hidden} setHidden={setHidden} />
        </View>
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
          <QuickAction icon="plus" label="Depositar" onPress={onDeposit} />
          <QuickAction icon="clock-counter-clockwise" label="Movimientos" onPress={onMovements} />
        </View>
        {tab === 'Renta variable' && <RentaVariableList onInstrument={onInstrument} />}
        {tab === 'Renta fija' && <RentaFijaList onInstrument={onInstrument} />}
        {tab === 'Composición' && <ComposicionChart />}
      </ScrollView>
    </View>
  );
}
