// FixedIncome.js — Fixed income (certificates / commercial paper) list + detail
import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput } from 'react-native';
import Icon from '../components/Icon';
import { C, FONT, money } from '../theme';
import {
  FHeader, FSearchBar, FBadge, Monogram, FButton, BottomSheet,
} from '../components/Primitives';
import { CERTIFICADOS, PAPEL_COMERCIAL } from '../data';

/* ── deterministic issuer profile + emission history (realistic mock) ── */
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function issuerProfile(p) {
  const rng = mulberry32(p.id * 31 + 7);
  const n = p.name.toLowerCase();
  let sector = 'Comercial';
  if (/banco|cooperativa|mutualista|crédito|produbanco|pichincha|amazonas/.test(n)) sector = 'Financiero';
  else if (/holcim|cemento/.test(n)) sector = 'Construcción';
  else if (/arroz|pofidel|agro/.test(n)) sector = 'Agroindustria';
  else if (/empacadora|empagran|granmar|camarón/.test(n)) sector = 'Acuacultura';
  const founded = 1962 + Math.floor(rng() * 45);
  const staff = (200 + Math.floor(rng() * 4800)).toLocaleString();
  const coverage = rng() > 0.5 ? 'Nacional' : 'Regional · Sierra y Costa';
  const offices = 8 + Math.floor(rng() * 90);
  const blurb = `${p.name} es una institución del sector ${sector.toLowerCase()} con presencia ${coverage.toLowerCase()} en Ecuador. Cuenta con una calificación de riesgo ${p.rating} otorgada por ${p.calificadora}, reflejo de su solidez patrimonial y capacidad de pago. Sus emisiones de ${p.type.toLowerCase()} están inscritas en el Catastro Público del Mercado de Valores y son supervisadas por la Superintendencia de Compañías, Valores y Seguros.`;
  return { sector, founded, staff, coverage, offices, blurb };
}

function emissionHistory(p) {
  const rng = mulberry32(p.id * 17 + 3);
  const years = [2026, 2024, 2023, 2021];
  return years.map((year, i) => {
    const monto = Math.round((p.montoDisp * (0.6 + rng() * 0.9)) / 1000) * 1000;
    const tasa = (p.gain + (rng() - 0.5) * 1.4).toFixed(2);
    return { year, type: p.type, monto, tasa, status: i === 0 ? 'Vigente' : 'Pagada' };
  });
}

export function FixedIncomeListScreen({ onBack, onProduct }) {
  const [tab, setTab] = useState('cd');
  const [q, setQ] = useState('');
  const [byYield, setByYield] = useState(false);
  const items = tab === 'cd' ? CERTIFICADOS : PAPEL_COMERCIAL;
  const filtered = useMemo(() => {
    const arr = items.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
    return byYield ? [...arr].sort((a, b) => b.gain - a.gain) : arr;
  }, [items, q, byYield]);

  return (
    <View style={{ flex: 1, backgroundColor: C.surface }}>
      <FHeader title="Alternativas de inversión" onBack={onBack}
        action={<Pressable onPress={() => setByYield((v) => !v)} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: byYield ? C.purple : C.g100, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="funnel" size={20} color={byYield ? '#fff' : C.g700} fill={byYield} /></Pressable>}
      />
      <View style={{ paddingHorizontal: 20 }}>
        <View style={{ flexDirection: 'row', backgroundColor: C.g100, borderRadius: 999, padding: 3, gap: 3 }}>
          {[{ id: 'cd', label: 'Certificados de depósito' }, { id: 'pc', label: 'Papel comercial' }].map((t) => {
            const on = tab === t.id;
            return (
              <Pressable key={t.id} onPress={() => { setTab(t.id); setQ(''); }} style={{ flex: 1, paddingVertical: 10, paddingHorizontal: 8, borderRadius: 999, backgroundColor: on ? '#fff' : 'transparent' }}>
                <Text numberOfLines={1} style={{ textAlign: 'center', fontFamily: FONT.body, fontWeight: on ? '700' : '500', fontSize: 13, color: on ? C.navy : C.g600 }}>{t.label}</Text>
              </Pressable>
            );
          })}
        </View>
        <View style={{ marginTop: 14 }}>
          <FSearchBar placeholder="Buscar emisor" value={q} onChange={setQ} />
        </View>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 14, marginBottom: 10 }}>
          {filtered.length} instrumento{filtered.length !== 1 ? 's' : ''}{byYield ? ' · ordenados por rentabilidad' : ''}
        </Text>
        <View style={{ gap: 12 }}>
          {filtered.map((p) => <ProductCard key={p.id} p={p} onPress={() => onProduct(p)} />)}
        </View>
      </ScrollView>
    </View>
  );
}

