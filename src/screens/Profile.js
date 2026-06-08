// Profile.js — Profile / settings screen
import React from 'react';
import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import Icon from '../components/Icon';
import { C, FONT } from '../theme';
import { BRAND } from '../data';

function ProfileSection({ label, items }) {
  return (
    <View style={{ marginTop: 24 }}>
      <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 11, letterSpacing: 1, color: C.g500, marginBottom: 10, paddingLeft: 4 }}>{label}</Text>
      <View style={{ backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, overflow: 'hidden' }}>
        {items.map((it, i) => (
          <Pressable key={it.label} onPress={it.action} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 13, paddingHorizontal: 16, borderBottomWidth: i === items.length - 1 ? 0 : 1, borderBottomColor: C.g100 }}>
            <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: C.purple50, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={it.icon} size={17} color={C.purple} />
            </View>
            <Text style={{ flex: 1, fontFamily: FONT.body, fontWeight: '500', fontSize: 14, color: C.navy }}>{it.label}</Text>
            <Icon name="caret-right" size={16} color={C.g400} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export function ProfileScreen({ onLogout, onMovements, onOrders, onToast, onNavigate, mode, onSetMode }) {
  const toast = onToast || (() => {});
  const nav = onNavigate || (() => {});
  const darkMode = mode === 'dark';

  const investmentItems = [
    { icon: 'receipt', label: 'Estado de cuenta', action: onMovements },
    { icon: 'chart-bar', label: 'Mi perfil de inversión', action: () => nav('risk-profile') },
    { icon: 'swap', label: 'Mis órdenes de negociación', action: onOrders },
    { icon: 'gift', label: 'Mis beneficios', action: () => nav('benefits') },
    { icon: 'files', label: 'Documentos habilitantes generados', action: () => nav('documents') },
  ];
  const configItems = [
    { icon: 'lock-key', label: 'Actualización de contraseña', action: () => toast('Enviamos un enlace seguro a tu correo') },
    { icon: 'devices', label: 'Mis dispositivos', action: () => toast('iPhone de Washington · sesión activa') },
    { icon: 'headset', label: 'Comunícate con un asesor', action: () => toast('Abriendo chat con tu asesor…') },
    { icon: 'lifebuoy', label: 'Soporte técnico', action: () => toast('Soporte: soporte@futurocasadevalores.com') },
  ];
  const legalItems = [
    { icon: 'scales', label: 'Legalidad y transparencia', action: () => toast('Abriendo documento de transparencia…') },
    { icon: 'file-text', label: 'Términos y condiciones', action: () => toast('Abriendo Términos y Condiciones…') },
    { icon: 'shield-check', label: 'Política de privacidad', action: () => toast('Abriendo Política de Privacidad…') },
  ];

  const widgets = [
    { icon: 'identification-card', label: 'Datos personales', action: () => nav('personal-data') },
    { icon: 'bank', label: 'Datos financieros', action: () => nav('financial-data') },
    { icon: 'wallet', label: 'Cuenta bancaria', action: () => nav('bank-accounts') },
    { icon: 'chart-polar', label: 'Perfil de riesgo', action: () => nav('risk-profile') },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: C.g50 }}>
      <ScrollView style={{ flex: 1, backgroundColor: C.g50 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>

        <View style={{ alignItems: 'center', paddingTop: 8, paddingBottom: 4 }}>
          <View style={{ marginBottom: 16 }}>
            <Image source={BRAND.avatar} style={{ width: 88, height: 88, borderRadius: 44 }} />
            <View style={{ position: 'absolute', bottom: 0, right: 0, width: 30, height: 30, borderRadius: 15, backgroundColor: C.surface, borderWidth: 2, borderColor: C.g50, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="camera" size={14} color={C.purple} />
            </View>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: C.surface, borderRadius: 999, padding: 4, paddingHorizontal: 6, borderWidth: 1, borderColor: C.g200, marginBottom: 20 }}>
            <Pressable onPress={() => onSetMode && onSetMode('light')} style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: !darkMode ? C.purple : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="sun" size={16} color={!darkMode ? '#fff' : C.g500} />
            </Pressable>
            <Pressable onPress={() => onSetMode && onSetMode('dark')} style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: darkMode ? C.purple : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="moon" size={16} color={darkMode ? '#fff' : C.g500} />
            </Pressable>
          </View>

          <View style={{ width: '100%', backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, padding: 16 }}>
            <View style={{ alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.purple50, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4, marginBottom: 12 }}>
              <Icon name="user-circle" size={14} color={C.purple} />
              <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 12, color: C.purple }}>Inversionista</Text>
            </View>
            <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 20, color: C.navy }}>Washington Arellano</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 }}>
              <Icon name="envelope-simple" size={14} color={C.g400} />
              <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600 }}>Correo electrónico</Text>
            </View>
            <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 14, color: C.navy, marginTop: 3, paddingLeft: 20 }}>washington.arellano@email.com</Text>
          </View>
        </View>

        <View style={{ marginTop: 20, backgroundColor: C.inkSurface, borderRadius: 16, padding: 16, overflow: 'hidden' }}>
          <View style={{ position: 'absolute', width: 120, height: 120, right: -30, top: -40, borderRadius: 60, backgroundColor: 'rgba(101,24,248,0.30)' }} />
          <View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: 'rgba(79,240,189,0.15)', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="hourglass" size={15} color="#4ff0bd" />
              </View>
              <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 12, color: '#4ff0bd', letterSpacing: 0.5 }}>VERIFICACIÓN EN PROGRESO</Text>
            </View>
            <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 14, color: 'rgba(255,255,255,0.85)', lineHeight: 21 }}>
              Tus datos han sido subidos con éxito. Serán verificados por nuestros asesores y en un máximo de 24h tu perfil estará habilitado para invertir en Futuro.
            </Text>
          </View>
        </View>

        <View style={{ marginTop: 24 }}>
          <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 11, letterSpacing: 1, color: C.g500, marginBottom: 10, paddingLeft: 4 }}>MI INFORMACIÓN</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {widgets.map((w) => (
              <Pressable key={w.label} onPress={w.action} style={{ width: '47%', backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, paddingVertical: 16, alignItems: 'center' }}>
                <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: C.purple50, alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
                  <Icon name={w.icon} size={20} color={C.purple} />
                </View>
                <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 13, color: C.navy, textAlign: 'center' }}>{w.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <ProfileSection label="MI CUENTA DE INVERSIÓN" items={investmentItems} />
        <ProfileSection label="CONFIGURACIÓN DE CUENTA" items={configItems} />
        <ProfileSection label="ASPECTOS LEGALES" items={legalItems} />

        <Pressable onPress={onLogout} style={{ marginTop: 24, height: 48, borderRadius: 999, borderWidth: 1.5, borderColor: C.error, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 }}>
          <Icon name="sign-out" size={18} color={C.error} />
          <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 15, color: C.error }}>Cerrar sesión</Text>
        </Pressable>

        <Text style={{ textAlign: 'center', marginTop: 20, fontFamily: FONT.mono, fontSize: 11, color: C.g400 }}>Futuro Casa de Valores · v1.0</Text>
      </ScrollView>
    </View>
  );
}
