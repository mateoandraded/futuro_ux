// Sheets.js — Deposit, Notifications and Invest (quote/buy) bottom sheets
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Pressable, TextInput, Modal, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from '../components/Icon';
import { C, FONT, money } from '../theme';
import { FButton, FChip, Monogram } from '../components/Primitives';

// Cash available to invest — kept in sync with the balance shown on Home/Portfolio.
const CASH_BALANCE = 48250.75;

/* ─── Deposit sheet ─── */
const BANK_ACCOUNTS = [
  { id: 1, bank: 'Banco Pichincha', type: 'Cuenta de ahorros', number: '****4821', icon: 'BP', idx: 5 },
  { id: 2, bank: 'Banco Guayaquil', type: 'Cuenta corriente', number: '****7653', icon: 'BG', idx: 0 },
];
const QUICK_AMOUNTS = [100, 500, 1000, 5000];

export function DepositSheet({ open, onClose, onSuccess }) {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState('');
  const [selectedBank, setSelectedBank] = useState(0);
  const [method, setMethod] = useState('transfer');
  const [reference, setReference] = useState('');
  const [showBankPicker, setShowBankPicker] = useState(false);

  useEffect(() => {
    if (!open) setTimeout(() => {
      setStep(1); setAmount(''); setSelectedBank(0); setMethod('transfer'); setReference(''); setShowBankPicker(false);
    }, 300);
  }, [open]);

  if (!open) return null;
  const bank = BANK_ACCOUNTS[selectedBank];
  const numAmount = parseFloat(amount.replace(/,/g, '')) || 0;
  const isValid = numAmount >= 10 && numAmount <= 50000;

  const handleConfirm = () => {
    setStep(3);
    setTimeout(() => { onSuccess?.(numAmount); }, 2000);
  };

  return (
    <Modal transparent visible={open} animationType="fade" onRequestClose={onClose}>
      <Pressable onPress={onClose} style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(5,5,79,0.40)', justifyContent: 'flex-end' }]}>
        <Pressable onPress={(e) => e.stopPropagation()} style={{ backgroundColor: C.surface, borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '88%', overflow: 'hidden' }}>
          <View style={{ width: 36, height: 4, borderRadius: 99, backgroundColor: C.g300, alignSelf: 'center', marginTop: 10 }} />
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 14, paddingBottom: 6 }}>
            {step === 2 ? (
              <Pressable onPress={() => setStep(1)} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: C.g100, alignItems: 'center', justifyContent: 'center', marginRight: 8 }}>
                <Icon name="caret-left" size={18} color={C.g700} />
              </Pressable>
            ) : null}
            <Text style={{ flex: 1, fontFamily: FONT.disp, fontWeight: '600', fontSize: 20, color: C.navy }}>
              {step === 1 ? 'Agregar saldo' : step === 2 ? 'Confirmar depósito' : ''}
            </Text>
            <Pressable onPress={onClose} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: C.g100, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="x" size={18} color={C.g700} />
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32 }}>
            {step === 1 && (
              <>
                <View style={{ marginTop: 16 }}>
                  <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 12, color: C.g600 }}>Monto a depositar</Text>
                  <View style={{ height: 64, borderRadius: 12, backgroundColor: C.g50, borderWidth: 2, borderColor: amount ? C.purple : C.g200, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginTop: 6 }}>
                    <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 28, color: amount ? C.navy : C.g400 }}>$</Text>
                    <TextInput
                      value={amount}
                      onChangeText={(v) => setAmount(v.replace(/[^0-9.]/g, ''))}
                      placeholder="0.00"
                      placeholderTextColor={C.g400}
                      keyboardType="decimal-pad"
                      style={{ flex: 1, fontFamily: FONT.mono, fontWeight: '700', fontSize: 28, color: C.navy, marginLeft: 8, paddingVertical: 0 }}
                    />
                  </View>
                  {amount && !isValid && numAmount > 0 ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 }}>
                      <Icon name="warning-circle" size={14} color={C.error} />
                      <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.error }}>{numAmount < 10 ? 'Monto mínimo: $10.00' : 'Monto máximo: $50,000.00'}</Text>
                    </View>
                  ) : null}
                </View>

                <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
                  {QUICK_AMOUNTS.map((q) => (
                    <Pressable key={q} onPress={() => setAmount(q.toString())} style={{ flex: 1, height: 36, borderRadius: 999, backgroundColor: parseFloat(amount) === q ? C.purple : C.g100, alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 13, color: parseFloat(amount) === q ? '#fff' : C.g700 }}>${q.toLocaleString()}</Text>
                    </Pressable>
                  ))}
                </View>

                <View style={{ height: 1, backgroundColor: C.g100, marginVertical: 20 }} />

                <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 12, color: C.g600 }}>Cuenta bancaria de origen</Text>
                <Pressable onPress={() => setShowBankPicker(!showBankPicker)} style={{ marginTop: 6, padding: 12, borderRadius: 12, borderWidth: 1.5, borderColor: C.g200, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <Monogram text={bank.icon} size={38} radius={99} idx={bank.idx} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 14, color: C.navy }}>{bank.bank}</Text>
                    <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500 }}>{bank.type} · {bank.number}</Text>
                  </View>
                  <Icon name="caret-down" size={18} color={C.g400} />
                </Pressable>
                {showBankPicker ? (
                  <View style={{ marginTop: 4, borderRadius: 12, borderWidth: 1, borderColor: C.g200, overflow: 'hidden' }}>
                    {BANK_ACCOUNTS.map((b, i) => (
                      <Pressable key={b.id} onPress={() => { setSelectedBank(i); setShowBankPicker(false); }} style={{ padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: i === selectedBank ? C.purple50 : '#fff', borderBottomWidth: 1, borderBottomColor: C.g100 }}>
                        <Monogram text={b.icon} size={34} radius={99} idx={b.idx} />
                        <View style={{ flex: 1 }}>
                          <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 13, color: C.navy }}>{b.bank}</Text>
                          <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500 }}>{b.type} · {b.number}</Text>
                        </View>
                        {i === selectedBank ? <Icon name="check-circle" size={20} fill color={C.purple} /> : null}
                      </Pressable>
                    ))}
                  </View>
                ) : null}

                <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 12, color: C.g600, marginTop: 18 }}>Método de depósito</Text>
                <View style={{ gap: 8, marginTop: 8 }}>
                  {[
                    { id: 'transfer', label: 'Transferencia bancaria', desc: 'Inmediato · Sin comisión', icon: 'arrows-left-right' },
                    { id: 'deposit', label: 'Depósito directo', desc: '24-48 horas · Sin comisión', icon: 'bank' },
                  ].map((m) => (
                    <Pressable key={m.id} onPress={() => setMethod(m.id)} style={{ padding: 14, borderRadius: 12, backgroundColor: method === m.id ? C.purple50 : '#fff', borderWidth: 1.5, borderColor: method === m.id ? C.purple : C.g200, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                      <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: method === m.id ? 'rgba(101,24,248,0.12)' : C.g100, alignItems: 'center', justifyContent: 'center' }}>
                        <Icon name={m.icon} size={20} color={method === m.id ? C.purple : C.g600} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 14, color: C.navy }}>{m.label}</Text>
                        <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500 }}>{m.desc}</Text>
                      </View>
                      <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: method === m.id ? C.purple : C.g300, alignItems: 'center', justifyContent: 'center' }}>
                        {method === m.id ? <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: C.purple }} /> : null}
                      </View>
                    </Pressable>
                  ))}
                </View>

                <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 12, color: C.g600, marginTop: 18 }}>Concepto (opcional)</Text>
                <TextInput
                  value={reference} onChangeText={setReference} placeholder="Ej: Depósito para inversión" placeholderTextColor={C.g400}
                  style={{ height: 48, borderRadius: 12, backgroundColor: C.g50, borderWidth: 1.5, borderColor: C.g200, paddingHorizontal: 14, fontFamily: FONT.body, fontSize: 14, color: C.navy, marginTop: 6, paddingVertical: 0 }}
                />
                <View style={{ marginTop: 24 }}>
                  <FButton variant="primary" size="lg" icon="arrow-right" block disabled={!isValid} onPress={() => setStep(2)}>Continuar</FButton>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 8, marginTop: 14 }}>
                  <Icon name="shield-check" size={14} color={C.g400} />
                  <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g400 }}>Transacción protegida y encriptada</Text>
                </View>
              </>
            )}

            {step === 2 && (
              <>
                <View style={{ alignItems: 'center', marginTop: 20 }}>
                  <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 12, letterSpacing: 0.8, color: C.g500 }}>MONTO A DEPOSITAR</Text>
                  <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 40, color: C.navy, marginTop: 8 }}>{money(numAmount)}</Text>
                </View>
                <View style={{ backgroundColor: C.g50, borderRadius: 16, padding: 18, marginTop: 24 }}>
                  <DRow k="Cuenta origen" v={bank.bank} sub={`${bank.type} · ${bank.number}`} />
                  <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 12 }} />
                  <DRow k="Método" v={method === 'transfer' ? 'Transferencia bancaria' : 'Depósito directo'} />
                  <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 12 }} />
                  <DRow k="Tiempo estimado" v={method === 'transfer' ? 'Inmediato' : '24-48 horas'} />
                  <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 12 }} />
                  <DRow k="Comisión" v="$0.00" highlight />
                  {reference ? (<><View style={{ height: 1, backgroundColor: C.g200, marginVertical: 12 }} /><DRow k="Concepto" v={reference} /></>) : null}
                  <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 14 }} />
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 15, color: C.navy }}>Total</Text>
                    <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 20, color: C.navy }}>{money(numAmount)}</Text>
                  </View>
                </View>
                <View style={{ marginTop: 24 }}>
                  <FButton variant="primary" size="lg" icon="check-circle" block onPress={handleConfirm}>Confirmar depósito</FButton>
                </View>
              </>
            )}

            {step === 3 && (
              <View style={{ alignItems: 'center', paddingTop: 32, paddingBottom: 16 }}>
                <LinearGradient colors={['#00c48c', '#00e6a0']} style={{ width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' }} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                  <Icon name="check" size={36} fill color="#fff" />
                </LinearGradient>
                <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 22, color: C.navy, marginTop: 20 }}>Depósito exitoso</Text>
                <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 32, color: C.navy, marginTop: 8 }}>{money(numAmount)}</Text>
                <Text style={{ fontFamily: FONT.body, fontSize: 14, color: C.g500, marginTop: 10, textAlign: 'center' }}>
                  Tu saldo se actualizará {method === 'transfer' ? 'de forma inmediata' : 'en 24-48 horas'}.
                </Text>
                <View style={{ marginTop: 28, alignSelf: 'stretch' }}>
                  <FButton variant="primary" size="lg" block onPress={onClose}>Listo</FButton>
                </View>
              </View>
            )}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function DRow({ k, v, sub, highlight }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: sub ? 'flex-start' : 'center' }}>
      <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600 }}>{k}</Text>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 14, color: highlight ? C.success : C.navy }}>{v}</Text>
        {sub ? <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g500, marginTop: 1 }}>{sub}</Text> : null}
      </View>
    </View>
  );
}