function ProductCard({ p, onPress }) {
  return (
    <View style={{ backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, padding: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Monogram text={p.mono} size={40} idx={p.idx} />
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 15, color: C.navy, lineHeight: 20 }}>{p.name}</Text>
          <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 2 }}>{p.type}</Text>
        </View>
        <FBadge kind="rating">{p.rating}</FBadge>
      </View>
      <View style={{ height: 1, backgroundColor: C.g100, marginVertical: 14 }} />
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <MiniStat k="Inversión mín." v={money(p.min)} />
        <MiniStat k="Ganancia" v={p.gain.toFixed(2) + '%'} accent />
        <MiniStat k="Plazo" v={'desde ' + p.days + 'd'} />
      </View>
      <View style={{ height: 1, backgroundColor: C.g100, marginVertical: 14 }} />
      <Pressable onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
        <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 13, color: C.purple }}>Ver detalle</Text>
        <Icon name="arrow-right" size={14} color={C.purple} />
      </Pressable>
    </View>
  );
}

function MiniStat({ k, v, accent }) {
  return (
    <View style={{ flex: 1 }}>
      <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g600, lineHeight: 14 }}>{k}</Text>
      <Text style={{ fontFamily: FONT.mono, fontWeight: accent ? '700' : '500', fontSize: 14, color: accent ? C.success : C.navy, marginTop: 3 }}>{v}</Text>
    </View>
  );
}

