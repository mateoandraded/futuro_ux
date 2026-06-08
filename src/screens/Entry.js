// Entry.js — Login + CreateAccount + EmailPending + EmailVerified
import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from '../components/Icon';
import { C, FONT } from '../theme';
import { FButton } from '../components/Primitives';
import {
  FInput, FCheckbox, OnboardingProgress, OnboardingHeader, BottomAction, PasswordRules,
} from '../components/OnboardingPrimitives';
import { BRAND } from '../data';

export function LoginScreen({ onCreateAccount, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Hero header with radial-ish dark navy gradient */}
      <View style={{ minHeight: 220, paddingHorizontal: 20, paddingBottom: 32, overflow: 'hidden' }}>
        <LinearGradient
          colors={['#0a0a5e', '#06064f', '#040436']}
          start={{ x: 0.5, y: 0 }} end={{ x: 0.5, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        {/* Decorative glow orbs (approx — RN has no true gaussian blur on solid layers) */}
        <View style={{ position: 'absolute', width: 280, height: 280, left: -100, top: -160, borderRadius: 140, backgroundColor: 'rgba(101,24,248,0.22)' }} />
        <View style={{ position: 'absolute', width: 200, height: 200, right: -80, bottom: -100, borderRadius: 100, backgroundColor: 'rgba(0,138,255,0.18)' }} />
        <View style={{ flex: 1, justifyContent: 'flex-end' }}>
          <View style={{ height: 62 }} />
          <Image source={BRAND.full_white} style={{ height: 28, width: 120, resizeMode: 'contain', marginBottom: 20 }} />
          <Text style={{ fontFamily: FONT.disp, fontWeight: '700', fontSize: 28, color: '#fff', lineHeight: 32, letterSpacing: -0.6 }}>Invierte en tu futuro</Text>
          <Text style={{ fontFamily: FONT.body, fontSize: 14, color: 'rgba(255,255,255,0.6)', marginTop: 8, lineHeight: 20 }}>Accede al mercado de valores ecuatoriano desde tu celular</Text>
        </View>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <View style={{ gap: 14 }}>
          <FInput label="Correo electrónico" value={email} onChange={setEmail} type="email" icon="envelope-simple" />
          <FInput label="Contraseña" value={password} onChange={setPassword} secureTextEntry={!showPw} icon="lock" rightIcon={showPw ? 'eye-slash' : 'eye'} onRightIconPress={() => setShowPw(!showPw)} />
        </View>
        <Pressable onPress={() => {}} style={{ marginTop: 12 }}>
          <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 13, color: C.purple }}>¿Olvidaste tu contraseña?</Text>
        </Pressable>

        <View style={{ marginTop: 20 }}>
          <FButton variant="primary" size="lg" block onPress={onLogin}>Iniciar sesión</FButton>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 20, paddingVertical: 16, borderTopWidth: 1, borderBottomWidth: 1, borderColor: C.g100 }}>
          <View style={{ width: 48, height: 48, borderRadius: 24, borderWidth: 1.5, borderColor: C.g200, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="fingerprint" size={26} color={C.purple} />
          </View>
          <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600 }}>Ingresa con tu huella o Face ID</Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginVertical: 22 }}>
          <View style={{ flex: 1, height: 1, backgroundColor: C.g200 }} />
          <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g400 }}>¿No tienes cuenta?</Text>
          <View style={{ flex: 1, height: 1, backgroundColor: C.g200 }} />
        </View>

        <FButton variant="secondary" size="lg" block onPress={onCreateAccount}>Crear cuenta</FButton>

        <View style={{ marginTop: 22 }}>
          <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 11, letterSpacing: 1, color: C.g400, marginBottom: 10 }}>SERVICIOS SIN CUENTA</Text>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <PublicServiceBtn icon="receipt" label="Venta de nota de crédito" />
            <PublicServiceBtn icon="newspaper" label="Suscripción Futuro" />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function PublicServiceBtn({ icon, label }) {
  return (
    <View style={{ flex: 1, paddingVertical: 14, paddingHorizontal: 12, borderRadius: 12, borderWidth: 1, borderColor: C.g200, alignItems: 'center', gap: 8 }}>
      <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: C.purple50, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={18} color={C.purple} />
      </View>
      <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 12, color: C.navy, textAlign: 'center', lineHeight: 16 }}>{label}</Text>
    </View>
  );
}