/* ─── Notifications sheet ─── */
const NOTIFICATIONS_DATA = [
  { id: 1, read: false, time: 'Hace 5 min', title: 'Inversión confirmada', body: 'Tu inversión de $1,000.00 en Banco Guayaquil S.A. ha sido procesada exitosamente.', icon: 'check-circle', iconColor: '#00c48c', iconBg: '#e0f8ef' },
  { id: 2, read: false, time: 'Hace 2h', title: 'Alerta de precio', body: 'Holcim Ecuador (HCEM) subió +4.15% hoy. Precio actual: $58.00.', icon: 'trend-up', iconColor: '#00c48c', iconBg: '#e0f8ef' },
  { id: 3, read: false, time: 'Hace 6h', title: 'Nuevo producto disponible', body: 'Certificado de depósito de Produbanco con 7.45% de rendimiento a 120 días.', icon: 'star', iconColor: '#6518f8', iconBg: '#f7f3ff' },
  { id: 4, read: true, time: 'Ayer', title: 'Depósito recibido', body: 'Se acreditaron $5,000.00 a tu cuenta desde Banco Pichincha ****4821.', icon: 'arrow-down', iconColor: '#008aff', iconBg: '#e0f0ff' },
  { id: 5, read: true, time: 'Hace 2 días', title: 'Vencimiento próximo', body: 'Tu certificado de Banco Guayaquil S.A. vence en 15 días. Ganancia estimada: $82.50.', icon: 'calendar', iconColor: '#ffab00', iconBg: '#fff4d6' },
  { id: 6, read: true, time: 'Hace 3 días', title: 'Dividendo acreditado', body: 'Recibiste $12.40 en dividendos de Corporación Favorita (FVE).', icon: 'coins', iconColor: '#00c48c', iconBg: '#e0f8ef' },
  { id: 7, read: true, time: 'Hace 5 días', title: 'Mercado cerrado', body: 'La Bolsa de Valores de Quito estará cerrada el 24 de mayo por feriado.', icon: 'info', iconColor: '#008aff', iconBg: '#e0f0ff' },
];

