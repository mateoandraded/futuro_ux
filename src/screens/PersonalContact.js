// PersonalContact.js — Personal info + Contact/address (Phase 3)
import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { C, FONT } from '../theme';
import { FButton } from '../components/Primitives';
import {
  FInput, FSelect, InfoCard, OnboardingProgress, OnboardingHeader, BottomAction,
} from '../components/OnboardingPrimitives';
import { ECUADOR_PROVINCES } from '../data';

export function PersonalInfoScreen({ onBack, onNext }) {
  const [form, setForm] = useState({
    cedula: '1712345678', dactilar: 'V4523874',
    firstName: 'María José', lastName: 'Andrade Vega',
    nationality: 'Ecuador', gender: '', birthDate: '', maritalStatus: '',
  });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const canSubmit = form.gender && form.birthDate && form.maritalStatus;

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <OnboardingProgress phase={3} step={1} totalSteps={2} />
      <OnboardingHeader title="Información personal" subtitle="Verificamos tus datos desde tu cédula. Revisa que estén correctos." onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <View style={{ gap: 14 }}>
          <InfoCard icon="scan" color={C.purple}>Datos extraídos automáticamente de tu cédula. Los campos bloqueados no pueden editarse.</InfoCard>
          <FInput label="Número de cédula" value={form.cedula} disabled icon="identification-card" />
          <FInput label="Código dactilar" value={form.dactilar} disabled icon="fingerprint" />
          <View style={{ height: 1, backgroundColor: C.g100, marginVertical: 4 }} />
          <FInput label="Nombres" value={form.firstName} onChange={(v) => set('firstName', v)} />
          <FInput label="Apellidos" value={form.lastName} onChange={(v) => set('lastName', v)} />
          <FSelect label="Nacionalidad" value={form.nationality} onChange={(v) => set('nationality', v)} options={['Ecuador','Colombia','Perú','Venezuela','Estados Unidos','Otro']} />
          <FSelect label="Género" value={form.gender} onChange={(v) => set('gender', v)} options={['Masculino','Femenino','No binario','Prefiero no decir']} />
          <FInput label="Fecha de nacimiento" value={form.birthDate} onChange={(v) => set('birthDate', v)} placeholder="DD/MM/AAAA" />
          <FSelect label="Estado civil" value={form.maritalStatus} onChange={(v) => set('maritalStatus', v)} options={['Soltero/a','Casado/a','Divorciado/a','Viudo/a','Unión de hecho']} />
        </View>
      </ScrollView>
      <BottomAction>
        <FButton variant="primary" size="lg" block disabled={!canSubmit} onPress={onNext}>Continuar</FButton>
      </BottomAction>
    </View>
  );
}

export function ContactInfoScreen({ onBack, onNext }) {
  const [form, setForm] = useState({ countryCode: '+593', phone: '', province: '', city: '', canton: '', parish: '', address: '', addressNum: '' });
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const cityOptions = {
    'Pichincha': ['Quito','Cayambe','Mejía','Pedro Moncayo','Rumiñahui','San Miguel de los Bancos','Pedro Vicente Maldonado','Puerto Quito'],
    'Guayas': ['Guayaquil','Durán','Samborondón','Daule','Milagro','Playas','Balao','Naranjal'],
    'Azuay': ['Cuenca','Gualaceo','Paute','Sigsig','Santa Isabel'],
    'El Oro': ['Machala','Pasaje','Santa Rosa','Huaquillas'],
    'Manabí': ['Portoviejo','Manta','Chone','Jipijapa'],
    'Tungurahua': ['Ambato','Baños de Agua Santa','Pelileo'],
  };
  const cities = form.province ? (cityOptions[form.province] || ['Otro']) : [];
  const cantonOptions = form.city ? [form.city, 'Otro'] : [];
  const parishOptions = form.canton ? ['Urbana','Rural','Otro'] : [];

  const canSubmit = form.phone && form.province && form.city && form.address;

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <OnboardingProgress phase={3} step={2} totalSteps={2} />
      <OnboardingHeader title="Contacto y dirección" subtitle="Necesitamos tu información de contacto y tu dirección de domicilio." onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <View style={{ gap: 14 }}>
          <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 11, letterSpacing: 1, color: C.g500 }}>TELÉFONO CELULAR</Text>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ width: 100 }}>
              <FSelect label="Código" value={form.countryCode} onChange={(v) => set('countryCode', v)} options={[
                { value: '+593', label: '+593' }, { value: '+57', label: '+57' }, { value: '+51', label: '+51' }, { value: '+1', label: '+1' },
              ]} />
            </View>
            <View style={{ flex: 1 }}>
              <FInput label="Número celular" value={form.phone} onChange={(v) => set('phone', v)} type="tel" placeholder="09X XXX XXXX" />
            </View>
          </View>
          <View style={{ height: 1, backgroundColor: C.g100, marginVertical: 4 }} />
          <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 11, letterSpacing: 1, color: C.g500 }}>DIRECCIÓN DE DOMICILIO</Text>
          <FSelect label="Provincia" value={form.province} onChange={(v) => { set('province', v); set('city', ''); set('canton', ''); set('parish', ''); }} options={ECUADOR_PROVINCES} />
          <FSelect label="Ciudad" value={form.city} onChange={(v) => { set('city', v); set('canton', ''); set('parish', ''); }} options={cities} />
          <FSelect label="Cantón" value={form.canton} onChange={(v) => { set('canton', v); set('parish', ''); }} options={cantonOptions} />
          <FSelect label="Parroquia" value={form.parish} onChange={(v) => set('parish', v)} options={parishOptions} />
          <FInput label="Dirección domiciliaria" value={form.address} onChange={(v) => set('address', v)} placeholder="Calle principal y secundaria" />
          <FInput label="Número / kilómetro" value={form.addressNum} onChange={(v) => set('addressNum', v)} placeholder="Ej: N34-56" />
        </View>
      </ScrollView>
      <BottomAction>
        <FButton variant="primary" size="lg" block disabled={!canSubmit} onPress={onNext}>Continuar</FButton>
      </BottomAction>
    </View>
  );
}
