// OnboardingPrimitives.js — form controls, headers and helpers shared
// across the onboarding flow. Mirrors onboarding-shared.jsx.
import React, { useState } from 'react';
import {
  View, Text, TextInput, Pressable, ScrollView, Modal, StyleSheet,
} from 'react-native';
import Icon from './Icon';
import { C, FONT } from '../theme';
import { FButton } from './Primitives';

/* ─── Progress bar ─── */
export function OnboardingProgress({ phase, step, totalSteps }) {
  const phases = [1, 2, 3, 4, 5];
  return (
    <View style={{ paddingHorizontal: 20, backgroundColor: C.surface }}>
      <View style={{ flexDirection: 'row', gap: 4, height: 3 }}>
        {phases.map((p) => {
          const isCurrent = p === phase;
          const isPast = p < phase;
          const isFuture = p > phase;
          const fillWidth = isCurrent && totalSteps > 1 ? (step / totalSteps) * 100 : (isPast ? 100 : 0);
          return (
            <View key={p} style={{
              flex: 1, height: 3, borderRadius: 99,
              backgroundColor: isFuture ? C.g200 : C.purple,
              opacity: isPast ? 0.4 : 1,
              overflow: 'hidden',
            }}>
              {isCurrent && totalSteps > 1 && (
                <View style={{
                  position: 'absolute', left: 0, top: 0, bottom: 0,
                  width: `${fillWidth}%`, backgroundColor: C.purple, borderRadius: 99,
                }} />
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}

/* ─── Onboarding header (back + title + subtitle + right action) ─── */
export function OnboardingHeader({ title, subtitle, onBack, rightAction }) {
  return (
    <View style={{ backgroundColor: C.surface }}>
      <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20 }}>
        {onBack ? (
          <Pressable onPress={onBack} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: C.g100, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="caret-left" size={20} color={C.navy} />
          </Pressable>
        ) : <View style={{ width: 40 }} />}
        <View style={{ marginLeft: 'auto', flexDirection: 'row', gap: 4 }}>{rightAction}</View>
      </View>
      {title ? (
        <View style={{ paddingHorizontal: 20, paddingTop: 4, paddingBottom: 16 }}>
          <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 24, color: C.navy, letterSpacing: -0.3, lineHeight: 28 }}>{title}</Text>
          {subtitle ? <Text style={{ fontFamily: FONT.body, fontSize: 14, color: C.g600, marginTop: 8, lineHeight: 20 }}>{subtitle}</Text> : null}
        </View>
      ) : null}
    </View>
  );
}

/* ─── Floating bottom action ─── */
export function BottomAction({ children }) {
  return (
    <View style={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 20, backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.g100 }}>
      {children}
    </View>
  );
}

/* ─── FInput ─── */
export function FInput({
  label, value, onChange, type = 'default', placeholder, error, disabled, icon,
  rightIcon, onRightIconPress, secureTextEntry, style: outerStyle,
}) {
  const [focused, setFocused] = useState(false);
  const hasValue = value && value.length > 0;
  const showLabel = focused || hasValue;
  const bg = disabled ? C.g50 : focused ? C.surface : C.g100;
  const borderColor = error ? C.error : focused ? C.purple : 'transparent';
  const labelColor = error ? C.error : focused ? C.purple : C.g500;

  return (
    <View style={outerStyle}>
      <View style={{
        height: 56, borderRadius: 8, backgroundColor: bg,
        borderWidth: focused || error ? (error ? 1.5 : 2) : 1, borderColor,
        flexDirection: 'row', alignItems: 'center',
      }}>
        {icon ? (
          <View style={{ paddingLeft: 14 }}>
            <Icon name={icon} size={18} color={focused ? C.purple : C.g500} />
          </View>
        ) : null}
        <View style={{ flex: 1, paddingHorizontal: icon ? 8 : 16, justifyContent: 'center' }}>
          <Text style={{
            position: 'absolute', left: icon ? 8 : 16, top: showLabel ? 8 : undefined,
            fontSize: showLabel ? 11 : 14, color: labelColor, fontFamily: FONT.body, fontWeight: '500',
          }} pointerEvents="none">{label}</Text>
          <TextInput
            value={value || ''}
            onChangeText={onChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            editable={!disabled}
            placeholder={focused ? placeholder : undefined}
            placeholderTextColor={C.g400}
            secureTextEntry={secureTextEntry}
            keyboardType={
              type === 'email' ? 'email-address' :
              type === 'tel' ? 'phone-pad' :
              type === 'decimal' ? 'decimal-pad' : 'default'
            }
            autoCapitalize={type === 'email' ? 'none' : 'sentences'}
            style={{
              fontFamily: FONT.body, fontSize: 16, color: disabled ? C.g500 : C.g950,
              paddingTop: showLabel ? 18 : 0, paddingVertical: 0, height: '100%',
            }}
          />
        </View>
        {rightIcon ? (
          <Pressable onPress={onRightIconPress} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name={rightIcon} size={20} color={C.g500} />
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.error, marginTop: 4, paddingLeft: 4 }}>{error}</Text> : null}
    </View>
  );
}

/* ─── FSelect (native Modal picker; iOS/Android friendly) ─── */
export function FSelect({ label, value, options, onChange, error, placeholder }) {
  const [open, setOpen] = useState(false);
  const hasValue = value && value.length > 0;
  const showLabel = hasValue;
  const labelColor = error ? C.error : C.g500;
  const opts = (options || []).map((o) => (typeof o === 'string' ? { value: o, label: o } : o));

  return (
    <View>
      <Pressable
        onPress={() => setOpen(true)}
        style={{
          height: 56, borderRadius: 8, backgroundColor: C.g100,
          borderWidth: error ? 1.5 : 1, borderColor: error ? C.error : 'transparent',
          paddingHorizontal: 16, justifyContent: 'center',
        }}
      >
        <Text style={{
          position: 'absolute', left: 16, top: showLabel ? 8 : undefined,
          fontSize: showLabel ? 11 : 14, color: labelColor, fontFamily: FONT.body, fontWeight: '500',
        }}>{label}</Text>
        {hasValue ? (
          <Text style={{ fontFamily: FONT.body, fontSize: 16, color: C.g950, paddingTop: 18 }}>{value}</Text>
        ) : null}
        <View style={{ position: 'absolute', right: 14, top: '50%', marginTop: -8 }}>
          <Icon name="caret-down" size={16} color={C.g500} />
        </View>
      </Pressable>
      {error ? <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.error, marginTop: 4, paddingLeft: 4 }}>{error}</Text> : null}
      <Modal transparent visible={open} animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable onPress={() => setOpen(false)} style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(5,5,79,0.40)', justifyContent: 'flex-end' }]}>
          <Pressable onPress={(e) => e.stopPropagation()} style={{ backgroundColor: C.surface, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, maxHeight: '70%' }}>
            <View style={{ width: 36, height: 4, borderRadius: 99, backgroundColor: C.g300, alignSelf: 'center', marginBottom: 16 }} />
            <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 20, color: C.navy, marginBottom: 12 }}>{label}</Text>
            <ScrollView>
              {placeholder ? (
                <Pressable onPress={() => { onChange?.(''); setOpen(false); }} style={{ paddingVertical: 14 }}>
                  <Text style={{ fontFamily: FONT.body, fontSize: 15, color: C.g500 }}>{placeholder}</Text>
                </Pressable>
              ) : null}
              {opts.map((o) => (
                <Pressable
                  key={o.value}
                  onPress={() => { onChange?.(o.value); setOpen(false); }}
                  style={{ paddingVertical: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: C.g100 }}
                >
                  <Text style={{ fontFamily: FONT.body, fontSize: 15, color: o.value === value ? C.purple : C.navy, fontWeight: o.value === value ? '600' : '500' }}>{o.label}</Text>
                  {o.value === value ? <Icon name="check" size={18} color={C.purple} /> : null}
                </Pressable>
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

/* ─── FCheckbox ─── */
export function FCheckbox({ checked, onChange, label, linkText, onLinkPress }) {
  return (
    <Pressable onPress={() => onChange(!checked)} style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
      <View style={{
        width: 22, height: 22, borderRadius: 6, marginTop: 1,
        borderWidth: checked ? 0 : 1.5, borderColor: C.g300,
        backgroundColor: checked ? C.purple : C.surface,
        alignItems: 'center', justifyContent: 'center',
      }}>
        {checked ? <Icon name="check" size={14} color="#fff" /> : null}
      </View>
      <Text style={{ flex: 1, fontFamily: FONT.body, fontSize: 14, color: C.g700, lineHeight: 20 }}>
        {label}
        {linkText ? <Text onPress={onLinkPress} style={{ color: C.purple, fontWeight: '500' }}>  {linkText}</Text> : null}
      </Text>
    </Pressable>
  );
}

/* ─── FRadio ─── */
export function FRadio({ selected, onPress, label, description }) {
  return (
    <Pressable onPress={onPress} style={{
      flexDirection: 'row', gap: 14, alignItems: 'flex-start',
      padding: 14, borderRadius: 12,
      backgroundColor: selected ? C.purple50 : C.surface,
      borderWidth: 1.5, borderColor: selected ? C.purple : C.g200,
    }}>
      <View style={{
        width: 22, height: 22, borderRadius: 11, marginTop: 1,
        borderWidth: selected ? 6 : 2, borderColor: selected ? C.purple : C.g300,
        backgroundColor: C.surface,
      }} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 15, color: C.navy }}>{label}</Text>
        {description ? <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600, marginTop: 3, lineHeight: 18 }}>{description}</Text> : null}
      </View>
    </Pressable>
  );
}