export function NotificationsSheet({ open, onClose }) {
  const [filter, setFilter] = useState('all');
  const [items, setItems] = useState(NOTIFICATIONS_DATA);
  const unread = items.filter((n) => !n.read).length;
  const filtered = filter === 'all' ? items : items.filter((n) => !n.read);

  if (!open) return null;

  return (
    <Modal transparent visible={open} animationType="fade" onRequestClose={onClose}>
      <Pressable onPress={onClose} style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(5,5,79,0.40)', justifyContent: 'flex-end' }]}>
        <Pressable onPress={(e) => e.stopPropagation()} style={{ backgroundColor: C.surface, borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '85%' }}>
          <View style={{ width: 36, height: 4, borderRadius: 99, backgroundColor: C.g300, alignSelf: 'center', marginTop: 10 }} />
          <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 20, color: C.navy }}>Notificaciones</Text>
                {unread > 0 ? (
                  <View style={{ backgroundColor: C.purple, borderRadius: 99, paddingHorizontal: 6, minWidth: 20, height: 20, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 11, color: '#fff' }}>{unread}</Text>
                  </View>
                ) : null}
              </View>
              <Pressable onPress={onClose} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: C.g100, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="x" size={18} color={C.g700} />
              </Pressable>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, paddingBottom: 12 }}>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <FChip selected={filter === 'all'} onPress={() => setFilter('all')}>Todas</FChip>
                <FChip selected={filter === 'unread'} onPress={() => setFilter('unread')}>Sin leer</FChip>
              </View>
              {unread > 0 ? (
                <Pressable onPress={() => setItems(items.map((n) => ({ ...n, read: true })))}>
                  <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 12, color: C.purple }}>Marcar todas leídas</Text>
                </Pressable>
              ) : null}
            </View>
          </View>
          <View style={{ height: 1, backgroundColor: C.g100 }} />
          <ScrollView>
            {filtered.length === 0 ? (
              <View style={{ paddingVertical: 48, alignItems: 'center' }}>
                <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: C.g100, alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="bell-slash" size={28} color={C.g400} />
                </View>
                <Text style={{ fontFamily: FONT.body, fontWeight: '600', fontSize: 16, color: C.navy, marginTop: 14 }}>Todo al día</Text>
                <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g500, marginTop: 4 }}>No tienes notificaciones sin leer</Text>
              </View>
            ) : (
              filtered.map((n, i) => (
                <Pressable key={n.id} onPress={() => setItems(items.map((nn) => nn.id === n.id ? { ...nn, read: true } : nn))} style={{ flexDirection: 'row', gap: 12, padding: 14, paddingHorizontal: 20, backgroundColor: n.read ? '#fff' : 'rgba(101,24,248,0.03)', borderBottomWidth: i < filtered.length - 1 ? 1 : 0, borderBottomColor: C.g100 }}>
                  <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: n.iconBg, alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={n.icon} size={20} fill color={n.iconColor} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                      <Text style={{ fontFamily: FONT.body, fontWeight: n.read ? '500' : '700', fontSize: 14, color: C.navy }}>{n.title}</Text>
                      {!n.read ? <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: C.purple }} /> : null}
                    </View>
                    <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600, lineHeight: 18, marginTop: 3 }}>{n.body}</Text>
                    <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g400, marginTop: 5 }}>{n.time}</Text>
                  </View>
                </Pressable>
              ))
            )}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

