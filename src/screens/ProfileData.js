// ProfileData.js — the screens behind the Profile "Mi información" widgets and
// a few menu items. They surface (and let you edit) the data captured during
// onboarding — which is exactly what the "verificación en proceso" reviewer
// checks — plus the risk-profile picker, the benefits page and the generated
// documents list. All prefilled with realistic data; saving shows a toast.
import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import Animated, { FadeInDown, useReducedMotion } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from '../components/Icon';
import { C, FONT, money } from '../theme';
import { FHeader, FButton, FBadge, Monogram } from '../components/Primitives';
import { FInput, FSelect, FYesNo } from '../components/OnboardingPrimitives';
import { GlowOrb } from '../components/GlowOrbs';
import { ECUADOR_PROVINCES, OCCUPATIONS, RANGE_OPTIONS } from '../data';

function BottomSave({ onPress, label = 'Guardar cambios' }) {
  return (
    <View style={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 20, backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.g100 }}>
      <FButton variant="primary" size="lg" icon="check" block onPress={onPress}>{label}</FButton>
    </View>
  );
}

function Note({ children }) {
  return (
    <View style={{ backgroundColor: C.navy50, borderRadius: 12, padding: 14, marginTop: 18, flexDirection: 'row', gap: 10 }}>
      <Icon name="info" size={18} color={C.blue} style={{ marginTop: 1 }} />
      <Text style={{ flex: 1, fontFamily: FONT.body, fontSize: 13, lineHeight: 19, color: C.g700 }}>{children}</Text>
    </View>
  );
}

/* ─── Datos personales ─── */
export function PersonalDataScreen({ onBack, onToast }) {
  const [f, setF] = useState({
    nombres: 'Washington Javier', apellidos: 'Arellano Mendoza', cedula: '0102030405',
    nacimiento: '12/03/1985', nacionalidad: 'Ecuatoriana', estadoCivil: 'Casado',
    genero: 'Masculino', provincia: 'Pichincha', ciudad: 'Quito',
    direccion: 'Av. Amazonas N34-120 y Av. República', telefono: '0991234567',
  });
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }));
  return (
    <View style={{ flex: 1, backgroundColor: C.surface }}>
      <FHeader title="Datos personales" onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ gap: 14, marginTop: 6 }}>
          <FInput label="Nombres" value={f.nombres} onChange={set('nombres')} />
          <FInput label="Apellidos" value={f.apellidos} onChange={set('apellidos')} />
          <FInput label="Cédula / RUC" value={f.cedula} onChange={set('cedula')} type="tel" />
          <FInput label="Fecha de nacimiento" value={f.nacimiento} onChange={set('nacimiento')} />
          <FSelect label="Estado civil" value={f.estadoCivil} onChange={set('estadoCivil')} options={['Soltero/a', 'Casado', 'Divorciado/a', 'Viudo/a', 'Unión libre']} />
          <FSelect label="Género" value={f.genero} onChange={set('genero')} options={['Masculino', 'Femenino', 'Prefiero no decir']} />
          <FInput label="Nacionalidad" value={f.nacionalidad} onChange={set('nacionalidad')} />
          <FSelect label="Provincia" value={f.provincia} onChange={set('provincia')} options={ECUADOR_PROVINCES} />
          <FInput label="Ciudad" value={f.ciudad} onChange={set('ciudad')} />
          <FInput label="Dirección de domicilio" value={f.direccion} onChange={set('direccion')} />
          <FInput label="Teléfono celular" value={f.telefono} onChange={set('telefono')} type="tel" />
        </View>
        <Note>Estos datos serán verificados por tu asesor. Mantén tu información al día para no retrasar la habilitación de tu cuenta.</Note>
      </ScrollView>
      <BottomSave onPress={() => { onToast && onToast('Datos personales actualizados'); onBack && onBack(); }} />
    </View>
  );
}

