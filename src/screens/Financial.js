// Financial.js — Phase 4: BankAccount, Assets, Liabilities, Income, PEP
import React, { useState } from 'react';
import { View, Text, ScrollView, Modal, Pressable, StyleSheet } from 'react-native';
import Icon from '../components/Icon';
import { C, FONT } from '../theme';
import { FButton } from '../components/Primitives';
import {
  FInput, FSelect, FYesNo, UploadZone, InfoCard, RangeSelectorSheet,
  OnboardingProgress, OnboardingHeader, BottomAction,
} from '../components/OnboardingPrimitives';
import { ECUADOR_BANKS, OCCUPATIONS } from '../data';

/* ─── Bank account ─── */
export function BankAccountScreen({ onBack, onNext }) {
  const [form, setForm] = useState({ docStatus: 'empty', bank: '', accountType: '', accountNumber: '' });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const [showSource, setShowSource] = useState(false);

  const handleDoc = (source) => {
    setShowSource(false);
    if (source === 'cancel') return;
    set('docStatus', 'uploading');
    setTimeout(() => set('docStatus', 'done'), 1200);
  };
  const canSubmit = form.docStatus === 'done' && form.bank && form.accountType && form.accountNumber;

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <OnboardingProgress phase={4} step={1} totalSteps={5} />
      <OnboardingHeader title="Cuenta bancaria" subtitle="Vincula tu cuenta bancaria para depositar y retirar fondos." onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 11, letterSpacing: 1, color: C.g500, marginBottom: 10 }}>ESTADO DE CUENTA RECIENTE</Text>
        <UploadZone label="Sube tu estado de cuenta bancario" status={form.docStatus} onPress={() => setShowSource(true)} icon="file-pdf" />
        <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g400, marginTop: 6, paddingLeft: 4 }}>Foto o PDF del último estado de cuenta</Text>
        <View style={{ height: 1, backgroundColor: C.g100, marginVertical: 10 }} />
        <View style={{ gap: 14 }}>
          <FSelect label="Banco / institución financiera" value={form.bank} onChange={(v) => set('bank', v)} options={ECUADOR_BANKS} />
          <FSelect label="Tipo de cuenta" value={form.accountType} onChange={(v) => set('accountType', v)} options={['Cuenta de ahorros','Cuenta corriente']} />
          <FInput label="Número de cuenta" value={form.accountNumber} onChange={(v) => set('accountNumber', v)} type="tel" placeholder="Ingresa el número de cuenta" icon="hash" />
        </View>
        <View style={{ marginTop: 18 }}>
          <InfoCard icon="shield-check" color={C.success}>Tu información bancaria se almacena de forma encriptada y solo se usa para transferencias autorizadas por ti.</InfoCard>
        </View>
      </ScrollView>
      <BottomAction>
        <FButton variant="primary" size="lg" block disabled={!canSubmit} onPress={onNext}>Continuar</FButton>
      </BottomAction>

      <Modal transparent visible={showSource} animationType="fade" onRequestClose={() => handleDoc('cancel')}>
        <Pressable onPress={() => handleDoc('cancel')} style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(5,5,79,0.40)', justifyContent: 'flex-end' }]}>
          <Pressable onPress={(e) => e.stopPropagation()} style={{ backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, paddingBottom: 36 }}>
            <View style={{ width: 36, height: 4, borderRadius: 99, backgroundColor: C.g300, alignSelf: 'center', marginBottom: 20 }} />
            <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 20, color: C.navy, marginBottom: 16 }}>Subir estado de cuenta</Text>
            <View style={{ gap: 10 }}>
              {[['camera', 'Tomar foto', 'camera'], ['file-pdf', 'Seleccionar PDF', 'pdf'], ['image', 'Elegir de galería', 'gallery']].map(([ic, lb, k]) => (
                <Pressable key={k} onPress={() => handleDoc(k)} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: C.g200 }}>
                  <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: C.purple50, alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={ic} size={20} color={C.purple} />
                  </View>
                  <Text style={{ flex: 1, fontFamily: FONT.body, fontWeight: '500', fontSize: 15, color: C.navy }}>{lb}</Text>
                  <Icon name="caret-right" size={16} color={C.g400} />
                </Pressable>
              ))}
            </View>
            <View style={{ marginTop: 14 }}>
              <FButton variant="ghost" size="md" block onPress={() => handleDoc('cancel')}>Cancelar</FButton>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

