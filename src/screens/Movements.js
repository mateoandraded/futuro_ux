// Movements.js — cash-account movements (Movimientos) + trading orders (Órdenes).
//
// These cover the part of the flow the prototype was missing: a record of every
// cash transaction (deposits, withdrawals, buys, dividends, interest, fees) that
// feeds the available balance, and the list of negotiation orders.
import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import Animated, { FadeInDown, useReducedMotion } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from '../components/Icon';
import { C, FONT, money } from '../theme';
import { FHeader, FChip, FBadge, Monogram } from '../components/Primitives';
import { GlowOrb } from '../components/GlowOrbs';
import { MOVEMENTS, ORDERS, STOCKS } from '../data';

// Built per-render so the colors follow the active (light/dark) palette.
const typeMeta = () => ({
  deposit:    { icon: 'arrow-down',  color: C.blue,    bg: C.info100,     label: 'Ingreso' },
  withdrawal: { icon: 'arrow-up',    color: C.navy,    bg: C.g100,        label: 'Egreso' },
  buy:        { icon: 'trend-up',    color: C.purple,  bg: C.purple50,    label: 'Inversión' },
  dividend:   { icon: 'coins',       color: C.success, bg: C.success100,  label: 'Dividendo' },
  interest:   { icon: 'percent',     color: C.success, bg: C.success100,  label: 'Interés' },
  fee:        { icon: 'receipt',     color: C.g600,    bg: C.g100,        label: 'Comisión' },
});

function Stagger({ index, children, reduced }) {
  if (reduced) return <View>{children}</View>;
  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 45).duration(300)}>
      {children}
    </Animated.View>
  );
}

export function MovementsScreen({ onBack, onDeposit }) {
  const [filter, setFilter] = useState('all'); // all | in | out
  const reduced = useReducedMotion();
  const TYPE_META = typeMeta();

  const filtered = useMemo(() => {
    if (filter === 'in') return MOVEMENTS.filter((m) => m.amount > 0);
    if (filter === 'out') return MOVEMENTS.filter((m) => m.amount < 0);
    return MOVEMENTS;
  }, [filter]);

  const totalIn = MOVEMENTS.filter((m) => m.amount > 0).reduce((s, m) => s + m.amount, 0);
  const totalOut = MOVEMENTS.filter((m) => m.amount < 0).reduce((s, m) => s + Math.abs(m.amount), 0);

  return (
    <View style={{ flex: 1, backgroundColor: C.surface }}>
      <FHeader title="Movimientos" onBack={onBack}
        action={
          <Pressable onPress={onDeposit} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: C.g100, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="plus" size={20} color={C.g700} />
          </Pressable>
        }
      />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        {/* Cash summary */}
        <View style={{ borderRadius: 18, overflow: 'hidden', backgroundColor: '#04043d', padding: 20, marginTop: 4 }}>
          <LinearGradient colors={['#0a0a5e', '#06064f', '#040436']} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} start={{ x: 0.5, y: 0 }} end={{ x: 0.5, y: 1 }} />
          <GlowOrb color="#6518f8" alpha={0.5} size={220} left={-90} top={-130} />
          <GlowOrb color="#008aff" alpha={0.4} size={200} right={-90} bottom={-120} />
          <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 12, letterSpacing: 0.8, color: 'rgba(255,255,255,0.55)' }}>SALDO EN EFECTIVO</Text>
          <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 34, color: '#fff', marginTop: 10 }}>{money(48250.75)}</Text>
          <View style={{ flexDirection: 'row', marginTop: 16, gap: 10 }}>
            <View style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: 12, padding: 12 }}>
              <Text style={{ fontFamily: FONT.body, fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>Ingresos</Text>
              <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 15, color: '#4ff0bd', marginTop: 3 }}>+{money(totalIn)}</Text>
            </View>
            <View style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: 12, padding: 12 }}>
              <Text style={{ fontFamily: FONT.body, fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>Egresos</Text>
              <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 15, color: '#fff', marginTop: 3 }}>-{money(totalOut)}</Text>
            </View>
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: 8, marginTop: 18 }}>
          <FChip selected={filter === 'all'} onPress={() => setFilter('all')}>Todos</FChip>
          <FChip selected={filter === 'in'} onPress={() => setFilter('in')}>Ingresos</FChip>
          <FChip selected={filter === 'out'} onPress={() => setFilter('out')}>Egresos</FChip>
        </View>

        <View style={{ marginTop: 16, backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, overflow: 'hidden' }}>
          {filtered.map((m, i) => {
            const meta = TYPE_META[m.type];
            const credit = m.amount >= 0;
            return (
              <Stagger key={m.id} index={i} reduced={reduced}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: i === filtered.length - 1 ? 0 : 1, borderBottomColor: C.g100 }}>
                  <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: meta.bg, alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={meta.icon} size={20} color={meta.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 14, color: C.navy }}>{m.title}</Text>
                    <Text numberOfLines={1} style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 2 }}>{m.ref}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 14, color: credit ? C.success : C.navy }}>
                      {credit ? '+' : '-'}{money(Math.abs(m.amount))}
                    </Text>
                    <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g400, marginTop: 3 }}>{m.date}</Text>
                  </View>
                </View>
              </Stagger>
            );
          })}
        </View>

        <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g400, textAlign: 'center', marginTop: 16, lineHeight: 16 }}>
          Los movimientos reflejan las transacciones liquidadas en tu cuenta de efectivo.
        </Text>
      </ScrollView>
    </View>
  );
}