/* ─── Datos financieros ─── */
export function FinancialDataScreen({ onBack, onToast }) {
  const [f, setF] = useState({
    ocupacion: 'Empleado privado', empresa: 'Tecnología Andina S.A.', cargo: 'Gerente de Operaciones',
    ingreso: '$5,001 – $10,000', patrimonio: '$50,001 – $100,000', origen: 'Salario y honorarios profesionales',
    pep: false,
  });
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }));
  return (
    <View style={{ flex: 1, backgroundColor: C.surface }}>
      <FHeader title="Datos financieros" onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ gap: 14, marginTop: 6 }}>
          <FSelect label="Ocupación" value={f.ocupacion} onChange={set('ocupacion')} options={OCCUPATIONS} />
          <FInput label="Empresa / Negocio" value={f.empresa} onChange={set('empresa')} />
          <FInput label="Cargo" value={f.cargo} onChange={set('cargo')} />
          <FSelect label="Ingreso mensual" value={f.ingreso} onChange={set('ingreso')} options={RANGE_OPTIONS} />
          <FSelect label="Patrimonio aproximado" value={f.patrimonio} onChange={set('patrimonio')} options={RANGE_OPTIONS} />
          <FInput label="Origen de fondos" value={f.origen} onChange={set('origen')} />
        </View>
        <View style={{ marginTop: 10 }}>
          <FYesNo label="¿Es usted una Persona Expuesta Políticamente (PEP)?" value={f.pep} onChange={set('pep')} />
        </View>
        <Note>Tu información financiera respalda tu perfil de inversionista y los límites operativos de tu cuenta.</Note>
      </ScrollView>
      <BottomSave onPress={() => { onToast && onToast('Datos financieros actualizados'); onBack && onBack(); }} />
    </View>
  );
}

/* ─── Cuenta bancaria ─── */
const BANK_ACCOUNTS = [
  { id: 1, bank: 'Banco Pichincha', mono: 'BP', idx: 5, type: 'Cuenta de ahorros', number: '****4821', holder: 'Washington Arellano', primary: true, status: 'Verificada' },
  { id: 2, bank: 'Banco Guayaquil', mono: 'BG', idx: 0, type: 'Cuenta corriente', number: '****7653', holder: 'Washington Arellano', primary: false, status: 'Verificada' },
];
export function BankAccountsScreen({ onBack, onToast }) {
  const [primary, setPrimary] = useState(1);
  const reduced = useReducedMotion();
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <FHeader title="Cuenta bancaria" onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600, marginTop: 6, marginBottom: 14, lineHeight: 19 }}>
          Estas son las cuentas registradas para depositar y retirar. Tus retiros se acreditan a la cuenta principal.
        </Text>
        <View style={{ gap: 12 }}>
          {BANK_ACCOUNTS.map((a, i) => {
            const isPrimary = primary === a.id;
            const card = (
              <View style={{ backgroundColor: C.surface, borderWidth: 1.5, borderColor: isPrimary ? C.purple : C.g200, borderRadius: 16, padding: 16 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <Monogram text={a.mono} size={44} radius={99} idx={a.idx} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 15, color: C.navy }}>{a.bank}</Text>
                    <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 2 }}>{a.type} · {a.number}</Text>
                  </View>
                  <FBadge kind="pos">{a.status}</FBadge>
                </View>
                <View style={{ height: 1, backgroundColor: C.g100, marginVertical: 12 }} />
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <View>
                    <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g600 }}>Titular</Text>
                    <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 13, color: C.navy, marginTop: 2 }}>{a.holder}</Text>
                  </View>
                  {isPrimary ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.purple50, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 }}>
                      <Icon name="check-circle" size={15} fill color={C.purple} />
                      <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 12, color: C.purple }}>Principal</Text>
                    </View>
                  ) : (
                    <Pressable onPress={() => { setPrimary(a.id); onToast && onToast(`${a.bank} es ahora tu cuenta principal`); }} style={{ borderWidth: 1.5, borderColor: C.g300, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 }}>
                      <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 12, color: C.g700 }}>Hacer principal</Text>
                    </Pressable>
                  )}
                </View>
              </View>
            );
            return reduced ? <View key={a.id}>{card}</View> : <Animated.View key={a.id} entering={FadeInDown.delay(i * 60).duration(300)}>{card}</Animated.View>;
          })}
        </View>
        <Pressable onPress={() => onToast && onToast('Verificaremos tu nueva cuenta en 24h')} style={{ marginTop: 16, height: 52, borderRadius: 14, borderWidth: 1.5, borderStyle: 'dashed', borderColor: C.g300, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 }}>
          <Icon name="plus" size={18} color={C.purple} />
          <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 14, color: C.purple }}>Agregar cuenta bancaria</Text>
        </Pressable>
        <Note>Solo puedes registrar cuentas a tu nombre. La verificación toma hasta 24 horas.</Note>
      </ScrollView>
    </View>
  );
}