/* ─── Asset / Liability category card ─── */
function AssetCategory({ icon, label, desc, value, onPress }) {
  return (
    <Pressable onPress={onPress} style={{
      flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16,
      borderRadius: 12, borderWidth: 1, borderColor: value ? C.purple : C.g200,
      backgroundColor: value ? C.purple50 : '#fff',
    }}>
      <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: value ? 'rgba(101,24,248,0.12)' : C.g100, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={20} color={value ? C.purple : C.g600} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 15, color: C.navy }}>{label}</Text>
        <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 2 }}>{value || desc}</Text>
      </View>
      <Icon name="caret-right" size={16} color={C.g400} />
    </Pressable>
  );
}

/* ─── Assets ─── */
export function AssetsScreen({ onBack, onNext }) {
  const [a, setA] = useState({ realEstate: '', vehicles: '', other: '', otherDesc: '' });
  const set = (k, v) => setA((s) => ({ ...s, [k]: v }));
  const [active, setActive] = useState(null);
  const canSubmit = a.realEstate && a.vehicles && a.other;

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <OnboardingProgress phase={4} step={2} totalSteps={5} />
      <OnboardingHeader title="Declaración de activos" subtitle="Selecciona el rango aproximado del valor de tus activos en cada categoría." onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <InfoCard icon="lock" color={C.purple}>
          <Text style={{ fontFamily: FONT.body, fontSize: 13, lineHeight: 19, color: C.g700 }}>
            Esta información es <Text style={{ color: C.navy, fontWeight: '700' }}>confidencial</Text> y requerida por la SCVS para cumplimiento normativo. Solo se usa para ofrecerte productos relevantes.
          </Text>
        </InfoCard>
        <View style={{ gap: 12, marginTop: 16 }}>
          <AssetCategory icon="house" label="Bienes inmuebles" desc="Casas, departamentos, terrenos, locales comerciales" value={a.realEstate} onPress={() => setActive('realEstate')} />
          <AssetCategory icon="car" label="Vehículos" desc="Autos, motos, camiones" value={a.vehicles} onPress={() => setActive('vehicles')} />
          <AssetCategory icon="package" label="Otros activos" desc="Ahorros, inversiones, joyas, equipos, electrodomésticos" value={a.other} onPress={() => setActive('other')} />
        </View>
        {a.other && a.other !== 'Ninguno' ? (
          <View style={{ marginTop: 14 }}>
            <FInput label="Describe tus otros activos (opcional)" value={a.otherDesc} onChange={(v) => set('otherDesc', v)} placeholder="Ej: Ahorros bancarios, equipo de trabajo" />
          </View>
        ) : null}
      </ScrollView>
      <BottomAction>
        <FButton variant="primary" size="lg" block disabled={!canSubmit} onPress={onNext}>Continuar</FButton>
      </BottomAction>
      <RangeSelectorSheet
        visible={!!active}
        title={active === 'realEstate' ? 'Bienes inmuebles' : active === 'vehicles' ? 'Vehículos' : 'Otros activos'}
        value={a[active]}
        onSelect={(v) => { set(active, v); setActive(null); }}
        onClose={() => setActive(null)}
      />
    </View>
  );
}

/* ─── Liabilities ─── */
export function LiabilitiesScreen({ onBack, onNext }) {
  const [l, setL] = useState({ bankLoans: '', creditCard: '', other: '', otherDesc: '' });
  const set = (k, v) => setL((s) => ({ ...s, [k]: v }));
  const [active, setActive] = useState(null);
  const canSubmit = l.bankLoans && l.creditCard && l.other;

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <OnboardingProgress phase={4} step={3} totalSteps={5} />
      <OnboardingHeader title="Declaración de pasivos" subtitle="Selecciona el rango aproximado de tus deudas actuales." onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <View style={{ gap: 12 }}>
          <AssetCategory icon="bank" label="Préstamos bancarios" desc="Créditos hipotecarios, vehiculares, de consumo" value={l.bankLoans} onPress={() => setActive('bankLoans')} />
          <AssetCategory icon="credit-card" label="Deuda de tarjetas de crédito" desc="Saldos pendientes en tarjetas" value={l.creditCard} onPress={() => setActive('creditCard')} />
          <AssetCategory icon="handshake" label="Otras deudas" desc="Préstamos comerciales, personales, etc." value={l.other} onPress={() => setActive('other')} />
        </View>
        {l.other && l.other !== 'Ninguno' ? (
          <View style={{ marginTop: 14 }}>
            <FInput label="Describe tus otras deudas (opcional)" value={l.otherDesc} onChange={(v) => set('otherDesc', v)} placeholder="Ej: Préstamo familiar" />
          </View>
        ) : null}
      </ScrollView>
      <BottomAction>
        <FButton variant="primary" size="lg" block disabled={!canSubmit} onPress={onNext}>Continuar</FButton>
      </BottomAction>
      <RangeSelectorSheet
        visible={!!active}
        title={active === 'bankLoans' ? 'Préstamos bancarios' : active === 'creditCard' ? 'Tarjetas de crédito' : 'Otras deudas'}
        value={l[active]}
        onSelect={(v) => { set(active, v); setActive(null); }}
        onClose={() => setActive(null)}
      />
    </View>
  );
}