export function FixedIncomeDetailScreen({ p, onBack, onInvest, onShare }) {
  const [activeTab, setActiveTab] = useState('resumen');
  const [showCalc, setShowCalc] = useState(false);
  const [calcAmount, setCalcAmount] = useState(p.min.toString());
  const [calcDays, setCalcDays] = useState(p.days.toString());
  const tabs = ['Resumen', 'Conóceme', 'Historia', 'Calificación'];
  const tabIds = ['resumen', 'conoceme', 'historia', 'calificacion'];
  const profile = useMemo(() => issuerProfile(p), [p]);
  const history = useMemo(() => emissionHistory(p), [p]);
  const calcGanancia = () => {
    const amt = parseFloat(calcAmount) || 0;
    const d = parseInt(calcDays) || p.days;
    return amt * (p.gain / 100) * (d / 365);
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.surface }}>
      <FHeader title="" onBack={onBack}
        action={<Pressable onPress={onShare} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: C.g100, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="share-network" size={20} color={C.g700} /></Pressable>}
      />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 96 }} showsVerticalScrollIndicator={false}>
        <View style={{ alignItems: 'center' }}>
          <Monogram text={p.mono} size={56} radius={14} idx={p.idx} />
          <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 20, color: C.navy, marginTop: 14, textAlign: 'center' }}>{p.name}</Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
            <View style={{ height: 22, paddingHorizontal: 8, borderRadius: 999, backgroundColor: C.g100, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 11, color: C.g600 }}>{p.type}</Text>
            </View>
            <FBadge kind="rating">{p.rating}</FBadge>
          </View>
          <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 8 }}>Actualizado: {p.updated}</Text>
        </View>

        <View style={{ flexDirection: 'row', marginTop: 24, borderBottomWidth: 2, borderBottomColor: C.g100 }}>
          {tabs.map((t, i) => {
            const on = activeTab === tabIds[i];
            return (
              <Pressable key={tabIds[i]} onPress={() => setActiveTab(tabIds[i])} style={{ flex: 1, paddingVertical: 10, borderBottomWidth: on ? 2 : 0, borderBottomColor: C.purple, marginBottom: -2 }}>
                <Text style={{ textAlign: 'center', fontFamily: FONT.body, fontWeight: on ? '700' : '500', fontSize: 13, color: on ? C.purple : C.g500 }}>{t}</Text>
              </Pressable>
            );
          })}
        </View>

        {activeTab === 'resumen' && (
          <View style={{ marginTop: 18 }}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              <IndicatorCell icon="wallet" label="Monto disponible" value={money(p.montoDisp)} />
              <IndicatorCell icon="coins" label="Monto mín. a invertir" value={money(p.min)} />
              <IndicatorCell icon="shield-check" label="Garantía" value={p.garantia} small />
              <IndicatorCell icon="calendar" label="Pago interés" value={p.pagoInteres} />
              <IndicatorCell icon="money" label="Pago capital" value={p.pagoCapital} />
              <IndicatorCell icon="star" label="Calificación" value={p.rating} />
            </View>
            <View style={{ backgroundColor: C.navy50, borderRadius: 12, padding: 14, marginTop: 18, flexDirection: 'row', gap: 10 }}>
              <Icon name="info" size={18} color={C.blue} style={{ marginTop: 1 }} />
              <Text style={{ flex: 1, fontFamily: FONT.body, fontSize: 13, lineHeight: 19, color: C.g700 }}>
                <Text style={{ color: C.navy, fontWeight: '700' }}>Calificadora: </Text>{p.calificadora}
              </Text>
            </View>
          </View>
        )}

        {activeTab === 'conoceme' && (
          <View style={{ marginTop: 18 }}>
            <Text style={{ fontFamily: FONT.body, fontSize: 14, color: C.g700, lineHeight: 21 }}>{profile.blurb}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
              <IndicatorCell icon="buildings" label="Sector" value={profile.sector} small />
              <IndicatorCell icon="calendar" label="Fundación" value={String(profile.founded)} />
              <IndicatorCell icon="map-pin" label="Cobertura" value={profile.coverage} small />
              <IndicatorCell icon="users" label="Colaboradores" value={profile.staff} />
              <IndicatorCell icon="storefront" label="Oficinas" value={String(profile.offices)} />
              <IndicatorCell icon="shield-check" label="Calificación" value={p.rating} />
            </View>
            <View style={{ backgroundColor: C.navy50, borderRadius: 12, padding: 14, marginTop: 18, flexDirection: 'row', gap: 10 }}>
              <Icon name="info" size={18} color={C.blue} style={{ marginTop: 1 }} />
              <Text style={{ flex: 1, fontFamily: FONT.body, fontSize: 13, lineHeight: 19, color: C.g700 }}>
                Emisor supervisado por la Superintendencia de Compañías, Valores y Seguros del Ecuador.
              </Text>
            </View>
          </View>
        )}

        {activeTab === 'historia' && (
          <View style={{ marginTop: 18 }}>
            <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600, marginBottom: 14 }}>
              Emisiones inscritas de {p.name} en el Mercado de Valores.
            </Text>
            <View style={{ backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, overflow: 'hidden' }}>
              {history.map((h, i) => (
                <View key={h.year} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: i === history.length - 1 ? 0 : 1, borderBottomColor: C.g100 }}>
                  <View style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: C.navy50, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 13, color: C.navy }}>{h.year}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 14, color: C.navy }}>{h.type}</Text>
                    <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 2 }}>Tasa {h.tasa}% · {money(h.monto, 0)}</Text>
                  </View>
                  <FBadge kind={h.status === 'Vigente' ? 'new' : 'flat'}>{h.status}</FBadge>
                </View>
              ))}
            </View>
          </View>
        )}

        {activeTab === 'calificacion' && (
          <View style={{ marginTop: 20, alignItems: 'center', paddingVertical: 16 }}>
            <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: C.navy50, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontFamily: FONT.disp, fontWeight: '700', fontSize: 28, color: C.navy }}>{p.rating}</Text>
            </View>
            <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600, marginTop: 12 }}>Calificación de riesgo</Text>
            <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 14, color: C.navy, marginTop: 4 }}>{p.calificadora}</Text>
          </View>
        )}
      </ScrollView>

      <Pressable onPress={() => setShowCalc(true)} style={{
        position: 'absolute', bottom: 96, right: 20, width: 52, height: 52, borderRadius: 26,
        backgroundColor: C.surface, borderWidth: 1.5, borderColor: C.purple, alignItems: 'center', justifyContent: 'center',
        shadowColor: C.navy, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.16, shadowRadius: 10, elevation: 5,
      }}>
        <Icon name="calculator" size={22} color={C.purple} />
      </Pressable>

      <View style={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 20, backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.g100 }}>
        <FButton variant="primary" size="lg" icon="trend-up" block onPress={onInvest}>Invertir desde {money(p.min)}</FButton>
      </View>

      <BottomSheet open={showCalc} onClose={() => setShowCalc(false)} title="Calculadora">
        <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600, marginBottom: 16 }}>Simula tu inversión en {p.name}</Text>
        <CalcInput label="Monto a invertir" value={calcAmount} onChange={(v) => setCalcAmount(v.replace(/[^0-9.]/g, ''))} prefix="$" />
        <CalcInput label="Plazo (días)" value={calcDays} onChange={(v) => setCalcDays(v.replace(/[^0-9.]/g, ''))} />
        <View style={{ backgroundColor: C.g50, borderRadius: 12, padding: 16, marginTop: 16 }}>
          <CalcRow k="Tasa" v={p.gain.toFixed(2) + '%'} />
          <CalcRow k="Ganancia estimada" v={money(calcGanancia())} accent />
          <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 8 }} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 14, color: C.navy }}>Total al vencimiento</Text>
            <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 16, color: C.navy }}>{money((parseFloat(calcAmount) || 0) + calcGanancia())}</Text>
          </View>
        </View>
      </BottomSheet>
    </View>
  );
}