/* ─── Perfil de riesgo / Mi perfil de inversión ─── */
const RISK_PROFILES = [
  { id: 'conservador', name: 'Conservador', icon: 'shield-check', range: '3% – 5%', desc: 'Prioriza preservar tu capital. Mayoría en renta fija de alta calificación.', mix: 'Renta fija 90% · Acciones 10%' },
  { id: 'moderado', name: 'Moderado', icon: 'scales', range: '5% – 8%', desc: 'Equilibrio entre estabilidad y crecimiento. Diversificación amplia.', mix: 'Renta fija 65% · Acciones 35%' },
  { id: 'balanceado', name: 'Balanceado', icon: 'chart-pie-slice', range: '8% – 12%', desc: 'Buscas crecimiento aceptando fluctuaciones moderadas.', mix: 'Renta fija 45% · Acciones 55%' },
  { id: 'agresivo', name: 'Agresivo', icon: 'rocket-launch', range: '12% – 18%', desc: 'Máximo crecimiento de largo plazo, tolerando alta volatilidad.', mix: 'Renta fija 20% · Acciones 80%' },
];
export function RiskProfileScreen({ onBack, onToast }) {
  const [sel, setSel] = useState('moderado');
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <FHeader title="Perfil de inversión" onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600, marginTop: 6, marginBottom: 14, lineHeight: 19 }}>
          Tu perfil define las recomendaciones y la mezcla de instrumentos que verás. Elige el que mejor describe tus objetivos.
        </Text>
        <View style={{ gap: 12 }}>
          {RISK_PROFILES.map((p) => {
            const on = sel === p.id;
            return (
              <Pressable key={p.id} onPress={() => setSel(p.id)} style={{ backgroundColor: on ? C.purple50 : C.surface, borderWidth: 1.5, borderColor: on ? C.purple : C.g200, borderRadius: 16, padding: 16 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: on ? C.purple : C.g100, alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={p.icon} size={20} color={on ? '#fff' : C.g600} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 17, color: C.navy }}>{p.name}</Text>
                    <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 1 }}>Rentabilidad esperada {p.range} anual</Text>
                  </View>
                  <View style={{ width: 24, height: 24, borderRadius: 12, borderWidth: on ? 7 : 2, borderColor: on ? C.purple : C.g300, backgroundColor: C.surface }} />
                </View>
                <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g700, marginTop: 12, lineHeight: 19 }}>{p.desc}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10 }}>
                  <Icon name="chart-pie-slice" size={14} color={C.g500} />
                  <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 12, color: C.g600 }}>{p.mix}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>
        <Note>Puedes cambiar tu perfil en cualquier momento; tu asesor validará el cambio antes de aplicarlo.</Note>
      </ScrollView>
      <BottomSave label="Guardar perfil" onPress={() => { const p = RISK_PROFILES.find((x) => x.id === sel); onToast && onToast(`Perfil actualizado a ${p.name}`); onBack && onBack(); }} />
    </View>
  );
}