/* ─── FYesNo ─── */
export function FYesNo({ value, onChange, label }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: C.g100 }}>
      <Text style={{ flex: 1, fontFamily: FONT.body, fontSize: 14, color: C.navy, lineHeight: 20 }}>{label}</Text>
      <View style={{ flexDirection: 'row', borderRadius: 99, overflow: 'hidden', borderWidth: 1, borderColor: C.g200 }}>
        <Pressable onPress={() => onChange(false)} style={{ height: 34, paddingHorizontal: 14, justifyContent: 'center', backgroundColor: !value ? C.purple : C.surface }}>
          <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 13, color: !value ? '#fff' : C.g600 }}>No</Text>
        </Pressable>
        <Pressable onPress={() => onChange(true)} style={{ height: 34, paddingHorizontal: 14, justifyContent: 'center', backgroundColor: value ? C.purple : C.surface, borderLeftWidth: 1, borderLeftColor: C.g200 }}>
          <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 13, color: value ? '#fff' : C.g600 }}>Sí</Text>
        </Pressable>
      </View>
    </View>
  );
}

/* ─── UploadZone ─── */
export function UploadZone({ label, status = 'empty', preview, onPress, icon = 'camera' }) {
  const bgMap = { empty: C.g50, uploading: C.purple50, done: C.success100, error: C.error100 };
  const borderMap = {
    empty: { borderStyle: 'dashed', borderWidth: 1.5, borderColor: C.g300 },
    uploading: { borderStyle: 'solid', borderWidth: 1.5, borderColor: C.purple },
    done: { borderStyle: 'solid', borderWidth: 1.5, borderColor: C.success },
    error: { borderStyle: 'solid', borderWidth: 1.5, borderColor: C.error },
  };
  const iconMap = { empty: icon, uploading: 'spinner', done: 'check-circle', error: 'warning-circle' };
  const colorMap = { empty: C.g500, uploading: C.purple, done: C.success, error: C.error };
  return (
    <Pressable
      onPress={status !== 'uploading' ? onPress : undefined}
      style={[{
        borderRadius: 12, backgroundColor: bgMap[status], padding: 18,
        minHeight: 100, alignItems: 'center', justifyContent: 'center', gap: 8,
      }, borderMap[status]]}
    >
      <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: status === 'empty' ? C.g100 : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={iconMap[status]} size={22} color={colorMap[status]} />
      </View>
      <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 13, color: colorMap[status], textAlign: 'center' }}>{label}</Text>
      {status === 'empty' ? <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g400 }}>Toca para subir</Text> : null}
    </Pressable>
  );
}

