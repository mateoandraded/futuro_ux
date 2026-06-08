// Stocks.js — Stock list + detail with an interactive, period-aware chart.
import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import Animated, { FadeIn, FadeInDown, useReducedMotion } from 'react-native-reanimated';
import Icon from '../components/Icon';
import { C, FONT, money } from '../theme';
import {
  FHeader, FSearchBar, FChip, Delta, Monogram, InteractiveChart, FButton,
} from '../components/Primitives';
import { STOCKS, SORT_OPTIONS } from '../data';

/* ── deterministic helpers for synthesized chart data + indicators ── */
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Each range ends exactly at the current price; short ranges follow the recent
// 48h direction, long ranges trend up like a real blue-chip history.
const PERIOD_CFG = {
  '1M': { n: 24, trend: 0.03, vol: 0.010, follow: true },
  '3M': { n: 30, trend: 0.06, vol: 0.020, follow: true },
  '6M': { n: 32, trend: 0.11, vol: 0.030, follow: false },
  '1A': { n: 30, trend: 0.19, vol: 0.050, follow: false },
  '5A': { n: 26, trend: 0.92, vol: 0.090, follow: false },
};

function buildSeries(stock, period) {
  const cfg = PERIOD_CFG[period];
  const sign = cfg.follow ? (stock.change >= 0 ? 1 : -1) : 1;
  const trend = cfg.trend * sign;
  const end = stock.price;
  const start = end / (1 + trend);
  const rng = mulberry32(stock.id * 1000 + cfg.n);
  const pts = [];
  for (let i = 0; i < cfg.n; i++) {
    const t = i / (cfg.n - 1);
    const base = start + (end - start) * t;
    const noise = (rng() - 0.5) * 2 * cfg.vol * end * (1 - Math.abs(t - 0.5) * 0.5);
    pts.push(Math.max(0.01, base + noise));
  }
  pts[0] = start;
  pts[pts.length - 1] = end;
  return pts;
}

function buildIndicators(s) {
  const rng = mulberry32(s.id * 7 + 13);
  const pe = 8 + rng() * 14;
  const pb = 0.8 + rng() * 2.3;
  const roe = (s.ingresos[3] / s.patrimonio[3]) * 100;
  const margin = 12 + rng() * 16;
  const dyield = 2 + rng() * 4;
  const beta = 0.6 + rng() * 0.8;
  const eps = s.price / pe;
  return [
    { k: 'P/U (P/E)', v: pe.toFixed(1) + '×' },
    { k: 'P/VL (P/B)', v: pb.toFixed(2) + '×' },
    { k: 'ROE', v: roe.toFixed(1) + '%' },
    { k: 'Margen neto', v: margin.toFixed(1) + '%' },
    { k: 'Rent. dividendo', v: dyield.toFixed(2) + '%' },
    { k: 'BPA (EPS)', v: money(eps) },
    { k: 'Beta', v: beta.toFixed(2) },
    { k: 'Cap. bursátil', v: money(s.activos[3], 0) },
    { k: 'Máx. 52 sem.', v: money(s.price * (1.08 + rng() * 0.12)) },
    { k: 'Mín. 52 sem.', v: money(s.price * (0.78 + rng() * 0.1)) },
  ];
}