/* ─── Create account ─── */
export function CreateAccountScreen({ onBack, onSubmit }) {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [showPw2, setShowPw2] = useState(false);
  const [terms, setTerms] = useState(false);
  const [taxRes, setTaxRes] = useState(false);

  const pwValid = pw.length >= 8 && /[A-Z]/.test(pw) && /[0-9]/.test(pw) && /[^A-Za-z0-9]/.test(pw);
  const pwMatch = pw2.length > 0 && pw === pw2;
  const canSubmit = email.includes('@') && pwValid && pwMatch && terms && taxRes;

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <OnboardingProgress phase={1} step={1} totalSteps={3} />
      <OnboardingHeader title="Crea tu cuenta" subtitle="Ingresa tus datos para comenzar a invertir" onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <View style={{ gap: 14 }}>
          <FInput label="Correo electrónico" value={email} onChange={setEmail} type="email" icon="envelope-simple" placeholder="tu@email.com" />
          <FInput label="Contraseña" value={pw} onChange={setPw} secureTextEntry={!showPw} icon="lock" rightIcon={showPw ? 'eye-slash' : 'eye'} onRightIconPress={() => setShowPw(!showPw)} />
          {pw.length > 0 ? <PasswordRules password={pw} /> : null}
          <FInput label="Confirmar contraseña" value={pw2} onChange={setPw2} secureTextEntry={!showPw2} icon="lock" rightIcon={showPw2 ? 'eye-slash' : 'eye'} onRightIconPress={() => setShowPw2(!showPw2)} error={pw2.length > 0 && !pwMatch ? 'Las contraseñas no coinciden' : null} />
        </View>
        <View style={{ marginTop: 24, gap: 14 }}>
          <FCheckbox checked={terms} onChange={setTerms} label="Acepto los" linkText="términos y condiciones" />
          <FCheckbox checked={taxRes} onChange={setTaxRes} label="Declaro que mi residencia fiscal se encuentra en Ecuador" />
        </View>
      </ScrollView>
      <BottomAction>
        <FButton variant="primary" size="lg" block disabled={!canSubmit} onPress={onSubmit}>Crear cuenta</FButton>
      </BottomAction>
    </View>
  );
}

/* ─── Email pending ─── */
export function EmailPendingScreen({ onBack, onVerified, email }) {
  const [resent, setResent] = useState(false);
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <OnboardingProgress phase={1} step={2} totalSteps={3} />
      <OnboardingHeader onBack={onBack} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 }}>
        <View style={{ width: 96, height: 96, borderRadius: 24, backgroundColor: C.purple50, alignItems: 'center', justifyContent: 'center', marginBottom: 28 }}>
          <Icon name="envelope-simple" size={48} color={C.purple} />
        </View>
        <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 24, color: C.navy }}>Revisa tu correo</Text>
        <Text style={{ fontFamily: FONT.body, fontSize: 15, color: C.g600, marginTop: 12, lineHeight: 22, maxWidth: 280, textAlign: 'center' }}>
          Enviamos un enlace de verificación a <Text style={{ color: C.navy, fontWeight: '700' }}>{email || 'tu@email.com'}</Text>
        </Text>
        <Text style={{ fontFamily: FONT.body, fontSize: 14, color: C.g500, marginTop: 12, lineHeight: 20, maxWidth: 260, textAlign: 'center' }}>
          Revisa tu bandeja de entrada y spam, y haz clic en el enlace para continuar
        </Text>
        <View style={{ marginTop: 28, gap: 12, width: '100%', maxWidth: 280 }}>
          <FButton variant="ghost" size="md" block icon={resent ? 'check-circle' : 'paper-plane-tilt'} onPress={() => { setResent(true); setTimeout(() => setResent(false), 3000); }}>
            {resent ? 'Enlace reenviado' : 'Reenviar enlace'}
          </FButton>
        </View>
      </View>
      <BottomAction>
        <FButton variant="primary" size="lg" block onPress={onVerified}>Ya verifiqué mi correo</FButton>
      </BottomAction>
    </View>
  );
}

/* ─── Email verified ─── */
export function EmailVerifiedScreen({ onContinue, onLater }) {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <OnboardingProgress phase={1} step={3} totalSteps={3} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 }}>
        <LinearGradient colors={['#00c48c', '#00d9a0']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: 96, height: 96, borderRadius: 48, alignItems: 'center', justifyContent: 'center', marginBottom: 28 }}>
          <Icon name="check" size={48} color="#fff" />
        </LinearGradient>
        <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 24, color: C.navy }}>Correo verificado</Text>
        <Text style={{ fontFamily: FONT.body, fontSize: 15, color: C.g600, marginTop: 12, lineHeight: 22, maxWidth: 280, textAlign: 'center' }}>Tu cuenta ha sido creada exitosamente</Text>
        <Text style={{ fontFamily: FONT.body, fontSize: 14, color: C.g500, marginTop: 12, lineHeight: 20, maxWidth: 260, textAlign: 'center' }}>Para comenzar a invertir necesitas completar tu perfil. Es un proceso sencillo que toma solo unos minutos.</Text>
      </View>
      <BottomAction>
        <View style={{ gap: 10 }}>
          <FButton variant="primary" size="lg" block icon="arrow-right" onPress={onContinue}>Completar mi perfil</FButton>
          <FButton variant="ghost" size="md" block onPress={onLater}>Continuar después</FButton>
        </View>
      </BottomAction>
    </View>
  );
}