function IndicatorCell({ icon, label, value, small }) {
  return (
    <View style={{ width: '31%', backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 14, padding: 12, gap: 6 }}>
      <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: C.purple50, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={16} color={C.purple} />
      </View>
      <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g600, lineHeight: 14 }}>{label}</Text>
      <Text style={{ fontFamily: small ? FONT.body : FONT.mono, fontWeight: '600', fontSize: small ? 12 : 14, color: C.navy, lineHeight: 18 }}>{value}</Text>
    </View>
  );
}

function CalcInput({ label, value, onChange, prefix }) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g600, marginBottom: 6 }}>{label}</Text>
      <View style={{ height: 48, borderRadius: 8, borderWidth: 1, borderColor: C.g200, backgroundColor: C.surface, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14 }}>
        {prefix ? <Text style={{ fontFamily: FONT.mono, fontSize: 16, color: C.g500, marginRight: 4 }}>{prefix}</Text> : null}
        <TextInput
          value={value}
          onChangeText={onChange}
          keyboardType="decimal-pad"
          style={{ flex: 1, fontFamily: FONT.mono, fontWeight: '500', fontSize: 16, color: C.navy, paddingVertical: 0 }}
        />
      </View>
    </View>
  );
}

function CalcRow({ k, v, accent }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
      <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600 }}>{k}</Text>
      <Text style={{ fontFamily: FONT.mono, fontWeight: accent ? '700' : '500', fontSize: 14, color: accent ? C.success : C.navy }}>{v}</Text>
    </View>
  );
}