/* ─── Mis beneficios ─── */
const BENEFITS = [
  { icon: 'headset', title: 'Asesor financiero dedicado', desc: 'Un experto asignado para acompañar tus decisiones de inversión.' },
  { icon: 'trend-up', title: 'Comisiones reducidas', desc: '0.35% por operación bursátil, la tarifa más baja de tu segmento.' },
  { icon: 'star', title: 'Acceso a emisiones exclusivas', desc: 'Participa primero en colocaciones de renta fija premium.' },
  { icon: 'lightning', title: 'Retiros prioritarios', desc: 'Tus retiros se procesan en menos de 2 horas hábiles.' },
  { icon: 'chart-bar', title: 'Reportes premium', desc: 'Análisis mensual de tu portafolio y proyecciones personalizadas.' },
  { icon: 'gift', title: 'Programa de referidos', desc: 'Gana $25 en saldo por cada amigo que invierta con Futuro.' },
];
export function BenefitsScreen({ onBack, onToast }) {
  const reduced = useReducedMotion();
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <FHeader title="Mis beneficios" onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={{ borderRadius: 18, overflow: 'hidden', backgroundColor: '#04043d', padding: 20, marginTop: 6 }}>
          <LinearGradient colors={['#6518f8', '#4a0ec0', '#06064f']} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
          <GlowOrb color="#d500cf" alpha={0.45} size={220} right={-90} top={-120} />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Icon name="crown-simple" size={18} fill color="#ffd54a" />
            <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 12, letterSpacing: 1, color: '#ffd54a' }}>FUTURO PREMIUM</Text>
          </View>
          <Text style={{ fontFamily: FONT.disp, fontWeight: '700', fontSize: 22, color: '#fff', marginTop: 12 }}>Tu plan activo</Text>
          <Text style={{ fontFamily: FONT.body, fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 6, lineHeight: 19 }}>
            Desbloqueaste todos los beneficios al mantener más de {money(10000, 0)} invertidos.
          </Text>
        </View>
        <View style={{ gap: 12, marginTop: 16 }}>
          {BENEFITS.map((b, i) => {
            const row = (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, padding: 16 }}>
                <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: C.purple50, alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name={b.icon} size={21} color={C.purple} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 14, color: C.navy }}>{b.title}</Text>
                  <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g600, marginTop: 3, lineHeight: 17 }}>{b.desc}</Text>
                </View>
                <Icon name="check-circle" size={20} fill color={C.success} />
              </View>
            );
            return reduced ? <View key={b.title}>{row}</View> : <Animated.View key={b.title} entering={FadeInDown.delay(Math.min(i, 8) * 45).duration(300)}>{row}</Animated.View>;
          })}
        </View>
        <View style={{ marginTop: 18 }}>
          <FButton variant="primary" size="lg" icon="share-network" block onPress={() => onToast && onToast('Enlace de referido copiado')}>Invitar a un amigo</FButton>
        </View>
      </ScrollView>
    </View>
  );
}

/* ─── Documentos habilitantes generados ─── */
const DOCUMENTS = [
  { id: 'd1', name: 'Contrato de inversión', date: '02 may 2026', size: '248 KB' },
  { id: 'd2', name: 'Ficha de cliente (KYC)', date: '02 may 2026', size: '180 KB' },
  { id: 'd3', name: 'Anexo de perfil de riesgo', date: '02 may 2026', size: '96 KB' },
  { id: 'd4', name: 'Comprobante de apertura de cuenta', date: '03 may 2026', size: '120 KB' },
  { id: 'd5', name: 'Reporte tributario 2025', date: '15 ene 2026', size: '312 KB' },
  { id: 'd6', name: 'Estado de cuenta — mayo 2026', date: '01 jun 2026', size: '204 KB' },
];
export function DocumentsScreen({ onBack, onToast }) {
  const reduced = useReducedMotion();
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <FHeader title="Documentos generados" onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600, marginTop: 6, marginBottom: 14, lineHeight: 19 }}>
          Documentos legales y comprobantes generados por tu actividad en Futuro. Toca cualquiera para descargarlo.
        </Text>
        <View style={{ backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, overflow: 'hidden' }}>
          {DOCUMENTS.map((d, i) => {
            const row = (
              <Pressable onPress={() => onToast && onToast(`Descargando ${d.name}…`)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: i === DOCUMENTS.length - 1 ? 0 : 1, borderBottomColor: C.g100 }}>
                <View style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: C.error100, alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="file-pdf" size={20} color={C.error} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 14, color: C.navy }}>{d.name}</Text>
                  <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 2 }}>PDF · {d.size} · {d.date}</Text>
                </View>
                <Icon name="download-simple" size={20} color={C.g500} />
              </Pressable>
            );
            return reduced ? <View key={d.id}>{row}</View> : <Animated.View key={d.id} entering={FadeInDown.delay(Math.min(i, 8) * 40).duration(280)}>{row}</Animated.View>;
          })}
        </View>
        <Note>Los documentos tienen validez legal y están firmados electrónicamente por Futuro Casa de Valores.</Note>
      </ScrollView>
    </View>
  );
}