export function StockListScreen({ onBack, onStock }) {
  const [q, setQ] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const reduced = useReducedMotion();
  const list = useMemo(() => {
    let arr = STOCKS.filter((s) => s.name.toLowerCase().includes(q.toLowerCase()) || s.ticker.toLowerCase().includes(q.toLowerCase()));
    if (sortBy === 'name') arr.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'price') arr.sort((a, b) => b.price - a.price);
    else if (sortBy === 'change') arr.sort((a, b) => b.change - a.change);
    return arr;
  }, [q, sortBy]);

  const cycleSort = () => {
    const ids = SORT_OPTIONS.map((o) => o.id);
    setSortBy((cur) => ids[(ids.indexOf(cur) + 1) % ids.length]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.surface }}>
      <FHeader title="Mercado accionario" onBack={onBack}
        action={<Pressable onPress={cycleSort} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: C.g100, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="sliders-horizontal" size={20} color={C.g700} /></Pressable>}
      />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ marginTop: 4 }}>
          <FSearchBar placeholder="Buscar emisor o ticker" value={q} onChange={setQ} />
        </View>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
          {SORT_OPTIONS.map((o) => (
            <FChip key={o.id} selected={sortBy === o.id} onPress={() => setSortBy(o.id)}>{o.label}</FChip>
          ))}
        </View>
        <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 16, marginBottom: 8 }}>
          {list.length} emisor{list.length !== 1 ? 'es' : ''}
        </Text>
        <View style={{ backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, overflow: 'hidden' }}>
          {list.map((s, i) => {
            const row = (
              <Pressable onPress={() => onStock(s)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: i === list.length - 1 ? 0 : 1, borderBottomColor: C.g100 }}>
                <Monogram text={s.mono} size={40} radius={99} idx={s.idx} />
                <View style={{ flex: 1 }}>
                  <Text numberOfLines={1} style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 14, color: C.navy }}>{s.name}</Text>
                  <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 2 }}>{s.ticker}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 15, color: C.navy }}>{money(s.price)}</Text>
                  <View style={{ marginTop: 2 }}><Delta value={s.change} /></View>
                </View>
                <Icon name="caret-right" size={16} color={C.g400} />
              </Pressable>
            );
            return reduced
              ? <View key={s.id}>{row}</View>
              : <Animated.View key={s.id} entering={FadeInDown.delay(Math.min(i, 8) * 40).duration(280)}>{row}</Animated.View>;
          })}
        </View>
      </ScrollView>
    </View>
  );
}