const ORDER_STATUS = {
  executed:  { label: 'Ejecutada', kind: 'pos' },
  pending:   { label: 'Pendiente', kind: 'rating' },
  cancelled: { label: 'Cancelada', kind: 'flat' },
};

export function OrdersScreen({ onBack, onInstrument }) {
  const [filter, setFilter] = useState('all'); // all | executed | pending
  const reduced = useReducedMotion();

  const filtered = useMemo(() => {
    if (filter === 'executed') return ORDERS.filter((o) => o.status === 'executed');
    if (filter === 'pending') return ORDERS.filter((o) => o.status === 'pending');
    return ORDERS;
  }, [filter]);

  const openInstrument = (o) => {
    const stock = STOCKS.find((s) => s.ticker === o.ticker);
    if (stock && onInstrument) onInstrument(stock);
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.surface }}>
      <FHeader title="Órdenes de negociación" onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
          <FChip selected={filter === 'all'} onPress={() => setFilter('all')}>Todas</FChip>
          <FChip selected={filter === 'executed'} onPress={() => setFilter('executed')}>Ejecutadas</FChip>
          <FChip selected={filter === 'pending'} onPress={() => setFilter('pending')}>Pendientes</FChip>
        </View>

        <View style={{ gap: 12, marginTop: 16 }}>
          {filtered.map((o, i) => {
            const st = ORDER_STATUS[o.status];
            const total = o.units * o.price;
            return (
              <Stagger key={o.id} index={i} reduced={reduced}>
                <Pressable onPress={() => openInstrument(o)} style={{ backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, padding: 16 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <Monogram text={o.mono} size={40} radius={99} idx={o.idx} />
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 14, color: C.navy }}>{o.name}</Text>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 3 }}>
                        <View style={{ backgroundColor: o.side === 'buy' ? C.success100 : C.error100, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 }}>
                          <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 10, letterSpacing: 0.4, color: o.side === 'buy' ? C.success : C.error }}>{o.side === 'buy' ? 'COMPRA' : 'VENTA'}</Text>
                        </View>
                        <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500 }}>{o.ticker}</Text>
                      </View>
                    </View>
                    <FBadge kind={st.kind}>{st.label}</FBadge>
                  </View>
                  <View style={{ height: 1, backgroundColor: C.g100, marginVertical: 12 }} />
                  <View style={{ flexDirection: 'row' }}>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g600 }}>Cantidad</Text>
                      <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 14, color: C.navy, marginTop: 2 }}>{o.units.toLocaleString()}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g600 }}>Precio</Text>
                      <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 14, color: C.navy, marginTop: 2 }}>{money(o.price)}</Text>
                    </View>
                    <View style={{ flex: 1, alignItems: 'flex-end' }}>
                      <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g600 }}>Total</Text>
                      <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 14, color: C.navy, marginTop: 2 }}>{money(total)}</Text>
                    </View>
                  </View>
                  <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g400, marginTop: 10 }}>{o.date}</Text>
                </Pressable>
              </Stagger>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}