/* ─── InfoCard ─── */
export function InfoCard({ icon = 'info', color, children }) {
  return (
    <View style={{ backgroundColor: C.navy50, borderRadius: 12, padding: 14, flexDirection: 'row', gap: 10 }}>
      <Icon name={icon} size={18} color={color || C.blue} style={{ marginTop: 2 }} />
      <View style={{ flex: 1 }}>
        {typeof children === 'string' ? (
          <Text style={{ fontFamily: FONT.body, fontSize: 13, lineHeight: 19, color: C.g700 }}>{children}</Text>
        ) : children}
      </View>
    </View>
  );
}

/* ─── PasswordRules ─── */
export function PasswordRules({ password }) {
  const rules = [
    { label: 'Mínimo 8 caracteres', test: (p) => p.length >= 8 },
    { label: 'Al menos 1 mayúscula', test: (p) => /[A-Z]/.test(p) },
    { label: 'Al menos 1 número', test: (p) => /[0-9]/.test(p) },
    { label: 'Al menos 1 carácter especial', test: (p) => /[^A-Za-z0-9]/.test(p) },
  ];
  return (
    <View style={{ gap: 6, marginTop: 8 }}>
      {rules.map((r) => {
        const pass = password && r.test(password);
        return (
          <View key={r.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Icon name={pass ? 'check-circle' : 'circle'} size={16} fill={!!pass} color={pass ? C.success : C.g400} />
            <Text style={{ fontFamily: FONT.body, fontSize: 12, color: pass ? C.success : C.g500 }}>{r.label}</Text>
          </View>
        );
      })}
    </View>
  );
}

/* ─── RangeOption ─── */
export function RangeOption({ label, selected, onPress }) {
  return (
    <Pressable onPress={onPress} style={{
      paddingVertical: 14, paddingHorizontal: 16, borderRadius: 10,
      borderWidth: selected ? 1.5 : 1, borderColor: selected ? C.purple : C.g200,
      backgroundColor: selected ? C.purple50 : C.surface,
      flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <Text style={{ fontFamily: FONT.body, fontWeight: selected ? '600' : '400', fontSize: 14, color: selected ? C.navy : C.g700 }}>{label}</Text>
      {selected ? <Icon name="check-circle" size={20} fill color={C.purple} /> : null}
    </Pressable>
  );
}

/* ─── RangeSelectorSheet (bottom sheet picker reused across Assets/Liabilities) ─── */
import { RANGE_OPTIONS } from '../data';
export function RangeSelectorSheet({ visible, title, value, onSelect, onClose }) {
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <Pressable onPress={onClose} style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(5,5,79,0.40)', justifyContent: 'flex-end' }]}>
        <Pressable onPress={(e) => e.stopPropagation()} style={{ backgroundColor: C.surface, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, maxHeight: '75%' }}>
          <View style={{ width: 36, height: 4, borderRadius: 99, backgroundColor: C.g300, alignSelf: 'center', marginBottom: 16 }} />
          <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 20, color: C.navy, marginBottom: 4 }}>{title}</Text>
          <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600, marginBottom: 16 }}>Selecciona el rango aproximado</Text>
          <ScrollView contentContainerStyle={{ gap: 8, paddingBottom: 16 }}>
            {RANGE_OPTIONS.map((r) => (
              <RangeOption key={r} label={r} selected={value === r} onPress={() => onSelect(r)} />
            ))}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
