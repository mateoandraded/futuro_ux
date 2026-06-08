// KYC.js — Identity upload + photo source bottom sheet
import React, { useState } from 'react';
import { View, Text, ScrollView, Modal, StyleSheet, Pressable } from 'react-native';
import Icon from '../components/Icon';
import { C, FONT } from '../theme';
import { FButton } from '../components/Primitives';
import {
  UploadZone, InfoCard, FCheckbox, OnboardingProgress, OnboardingHeader, BottomAction,
} from '../components/OnboardingPrimitives';

export function IdentityUploadScreen({ onBack, onSubmit }) {
  const [docs, setDocs] = useState({ front: 'empty', back: 'empty', selfie: 'empty' });
  const [consent, setConsent] = useState(false);
  const [activeUpload, setActiveUpload] = useState(null);

  const allDone = docs.front === 'done' && docs.back === 'done' && docs.selfie === 'done';
  const canSubmit = allDone && consent;

  const handleUpload = (key) => setActiveUpload(key);
  const handleSource = (source) => {
    if (source === 'cancel') { setActiveUpload(null); return; }
    const key = activeUpload;
    setActiveUpload(null);
    setDocs((d) => ({ ...d, [key]: 'uploading' }));
    setTimeout(() => setDocs((d) => ({ ...d, [key]: 'done' })), 1200);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <OnboardingProgress phase={2} step={1} totalSteps={1} />
      <OnboardingHeader title="Verifica tu identidad" subtitle="Sube fotos de tu cédula y una selfie. Esto nos permite verificar tu identidad según la regulación." onBack={onBack} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 11, letterSpacing: 1, color: C.g500, marginBottom: 10 }}>CÉDULA DE IDENTIDAD</Text>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={{ flex: 1 }}>
            <UploadZone label="Frente de cédula" status={docs.front} onPress={() => handleUpload('front')} icon="identification-card" />
          </View>
          <View style={{ flex: 1 }}>
            <UploadZone label="Reverso de cédula" status={docs.back} onPress={() => handleUpload('back')} icon="identification-card" />
          </View>
        </View>
        <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 11, letterSpacing: 1, color: C.g500, marginTop: 14, marginBottom: 10 }}>SELFIE CON CÉDULA</Text>
        <UploadZone label="Selfie sosteniendo tu cédula" status={docs.selfie} onPress={() => handleUpload('selfie')} icon="user-focus" />

        <View style={{ marginTop: 20 }}>
          <InfoCard icon="lightbulb">
            <Text style={{ fontFamily: FONT.body, fontSize: 13, lineHeight: 19, color: C.g700 }}>
              <Text style={{ color: C.navy, fontWeight: '700' }}>Consejos para buenas fotos:{'\n'}</Text>
              · Buena iluminación, sin reflejos{'\n'}
              · Toda la cédula visible, sin dedos encima{'\n'}
              · Para la selfie, sostén la cédula junto a tu rostro
            </Text>
          </InfoCard>
        </View>

        <View style={{ marginTop: 20 }}>
          <FCheckbox checked={consent} onChange={setConsent}
            label="Autorizo a Futuro Casa de Valores a procesar mis datos personales según la"
            linkText="política de privacidad" />
        </View>
      </ScrollView>
      <BottomAction>
        <FButton variant="primary" size="lg" block disabled={!canSubmit} onPress={onSubmit}>Verificar identidad</FButton>
      </BottomAction>

      <Modal transparent visible={!!activeUpload} animationType="fade" onRequestClose={() => handleSource('cancel')}>
        <Pressable onPress={() => handleSource('cancel')} style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(5,5,79,0.40)', justifyContent: 'flex-end' }]}>
          <Pressable onPress={(e) => e.stopPropagation()} style={{ backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, paddingBottom: 36 }}>
            <View style={{ width: 36, height: 4, borderRadius: 99, backgroundColor: C.g300, alignSelf: 'center', marginBottom: 20 }} />
            <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 20, color: C.navy, marginBottom: 6 }}>Seleccionar foto</Text>
            <Text style={{ fontFamily: FONT.body, fontSize: 14, color: C.g600, marginBottom: 20 }}>¿Cómo quieres subir la imagen?</Text>
            <View style={{ gap: 10 }}>
              <SourceOption icon="camera" label="Tomar foto" desc="Usa la cámara de tu dispositivo" onPress={() => handleSource('camera')} />
              <SourceOption icon="image" label="Elegir de galería" desc="Selecciona una foto existente" onPress={() => handleSource('gallery')} />
            </View>
            <View style={{ marginTop: 14 }}>
              <FButton variant="ghost" size="md" block onPress={() => handleSource('cancel')}>Cancelar</FButton>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

function SourceOption({ icon, label, desc, onPress }) {
  return (
    <Pressable onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: C.g200 }}>
      <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: C.purple50, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={22} color={C.purple} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 15, color: C.navy }}>{label}</Text>
        <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g500, marginTop: 2 }}>{desc}</Text>
      </View>
      <Icon name="caret-right" size={16} color={C.g400} />
    </Pressable>
  );
}