/* ─── Income ─── */
export function IncomeScreen({ onBack, onNext }) {
  const [f, setF] = useState({ occupation: '', monthlyIncome: '', monthlyExpenses: '', otherIncome: '', fundsOrigin: '' });
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));
  const canSubmit = f.occupation && f.monthlyIncome && f.monthlyExpenses && f.fundsOrigin;

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <OnboardingProgress phase={4} step={4} totalSteps={5} />
      <OnboardingHeader title="Ingresos y actividad" subtitle="Cuéntanos sobre tu actividad económica e ingresos mensuales." onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <View style={{ gap: 14 }}>
          <FSelect label="Actividad económica / ocupación" value={f.occupation} onChange={(v) => set('occupation', v)} options={OCCUPATIONS} />
          <FInput label="Ingresos mensuales (USD)" value={f.monthlyIncome} onChange={(v) => set('monthlyIncome', v)} type="decimal" placeholder="Ej: 2500" icon="currency-dollar" />
          <FInput label="Gastos mensuales (USD)" value={f.monthlyExpenses} onChange={(v) => set('monthlyExpenses', v)} type="decimal" placeholder="Ej: 1800" icon="currency-dollar" />
          <FInput label="Otros ingresos (USD)" value={f.otherIncome} onChange={(v) => set('otherIncome', v)} type="decimal" placeholder="Ej: 500 (opcional)" icon="currency-dollar" />
          <FInput label="Origen de los fondos a invertir" value={f.fundsOrigin} onChange={(v) => set('fundsOrigin', v)} placeholder="Ej: Ahorros de actividad laboral" />
        </View>
        <View style={{ marginTop: 18 }}>
          <InfoCard icon="info">Esta información ayuda a Futuro a ofrecerte productos de inversión adecuados a tu perfil financiero.</InfoCard>
        </View>
      </ScrollView>
      <BottomAction>
        <FButton variant="primary" size="lg" block disabled={!canSubmit} onPress={onNext}>Continuar</FButton>
      </BottomAction>
    </View>
  );
}

/* ─── PEP ─── */
export function PEPScreen({ onBack, onNext }) {
  const [pep, setPep] = useState({ q1: false, q2: false, q3: false, q4: false });
  const set = (k, v) => setPep((p) => ({ ...p, [k]: v }));
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <OnboardingProgress phase={4} step={5} totalSteps={5} />
      <OnboardingHeader title="Declaración PEP" subtitle="Persona Expuesta Políticamente — requerido por regulación antilavado" onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <InfoCard icon="shield-check" color={C.purple}>
          <Text style={{ fontFamily: FONT.body, fontSize: 13, lineHeight: 19, color: C.g700 }}>
            La regulación financiera requiere esta declaración. Para la mayoría de personas, la respuesta es <Text style={{ color: C.navy, fontWeight: '700' }}>No</Text> en todas las preguntas.
          </Text>
        </InfoCard>
        <View style={{ marginTop: 16 }}>
          <FYesNo value={pep.q1} onChange={(v) => set('q1', v)} label="¿Desempeñas o has desempeñado funciones públicas o cargos de gobierno en Ecuador o en el extranjero?" />
          <FYesNo value={pep.q2} onChange={(v) => set('q2', v)} label="¿Has sido considerado como una figura políticamente prominente dentro o fuera de Ecuador?" />
          <FYesNo value={pep.q3} onChange={(v) => set('q3', v)} label="¿Eres familiar (hasta 2do grado de consanguinidad) de una Persona Expuesta Políticamente?" />
          <FYesNo value={pep.q4} onChange={(v) => set('q4', v)} label="¿Trabajas directamente con una Persona Expuesta Políticamente?" />
        </View>
      </ScrollView>
      <BottomAction>
        <FButton variant="primary" size="lg" block onPress={onNext}>Continuar</FButton>
      </BottomAction>
    </View>
  );
}