/* ─── Invest / Quote sheet ───
 * Drives the "Cotizar" (stocks) and "Invertir" (fixed income) actions. The
 * `target` is { kind: 'stock' | 'fixed', item }. Two steps + a success state,
 * mirroring the deposit flow so the whole app shares one buy paradigm. */
const FEE_RATE = 0.0035; // 0.35% comisión bursátil

export function InvestSheet({ target, onClose, onSuccess }) {
  const [step, setStep] = useState(1);
  const [qty, setQty] = useState('');       // stock: shares · fixed: amount

  useEffect(() => {
    if (target) { setStep(1); setQty(''); }
  }, [target]);

  if (!target) return null;
  const { kind, item } = target;
  const isStock = kind === 'stock';
  const n = parseFloat(qty.replace(/,/g, '')) || 0;

  // Derived figures per instrument type.
  const stock = isStock ? {
    shares: Math.floor(n),
    subtotal: Math.floor(n) * item.price,
    fee: Math.floor(n) * item.price * FEE_RATE,
  } : null;
  if (stock) stock.total = stock.subtotal + stock.fee;

  const fixed = !isStock ? {
    amount: n,
    gain: n * (item.gain / 100) * (item.days / 365),
  } : null;
  if (fixed) fixed.total = fixed.amount + fixed.gain;

  const minQty = isStock ? item.minBuy : item.min;
  const maxQty = isStock ? item.maxBuy : Math.floor(CASH_BALANCE);
  const cost = isStock ? stock.total : fixed.amount;
  const tooLow = isStock ? stock.shares < minQty : fixed.amount < minQty;
  const tooHigh = isStock ? stock.shares > maxQty : false;
  const overBalance = cost > CASH_BALANCE;
  const isValid = n > 0 && !tooLow && !tooHigh && !overBalance;

  const quickFixed = [item.min, item.min * 2, item.min * 5, Math.floor(CASH_BALANCE)];

  const handleConfirm = () => {
    setStep(3);
    setTimeout(() => {
      onSuccess?.(isStock
        ? `Compra de ${stock.shares} ${item.ticker} ejecutada`
        : `Inversión de ${money(fixed.amount)} confirmada`);
    }, 1700);
  };

  const title = step === 3 ? '' : isStock ? 'Comprar acciones' : 'Invertir';

  return (
    <Modal transparent visible={!!target} animationType="fade" onRequestClose={onClose}>
      <Pressable onPress={onClose} style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(5,5,79,0.40)', justifyContent: 'flex-end' }]}>
        <Pressable onPress={(e) => e.stopPropagation()} style={{ backgroundColor: C.surface, borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '88%', overflow: 'hidden' }}>
          <View style={{ width: 36, height: 4, borderRadius: 99, backgroundColor: C.g300, alignSelf: 'center', marginTop: 10 }} />
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 14, paddingBottom: 6 }}>
            {step === 2 ? (
              <Pressable onPress={() => setStep(1)} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: C.g100, alignItems: 'center', justifyContent: 'center', marginRight: 8 }}>
                <Icon name="caret-left" size={18} color={C.g700} />
              </Pressable>
            ) : null}
            <Text style={{ flex: 1, fontFamily: FONT.disp, fontWeight: '600', fontSize: 20, color: C.navy }}>{title}</Text>
            <Pressable onPress={onClose} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: C.g100, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="x" size={18} color={C.g700} />
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32 }}>
            {step === 1 && (
              <>
                {/* Instrument header */}
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12, padding: 14, borderRadius: 14, backgroundColor: C.g50 }}>
                  <Monogram text={item.mono} size={44} radius={isStock ? 99 : 10} idx={item.idx} />
                  <View style={{ flex: 1 }}>
                    <Text numberOfLines={1} style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 14, color: C.navy }}>{item.name}</Text>
                    <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 2 }}>
                      {isStock ? `${item.ticker} · ${money(item.price)} / acción` : `${item.type} · ${item.gain.toFixed(2)}% anual`}
                    </Text>
                  </View>
                </View>

                <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 12, color: C.g600, marginTop: 18 }}>
                  {isStock ? 'Cantidad de acciones' : 'Monto a invertir'}
                </Text>
                <View style={{ height: 64, borderRadius: 12, backgroundColor: C.g50, borderWidth: 2, borderColor: qty ? C.purple : C.g200, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginTop: 6 }}>
                  {!isStock ? <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 28, color: qty ? C.navy : C.g400 }}>$</Text> : null}
                  <TextInput
                    value={qty}
                    onChangeText={(v) => setQty(v.replace(isStock ? /[^0-9]/g : /[^0-9.]/g, ''))}
                    placeholder={isStock ? '0' : '0.00'}
                    placeholderTextColor={C.g400}
                    keyboardType={isStock ? 'number-pad' : 'decimal-pad'}
                    style={{ flex: 1, fontFamily: FONT.mono, fontWeight: '700', fontSize: 28, color: C.navy, marginLeft: isStock ? 0 : 8, paddingVertical: 0 }}
                  />
                  {isStock ? <Text style={{ fontFamily: FONT.body, fontSize: 14, color: C.g500 }}>acciones</Text> : null}
                </View>
                {(tooLow || tooHigh || overBalance) && n > 0 ? (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 6 }}>
                    <Icon name="warning-circle" size={14} color={C.error} />
                    <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.error }}>
                      {overBalance ? 'Saldo insuficiente' : tooHigh
                        ? `Máximo: ${maxQty.toLocaleString()} ${isStock ? 'acciones' : ''}`
                        : `Mínimo: ${isStock ? minQty + ' acciones' : money(minQty)}`}
                    </Text>
                  </View>
                ) : null}

                {/* Quick picks */}
                <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
                  {(isStock ? [item.minBuy, Math.round(item.maxBuy * 0.25), Math.round(item.maxBuy * 0.5), item.maxBuy] : quickFixed).map((q, i) => (
                    <Pressable key={i} onPress={() => setQty(String(q))} style={{ flex: 1, height: 36, borderRadius: 999, backgroundColor: parseFloat(qty) === q ? C.purple : C.g100, alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 12, color: parseFloat(qty) === q ? '#fff' : C.g700 }}>{isStock ? q.toLocaleString() : '$' + q.toLocaleString()}</Text>
                    </Pressable>
                  ))}
                </View>

                {/* Live breakdown */}
                <View style={{ backgroundColor: C.g50, borderRadius: 16, padding: 16, marginTop: 20 }}>
                  {isStock ? (
                    <>
                      <DRow k="Precio por acción" v={money(item.price)} />
                      <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 10 }} />
                      <DRow k={`Subtotal (${stock.shares} acc.)`} v={money(stock.subtotal)} />
                      <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 10 }} />
                      <DRow k="Comisión (0.35%)" v={money(stock.fee)} />
                    </>
                  ) : (
                    <>
                      <DRow k="Tasa anual" v={item.gain.toFixed(2) + '%'} />
                      <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 10 }} />
                      <DRow k="Plazo" v={`${item.days} días`} />
                      <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 10 }} />
                      <DRow k="Ganancia estimada" v={money(fixed.gain)} highlight />
                    </>
                  )}
                  <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 12 }} />
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 15, color: C.navy }}>{isStock ? 'Total a pagar' : 'Total al vencimiento'}</Text>
                    <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 20, color: C.navy }}>{money(isStock ? stock.total : fixed.total)}</Text>
                  </View>
                </View>

                <View style={{ marginTop: 24 }}>
                  <FButton variant="primary" size="lg" icon="arrow-right" block disabled={!isValid} onPress={() => setStep(2)}>Continuar</FButton>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 8, marginTop: 14 }}>
                  <Icon name="shield-check" size={14} color={C.g400} />
                  <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g400 }}>Operación regulada por la Bolsa de Valores de Quito</Text>
                </View>
              </>
            )}

            {step === 2 && (
              <>
                <View style={{ alignItems: 'center', marginTop: 20 }}>
                  <Text style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 12, letterSpacing: 0.8, color: C.g500 }}>{isStock ? 'TOTAL A PAGAR' : 'MONTO A INVERTIR'}</Text>
                  <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 40, color: C.navy, marginTop: 8 }}>{money(isStock ? stock.total : fixed.amount)}</Text>
                </View>
                <View style={{ backgroundColor: C.g50, borderRadius: 16, padding: 18, marginTop: 24 }}>
                  <DRow k="Instrumento" v={item.name} sub={isStock ? item.ticker : item.type} />
                  <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 12 }} />
                  {isStock ? (
                    <>
                      <DRow k="Cantidad" v={`${stock.shares} acciones`} />
                      <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 12 }} />
                      <DRow k="Precio por acción" v={money(item.price)} />
                      <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 12 }} />
                      <DRow k="Comisión" v={money(stock.fee)} />
                    </>
                  ) : (
                    <>
                      <DRow k="Tasa anual" v={item.gain.toFixed(2) + '%'} />
                      <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 12 }} />
                      <DRow k="Plazo" v={`${item.days} días`} />
                      <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 12 }} />
                      <DRow k="Ganancia estimada" v={money(fixed.gain)} highlight />
                    </>
                  )}
                  <View style={{ height: 1, backgroundColor: C.g200, marginVertical: 14 }} />
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 15, color: C.navy }}>{isStock ? 'Total' : 'Recibes al final'}</Text>
                    <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 20, color: C.navy }}>{money(isStock ? stock.total : fixed.total)}</Text>
                  </View>
                </View>
                <View style={{ marginTop: 24 }}>
                  <FButton variant="primary" size="lg" icon="check-circle" block onPress={handleConfirm}>{isStock ? 'Confirmar compra' : 'Confirmar inversión'}</FButton>
                </View>
              </>
            )}

            {step === 3 && (
              <View style={{ alignItems: 'center', paddingTop: 32, paddingBottom: 16 }}>
                <LinearGradient colors={['#00c48c', '#00e6a0']} style={{ width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' }} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                  <Icon name="check" size={36} fill color="#fff" />
                </LinearGradient>
                <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 22, color: C.navy, marginTop: 20 }}>{isStock ? '¡Compra ejecutada!' : '¡Inversión confirmada!'}</Text>
                <Text style={{ fontFamily: FONT.body, fontSize: 14, color: C.g500, marginTop: 10, textAlign: 'center', lineHeight: 20 }}>
                  {isStock
                    ? `Adquiriste ${stock.shares} acciones de ${item.name}. Ya aparecen en tu portafolio.`
                    : `Invertiste ${money(fixed.amount)} en ${item.name}. Tu título ya está activo.`}
                </Text>
                <View style={{ marginTop: 28, alignSelf: 'stretch' }}>
                  <FButton variant="primary" size="lg" block onPress={onClose}>Listo</FButton>
                </View>
              </View>
            )}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
