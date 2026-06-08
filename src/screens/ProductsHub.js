// ProductsHub.js — Products hub (3 category cards + featured + market preview)
import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import Icon from '../components/Icon';
import { C, FONT, money } from '../theme';
import { FBadge, Delta, Monogram, SectionTitle, FButton } from '../components/Primitives';
import { PRODUCT_CATEGORIES, CERTIFICADOS, PAPEL_COMERCIAL, STOCKS } from '../data';

export function ProductsHubScreen({ onCategory }) {
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <Text style={{ fontFamily: FONT.body, fontSize: 14, color: C.g600, marginBottom: 24, lineHeight: 20 }}>
          Explora nuestras alternativas de inversión y encuentra el producto ideal para ti.
        </Text>

        <View style={{ gap: 12 }}>
          {PRODUCT_CATEGORIES.map((cat) => (
            <Pressable key={cat.id} onPress={() => onCategory(cat.id)} style={{
              backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 20, padding: 20,
              flexDirection: 'row', alignItems: 'center', gap: 16,
            }}>
              <View style={{
                width: 56, height: 56, borderRadius: 28,
                backgroundColor: cat.id === 'recomendadas' ? C.purple50 : cat.id === 'renta-fija' ? C.info100 : C.success100,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name={cat.icon} size={26} color={cat.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.disp, fontWeight: '600', fontSize: 17, color: C.navy }}>{cat.label}</Text>
                <Text style={{ fontFamily: FONT.body, fontSize: 13, color: C.g600, marginTop: 4, lineHeight: 18 }}>{cat.desc}</Text>
              </View>
              <Icon name="caret-right" size={20} color={C.g400} />
            </Pressable>
          ))}
        </View>

        <View style={{ marginTop: 32 }}><SectionTitle>Ofertas destacadas</SectionTitle></View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -20 }} contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}>
          {[...CERTIFICADOS.slice(0, 2), PAPEL_COMERCIAL[0]].map((p) => (
            <Pressable key={p.id} onPress={() => onCategory('renta-fija')} style={{ width: 220, backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, padding: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Monogram text={p.mono} size={36} idx={p.idx} />
                <FBadge kind="rating">{p.rating}</FBadge>
              </View>
              <Text style={{ fontFamily: FONT.body, fontWeight: '700', fontSize: 14, color: C.navy, marginTop: 12, lineHeight: 18 }}>{p.name}</Text>
              <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 2 }}>{p.type}</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 14 }}>
                <View>
                  <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g600 }}>Ganancia</Text>
                  <Text style={{ fontFamily: FONT.mono, fontWeight: '700', fontSize: 18, color: C.success }}>{p.gain.toFixed(2)}%</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={{ fontFamily: FONT.body, fontSize: 11, color: C.g600 }}>Plazo</Text>
                  <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 14, color: C.navy }}>desde {p.days} días</Text>
                </View>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        <View style={{ marginTop: 28 }}>
          <SectionTitle action={<FButton variant="ghost" size="sm" onPress={() => onCategory('acciones')}>Ver todos</FButton>}>Mercado accionario</SectionTitle>
        </View>
        <View style={{ backgroundColor: C.surface, borderWidth: 1, borderColor: C.g200, borderRadius: 16, overflow: 'hidden' }}>
          {STOCKS.slice(0, 4).map((s, i) => (
            <Pressable key={s.id} onPress={() => onCategory('acciones')} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: i === 3 ? 0 : 1, borderBottomColor: C.g100 }}>
              <Monogram text={s.mono} size={36} radius={99} idx={s.idx} />
              <View style={{ flex: 1 }}>
                <Text numberOfLines={1} style={{ fontFamily: FONT.body, fontWeight: '500', fontSize: 14, color: C.navy }}>{s.name}</Text>
                <Text style={{ fontFamily: FONT.body, fontSize: 12, color: C.g500, marginTop: 2 }}>{s.ticker}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ fontFamily: FONT.mono, fontWeight: '500', fontSize: 14, color: C.navy }}>{money(s.price)}</Text>
                <View style={{ marginTop: 2 }}><Delta value={s.change} /></View>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