export function StockDetailScreen({ s, onBack, onQuote, onShare }) {
  const [period, setPeriod] = useState('1M');
  const [activeTab, setActiveTab] = useState('acciones');
  const [scrub, setScrub] = useState(null);
  const reduced = useReducedMotion();
  const periods = ['1M', '3M', '6M', '1A', '5A'];
  const tabs = ['Acciones', 'Información financiera', 'Indicadores'];
  const tabIds = ['acciones', 'info', 'indicadores'];
  const years = ['2020', '2021', '2022', '2023'];

  const series = useMemo(() => buildSeries(s, period), [s, period]);
  const startV = series[0];
  const endV = series[series.length - 1];
  const periodUp = endV - startV >= 0;
  const shownV = scrub ? scrub.value : endV;
  const shownPct = ((shownV - startV) / startV) * 100;
  const indicators = useMemo(() => buildIndicators(s), [s]);

  const selectPeriod = (p) => { setScrub(null); setPeriod(p); };

  return (
    <View style={{ flex: 1, backgroundColor: C.surface }}>
      <FHeader title="" onBack={onBack}
        action={<Pressable onPress={onShare} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: C.g100, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="share-network" size={20} color={C.g700} /></Pressable>}
      />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Monogram text={s.mono} size={48} radius={99} idx={s.idx} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 16, color: C.navy, lineHeight: 20 }}>{s.name}</Text>
            <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g500, marginTop: 2 }}>{s.ticker} · Bolsa de Valores de Quito</Text>
          </View>
        </View>

        <View style={{ marginTop: 20 }}>
          <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 36, color: C.navy }}>{money(shownV)}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 }}>
            <Delta value={Number(shownPct.toFixed(2))} size={14} withBg />
            <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g500 }}>{scrub ? 'en este punto' : 'en ' + period}</Text>
          </View>
        </View>

        <View style={{ marginTop: 18, minHeight: 176 }}>
          {reduced ? (
            <InteractiveChart key={period} data={series} w={356} h={170} up={periodUp} onScrub={setScrub} />
          ) : (
            <Animated.View key={period} entering={FadeIn.duration(260)}>
              <InteractiveChart data={series} w={356} h={170} up={periodUp} onScrub={setScrub} />
            </Animated.View>
          )}
        </View>
        <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g500, marginTop: 6, fontStyle: 'italic' }}>
          Desliza sobre la gráfica para ver el precio en cada punto
        </Text>

        <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
          {periods.map((pr) => <FChip key={pr} selected={period === pr} onPress={() => selectPeriod(pr)}>{pr}</FChip>)}
        </View>

        <View style={{ flexDirection: 'row', marginTop: 24, borderBottomWidth: 2, borderBottomColor: C.g100 }}>
          {tabs.map((t, i) => {
            const on = activeTab === tabIds[i];
            return (
              <Pressable key={tabIds[i]} onPress={() => setActiveTab(tabIds[i])} style={{ flex: 1, paddingVertical: 10, borderBottomWidth: on ? 2 : 0, borderBottomColor: C.purple, marginBottom: -2 }}>
                <Text numberOfLines={1} style={{ textAlign: 'center', fontFamily: FONT.body, fontWeight: on ? '700' : '500', fontSize: 13, color: on ? C.purple : C.g500 }}>{t}</Text>
              </Pressable>
            );
          })}
        </View>

        {activeTab !== 'indicadores' && (
          <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g400, marginTop: 12, fontStyle: 'italic' }}>Todos los valores expresados en miles</Text>
        )}

        {activeTab === 'acciones' && (
          <View style={{ marginTop: 8 }}>
            <Accordion title="Acciones disponibles" defaultOpen>
              <AccRow k="Máximo de compra" v={s.maxBuy + ' acciones'} />
              <AccRow k="Mínimo de compra" v={s.minBuy + ' acciones'} last />
            </Accordion>
            <Accordion title="Último precio ($)">
              <AccRow k="Precio actual" v={money(s.price)} last />
            </Accordion>
            <Accordion title="Dividendos en efectivo ($)">
              <AccRow k="2023" v={money(s.price * 0.04 * s.minBuy)} />
              <AccRow k="2022" v={money(s.price * 0.035 * s.minBuy)} last />
            </Accordion>
            <Accordion title="Dividendos en efectivo por acción ($)">
              <AccRow k="2023" v={money(s.price * 0.04)} />
              <AccRow k="2022" v={money(s.price * 0.035)} last />
            </Accordion>
          </View>
        )}

        {activeTab === 'info' && (
          <View style={{ marginTop: 8 }}>
            <Accordion title="Activos ($)" defaultOpen>
              {years.map((y, i) => <AccRow key={y} k={y} v={money(s.activos[i])} last={i === 3} />)}
            </Accordion>
            <Accordion title="Patrimonio ($)">
              {years.map((y, i) => <AccRow key={y} k={y} v={money(s.patrimonio[i])} last={i === 3} />)}
            </Accordion>
            <Accordion title="Capital ($)">
              {years.map((y, i) => <AccRow key={y} k={y} v={money(s.capital[i])} last={i === 3} />)}
            </Accordion>
            <Accordion title="Ingresos ($)">
              {years.map((y, i) => <AccRow key={y} k={y} v={money(s.ingresos[i])} last={i === 3} />)}
            </Accordion>
          </View>
        )}

        {activeTab === 'indicadores' && (
          <View style={{ marginTop: 16 }}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {indicators.map((it) => (
                <View key={it.k} style={{ width: '47.5%', backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 14, paddingVertical: 12, paddingHorizontal: 14 }}>
                  <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g600 }}>{it.k}</Text>
                  <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 17, color: C.navy, marginTop: 4 }}>{it.v}</Text>
                </View>
              ))}
            </View>
            <View style={{ backgroundColor: C.navy50, borderRadius: 12, padding: 14, marginTop: 14, flexDirection: 'row', gap: 10 }}>
              <Icon name="info" size={18} color={C.blue} style={{ marginTop: 1 }} />
              <Text style={{ flex: 1, fontFamily: FONT.body, fontSize: 13, lineHeight: 19, color: C.g700 }}>
                Indicadores calculados sobre los estados financieros auditados al cierre 2023. {s.ticker} cotiza a {indicators[0].v.replace('×', ' veces')} sus utilidades.
              </Text>
            </View>
          </View>
        )}

        <View style={{ height: 20 }} />
      </ScrollView>

      <View style={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 20, backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.g100 }}>
        <FButton variant="primary" size="lg" icon="currency-dollar" block onPress={onQuote}>Cotizar</FButton>
      </View>
    </View>
  );
}

function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <View style={{ borderBottomWidth: 1, borderBottomColor: C.g100 }}>
      <Pressable onPress={() => setOpen((o) => !o)} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14 }}>
        <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 14, color: C.navy }}>{title}</Text>
        <Icon name={open ? 'caret-up' : 'caret-down'} size={18} color={C.g500} />
      </Pressable>
      {open ? <View style={{ paddingBottom: 12 }}>{children}</View> : null}
    </View>
  );
}

function AccRow({ k, v, last }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: last ? 0 : 1, borderBottomColor: C.g50 }}>
      <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600 }}>{k}</Text>
      <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 13, color: C.navy }}>{v}</Text>
    </View>
  );
}
