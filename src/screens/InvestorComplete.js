// InvestorComplete.js — Phase 5: InvestorType + final completion screen
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, ScrollView, Modal, Pressable, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from '../components/Icon';
import { C, FONT } from '../theme';
import { FButton } from '../components/Primitives';
import { OnboardingProgress, OnboardingHeader, BottomAction } from '../components/OnboardingPrimitives';

const PROFILES = [
  { id: 'conservative', title: 'Conservador', icon: 'shield', desc: 'Prefieres rendimientos estables con el mínimo riesgo posible', color: '#00c48c', bg: '#e0f8ef' },
  { id: 'moderate', title: 'Moderado', icon: 'scales', desc: 'Aceptas algo de riesgo a cambio de mejores rendimientos', color: '#008aff', bg: '#e0f0ff' },
  { id: 'bold', title: 'Decidido', icon: 'rocket', desc: 'Buscas maximizar ganancias con riesgo controlado', color: '#6518f8', bg: '#ede5ff' },
  { id: 'challenger', title: 'Desafiante', icon: 'lightning', desc: 'Buscas el máximo rendimiento y aceptas riesgo alto', color: '#d500cf', bg: '#fce5fc' },
];

export function InvestorTypeScreen({ onBack, onComplete }) {
  const [selected, setSelected] = useState(null);
  const [showHelp, setShowHelp] = useState(false);
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <OnboardingProgress phase={5} step={1} totalSteps={1} />
      <OnboardingHeader
        title="Tu perfil de inversión"
        subtitle="Define tu estilo de inversión. Esto personaliza los productos y recomendaciones que verás."
        onBack={onBack}
        rightAction={
          <Pressable onPress={() => setShowHelp(true)} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: C.g100, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="question" size={20} color={C.g700} />
          </Pressable>
        }
      />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, gap: 12 }}>
        {PROFILES.map((p) => (
          <InvestorCard key={p.id} profile={p} selected={selected === p.id} onPress={() => setSelected(p.id)} />
        ))}
      </ScrollView>
      <BottomAction>
        <FButton variant="primary" size="lg" block disabled={!selected} onPress={onComplete}>Finalizar registro</FButton>
      </BottomAction>

      <Modal transparent visible={showHelp} animationType="fade" onRequestClose={() => setShowHelp(false)}>
        <Pressable onPress={() => setShowHelp(false)} style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(5,5,79,0.40)', justifyContent: 'flex-end' }]}>
          <Pressable onPress={(e) => e.stopPropagation()} style={{ backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, paddingBottom: 36 }}>
            <View style={{ width: 36, height: 4, borderRadius: 99, backgroundColor: C.g300, alignSelf: 'center', marginBottom: 20 }} />
            <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 20, color: C.navy, marginBottom: 6 }}>¿No sabes cuál elegir?</Text>
            <Text style={{ fontFamily: FONT.body, fontSize: 14, color: C.g600, marginBottom: 18, lineHeight: 22 }}>Tu perfil define qué tipo de productos verás primero en la app. Puedes cambiarlo más adelante en tu perfil.</Text>
            <View style={{ gap: 14 }}>
              <HelpRow color="#00c48c" label="Conservador" text="Ideal si es tu primera inversión o prefieres seguridad. Productos de renta fija con bajo riesgo." />
              <HelpRow color="#008aff" label="Moderado" text="Para quienes buscan un balance. Mix de renta fija y algo de acciones." />
              <HelpRow color="#6518f8" label="Decidido" text="Para inversionistas con experiencia que buscan crecimiento. Más exposición a acciones." />
              <HelpRow color="#d500cf" label="Desafiante" text="Para expertos que entienden la volatilidad. Máxima exposición al mercado accionario." />
            </View>
            <View style={{ marginTop: 20 }}>
              <FButton variant="primary" size="lg" block onPress={() => setShowHelp(false)}>Entendido</FButton>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

function InvestorCard({ profile, selected, onPress }) {
  const { title, icon, desc, color, bg } = profile;
  return (
    <Pressable onPress={onPress} style={{
      flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16,
      borderRadius: 16, borderWidth: selected ? 2 : 1.5, borderColor: selected ? color : C.g200,
      backgroundColor: selected ? bg : '#fff',
    }}>
      <View style={{ width: 52, height: 52, borderRadius: 14, backgroundColor: selected ? color : C.g100, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={26} color={selected ? '#fff' : C.g600} fill={selected} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 17, color: C.navy }}>{title}</Text>
        <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600, marginTop: 3, lineHeight: 18 }}>{desc}</Text>
      </View>
      <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: selected ? 6 : 2, borderColor: selected ? color : C.g300, backgroundColor: '#fff' }} />
    </Pressable>
  );
}

function HelpRow({ color, label, text }) {
  return (
    <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
      <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color, marginTop: 6 }} />
      <Text style={{ flex: 1, fontFamily: FONT.body, fontSize: 14, color: C.g600, lineHeight: 20 }}>
        <Text style={{ color: C.navy, fontWeight: '700' }}>{label}: </Text>{text}
      </Text>
    </View>
  );
}

/* ─── Onboarding complete ─── */
export function OnboardingCompleteScreen({ onStart }) {
  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.7)).current;
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 400, delay: 200, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, bounciness: 10, speed: 8 }),
    ]).start();
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <LinearGradient colors={['#f7f3ff', '#fff']} style={StyleSheet.absoluteFill} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28 }}>
        <Animated.View style={{
          width: 108, height: 108, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 32,
          transform: [{ scale }], opacity: fade,
        }}>
          <LinearGradient colors={['#6518f8', '#008aff']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ ...StyleSheet.absoluteFillObject, borderRadius: 28 }} />
          <Icon name="trophy" size={52} color="#fff" fill />
        </Animated.View>
        <Animated.View style={{ opacity: fade, alignItems: 'center' }}>
          <Text style={{ fontFamily: FONT.disp, fontWeight: '700', fontSize: 28, color: C.navy, letterSpacing: -0.6 }}>¡Todo listo!</Text>
          <Text style={{ fontFamily: FONT.body, fontSize: 16, color: C.g600, marginTop: 14, lineHeight: 24, maxWidth: 280, textAlign: 'center' }}>
            Tu cuenta está completamente configurada. Es hora de explorar el mercado de valores ecuatoriano.
          </Text>
          <View style={{ marginTop: 24, paddingHorizontal: 20, paddingVertical: 14, borderRadius: 12, backgroundColor: C.navy50, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Icon name="chart-line-up" size={20} color={C.purple} />
            <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 14, color: C.navy }}>Comienza con tan solo $500</Text>
          </View>
        </Animated.View>
      </View>
      <BottomAction>
        <View style={{ gap: 10 }}>
          <FButton variant="primary" size="lg" block icon="rocket-launch" onPress={onStart}>Comenzar a invertir</FButton>
          <Text style={{ textAlign: 'center', fontFamily: FONT.body, fontSize: 12, color: C.g400 }}>Futuro Casa de Valores · Regulado por la SCVS</Text>
        </View>
      </BottomAction>
    </View>
  );
}
