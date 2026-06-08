// data.js — mock data, mirrors data.jsx

export const ISSUERS = [
  { id: 1, name: 'Banco Guayaquil S.A.', mono: 'BG', rating: 'AAA', min: 1000, gain: 8.25, days: 156, type: 'Certificado de depósito', idx: 0, montoDisp: 80000, garantia: 'COSEDE (hasta $32,000)', pagoInteres: 'Al vencimiento', pagoCapital: 'Al vencimiento', calificadora: 'Pacific Credit Rating', updated: '02/06/2026' },
  { id: 2, name: 'Corporación Favorita C.A.', mono: 'CF', rating: 'AAA', min: 500, gain: 7.90, days: 90, type: 'Papel comercial', idx: 1, montoDisp: 120000, garantia: 'General', pagoInteres: 'Al vencimiento', pagoCapital: 'Al vencimiento', calificadora: 'Bankwatch Ratings', updated: '02/06/2026' },
  { id: 3, name: 'Banco Pichincha C.A.', mono: 'BP', rating: 'AAA', min: 2000, gain: 8.60, days: 270, type: 'Certificado de depósito', idx: 5, montoDisp: 150000, garantia: 'COSEDE (hasta $32,000)', pagoInteres: 'Trimestral', pagoCapital: 'Al vencimiento', calificadora: 'Pacific Credit Rating', updated: '02/06/2026' },
  { id: 4, name: 'Holcim Ecuador S.A.', mono: 'HC', rating: 'AA+', min: 1000, gain: 9.10, days: 360, type: 'Obligación', idx: 2, montoDisp: 90000, garantia: 'General', pagoInteres: 'Semestral', pagoCapital: 'Al vencimiento', calificadora: 'Bankwatch Ratings', updated: '01/06/2026' },
  { id: 5, name: 'Produbanco', mono: 'PB', rating: 'AA+', min: 750, gain: 7.45, days: 120, type: 'Papel comercial', idx: 3, montoDisp: 100000, garantia: 'COSEDE (hasta $32,000)', pagoInteres: 'Al vencimiento', pagoCapital: 'Al vencimiento', calificadora: 'Unionratings Calificadora de Riesgos', updated: '01/06/2026' },
];

export const STOCKS = [
  { id: 1, name: 'Fondo de Inversión Cotizado Fiducia ETF', ticker: 'FETF', price: 1.03, change: 0.00, mono: 'FI', idx: 0,
    series: [1.02, 1.03, 1.02, 1.03, 1.03, 1.02, 1.03, 1.03, 1.02, 1.03, 1.03, 1.03],
    maxBuy: 500, minBuy: 100,
    activos: [5761259.69, 6364653.47, 6887220.25, 7379349.12],
    patrimonio: [2145890.30, 2356712.45, 2587320.10, 2890415.67],
    capital: [1200000.00, 1200000.00, 1350000.00, 1350000.00],
    ingresos: [892340.15, 1023456.78, 1145678.90, 1267890.23] },
  { id: 2, name: 'Banco Guayaquil S.A.', ticker: 'BGYE', price: 2.36, change: 0.85, mono: 'BG', idx: 1,
    series: [2.20, 2.18, 2.25, 2.22, 2.30, 2.28, 2.31, 2.27, 2.33, 2.30, 2.34, 2.36],
    maxBuy: 1000, minBuy: 50,
    activos: [12450000, 13200000, 14100000, 15340000],
    patrimonio: [4300000, 4650000, 5100000, 5620000],
    capital: [2500000, 2500000, 2800000, 2800000],
    ingresos: [3200000, 3450000, 3890000, 4120000] },
  { id: 3, name: 'Banco de la Producción S.A. Produbanco', ticker: 'PROD', price: 1.69, change: 1.20, mono: 'PB', idx: 2,
    series: [1.60, 1.62, 1.58, 1.63, 1.65, 1.64, 1.66, 1.64, 1.67, 1.66, 1.68, 1.69],
    maxBuy: 800, minBuy: 100,
    activos: [9870000, 10450000, 11230000, 12100000],
    patrimonio: [3100000, 3400000, 3720000, 4050000],
    capital: [1800000, 1800000, 2000000, 2000000],
    ingresos: [2100000, 2350000, 2680000, 2920000] },
  { id: 4, name: 'Corporación Favorita C.A.', ticker: 'FVE', price: 2.02, change: -0.50, mono: 'CF', idx: 3,
    series: [2.10, 2.08, 2.06, 2.09, 2.05, 2.04, 2.06, 2.03, 2.04, 2.03, 2.03, 2.02],
    maxBuy: 600, minBuy: 50,
    activos: [18900000, 19800000, 20450000, 21300000],
    patrimonio: [7200000, 7650000, 8100000, 8560000],
    capital: [4500000, 4500000, 5000000, 5000000],
    ingresos: [5600000, 6100000, 6780000, 7200000] },
  { id: 5, name: 'Holcim Ecuador S.A.', ticker: 'HCEM', price: 50.00, change: 4.15, mono: 'HC', idx: 4,
    series: [46.5, 47, 46.8, 47.5, 48, 47.6, 48.4, 48.2, 49.1, 49, 49.6, 50],
    maxBuy: 200, minBuy: 10,
    activos: [8750000, 9200000, 9680000, 10350000],
    patrimonio: [3800000, 4100000, 4450000, 4890000],
    capital: [2200000, 2200000, 2500000, 2500000],
    ingresos: [1890000, 2100000, 2450000, 2780000] },
  { id: 6, name: 'Alicosta BK Holding S.A.', ticker: 'ABKH', price: 9.50, change: 2.10, mono: 'AB', idx: 5,
    series: [9, 9.1, 9.05, 9.15, 9.2, 9.18, 9.3, 9.25, 9.35, 9.4, 9.45, 9.5],
    maxBuy: 300, minBuy: 25,
    activos: [3450000, 3780000, 4120000, 4560000],
    patrimonio: [1200000, 1350000, 1500000, 1680000],
    capital: [800000, 800000, 900000, 900000],
    ingresos: [670000, 750000, 840000, 920000] },
  { id: 7, name: 'Asociación Mutualista de Ahorro y Crédito para la Vivienda Pichincha', ticker: 'AMAV', price: 89.00, change: 0.56, mono: 'MP', idx: 0,
    series: [87.5, 87.8, 87.6, 88, 88.2, 88.1, 88.4, 88.3, 88.6, 88.7, 88.9, 89],
    maxBuy: 100, minBuy: 5,
    activos: [6320000, 6780000, 7150000, 7620000],
    patrimonio: [2300000, 2500000, 2720000, 2980000],
    capital: [1400000, 1400000, 1600000, 1600000],
    ingresos: [1100000, 1250000, 1420000, 1580000] },
];

export const HOLDINGS = [
  { id: 1, name: 'Banco Guayaquil', ticker: 'BGYE', mono: 'BG', idx: 0, units: 1200, value: 2832.00, change: 3.21 },
  { id: 2, name: 'Holcim Ecuador', ticker: 'HCEM', mono: 'HC', idx: 2, units: 45, value: 2610.00, change: 8.40 },
  { id: 3, name: 'BG Certificado 156d', ticker: 'Renta fija', mono: 'BG', idx: 0, units: 1, value: 5412.30, change: 8.25 },
  { id: 4, name: 'Corporación Favorita', ticker: 'FVE', mono: 'CF', idx: 1, units: 800, value: 832.00, change: -1.20 },
  { id: 5, name: 'Produbanco', ticker: 'PROD', mono: 'PB', idx: 2, units: 450, value: 760.50, change: 1.20 },
  { id: 6, name: 'Mutualista Pichincha', ticker: 'AMAV', mono: 'MP', idx: 0, units: 10, value: 890.00, change: 0.56 },
  { id: 7, name: 'Produbanco Certificado 120d', ticker: 'Renta fija', mono: 'PB', idx: 3, units: 1, value: 3187.40, change: 7.45 },
];

export const PRODUCT_CATEGORIES = [
  { id: 'recomendadas', label: 'Ofertas recomendadas', icon: 'star', desc: 'Títulos seleccionados por Futuro', color: '#6518f8' },
  { id: 'renta-fija', label: 'Inversión de rentabilidad fija', icon: 'lock', desc: 'Todos los títulos de renta fija', color: '#008aff' },
  { id: 'acciones', label: 'Comprar acciones', icon: 'trend-up', desc: 'Acciones ecuatorianas en bolsa', color: '#00c48c' },
];

export const PORTFOLIO_SERIES = [42000, 42600, 43100, 42900, 43800, 44200, 44050, 45100, 45600, 46400, 47200, 48250];

// Per-range performance series for the portfolio chart. Each ends near the
// current total so the headline figure stays coherent across ranges.
export const PORTFOLIO_RANGE_SERIES = {
  '1M':   [46900, 47120, 46980, 47340, 47210, 47650, 47980, 48250],
  '3M':   [44100, 44800, 45200, 44950, 45800, 46500, 47200, 48250],
  '6M':   [40200, 41500, 42600, 42100, 43800, 45100, 46400, 48250],
  '1A':   [33800, 36200, 38100, 40500, 42300, 44600, 46100, 48250],
  'TODO': [12000, 18500, 24300, 30100, 36800, 41200, 45000, 48250],
};

// Cash-account movements (deposits, withdrawals, buys, dividends, interest,
// fees). `amount` is signed: positive = credit to cash, negative = debit.
export const MOVEMENTS = [
  { id: 'm1',  type: 'dividend',   title: 'Dividendo recibido',     ref: 'Corporación Favorita · FVE', date: '06 jun 2026', amount: 12.40,    status: 'Acreditado' },
  { id: 'm2',  type: 'buy',        title: 'Compra de acciones',     ref: 'Holcim Ecuador · 12 HCEM',   date: '04 jun 2026', amount: -600.00,  status: 'Liquidada' },
  { id: 'm3',  type: 'deposit',    title: 'Depósito',               ref: 'Banco Pichincha ****4821',   date: '02 jun 2026', amount: 5000.00,  status: 'Acreditado' },
  { id: 'm4',  type: 'interest',   title: 'Interés de certificado', ref: 'Banco Guayaquil · CD 156d',  date: '01 jun 2026', amount: 87.13,    status: 'Acreditado' },
  { id: 'm5',  type: 'buy',        title: 'Compra de título',       ref: 'Produbanco · CD 120d',       date: '28 may 2026', amount: -750.00,  status: 'Liquidada' },
  { id: 'm6',  type: 'withdrawal', title: 'Retiro a banco',         ref: 'Banco Guayaquil ****7653',   date: '24 may 2026', amount: -1200.00, status: 'Procesado' },
  { id: 'm7',  type: 'dividend',   title: 'Dividendo recibido',     ref: 'Banco Guayaquil · BGYE',     date: '20 may 2026', amount: 38.64,    status: 'Acreditado' },
  { id: 'm8',  type: 'deposit',    title: 'Depósito',               ref: 'Banco Pichincha ****4821',   date: '15 may 2026', amount: 3000.00,  status: 'Acreditado' },
  { id: 'm9',  type: 'buy',        title: 'Compra de acciones',     ref: 'Banco Guayaquil · 1,200 BGYE', date: '12 may 2026', amount: -2640.00, status: 'Liquidada' },
  { id: 'm10', type: 'fee',        title: 'Comisión bursátil',      ref: 'Casa de Valores Futuro',     date: '12 may 2026', amount: -5.28,    status: 'Cobrado' },
  { id: 'm11', type: 'deposit',    title: 'Depósito inicial',       ref: 'Banco Guayaquil ****7653',   date: '02 may 2026', amount: 10000.00, status: 'Acreditado' },
];

// Trading orders (órdenes de negociación) shown in the portfolio / profile.
export const ORDERS = [
  { id: 'o1', side: 'buy',  name: 'Holcim Ecuador',     ticker: 'HCEM', mono: 'HC', idx: 2, units: 12,   price: 50.00, date: '04 jun 2026 · 10:32', status: 'executed' },
  { id: 'o2', side: 'sell', name: 'Banco Guayaquil',    ticker: 'BGYE', mono: 'BG', idx: 0, units: 200,  price: 2.40,  date: '03 jun 2026 · 14:05', status: 'pending' },
  { id: 'o3', side: 'buy',  name: 'Produbanco',         ticker: 'PROD', mono: 'PB', idx: 2, units: 450,  price: 1.66,  date: '28 may 2026 · 09:48', status: 'executed' },
  { id: 'o4', side: 'buy',  name: 'Banco Guayaquil',    ticker: 'BGYE', mono: 'BG', idx: 0, units: 1200, price: 2.20,  date: '12 may 2026 · 11:20', status: 'executed' },
  { id: 'o5', side: 'buy',  name: 'Corporación Favorita', ticker: 'FVE', mono: 'CF', idx: 1, units: 800, price: 2.04,  date: '08 may 2026 · 15:11', status: 'executed' },
  { id: 'o6', side: 'buy',  name: 'Alicosta BK Holding', ticker: 'ABKH', mono: 'AB', idx: 5, units: 50,  price: 9.30,  date: '30 abr 2026 · 13:02', status: 'cancelled' },
];

export const CERTIFICADOS = [
  { id: 101, name: 'Cooperativa de Ahorro y Crédito Chibuleo Ltda.', mono: 'CH', idx: 1, rating: 'BBB+', min: 500, gain: 7.25, days: 61, type: 'Certificados de depósito', montoDisp: 10000, garantia: 'COSEDE (hasta $32,000)', pagoInteres: 'Al vencimiento', pagoCapital: 'Al vencimiento', calificadora: 'Unionratings Calificadora de Riesgos', updated: '02/06/2026' },
  { id: 102, name: 'Banco Amazonas S.A.', mono: 'BA', idx: 2, rating: 'AA+', min: 500, gain: 5.30, days: 30, type: 'Certificados de depósito', montoDisp: 50000, garantia: 'COSEDE (hasta $32,000)', pagoInteres: 'Al vencimiento', pagoCapital: 'Al vencimiento', calificadora: 'Pacific Credit Rating', updated: '02/06/2026' },
  { id: 103, name: 'Cooperativa de Ahorro y Crédito Alianza del Valle Ltda.', mono: 'AV', idx: 3, rating: 'A+', min: 600, gain: 6.00, days: 90, type: 'Certificados de depósito', montoDisp: 25000, garantia: 'COSEDE (hasta $32,000)', pagoInteres: 'Mensual', pagoCapital: 'Al vencimiento', calificadora: 'Bankwatch Ratings', updated: '01/06/2026' },
  { id: 104, name: 'Banco Pichincha C.A.', mono: 'BP', idx: 5, rating: 'AAA', min: 1000, gain: 4.85, days: 180, type: 'Certificados de depósito', montoDisp: 100000, garantia: 'COSEDE (hasta $32,000)', pagoInteres: 'Trimestral', pagoCapital: 'Al vencimiento', calificadora: 'Pacific Credit Rating', updated: '02/06/2026' },
];

export const PAPEL_COMERCIAL = [
  { id: 201, name: 'Pofidel S.A. (Arroz Imperial)', mono: 'PF', idx: 4, rating: 'AAA-', min: 1000, gain: 8.00, days: 156, type: 'Papel comercial', montoDisp: 75000, garantia: 'General', pagoInteres: 'Al vencimiento', pagoCapital: 'Al vencimiento', calificadora: 'Bankwatch Ratings', updated: '02/06/2026' },
  { id: 202, name: 'Empacadora Grupo Granmar S.A. (Empagran)', mono: 'EG', idx: 0, rating: 'AAA-', min: 1000, gain: 7.50, days: 126, type: 'Papel comercial', montoDisp: 60000, garantia: 'General', pagoInteres: 'Semestral', pagoCapital: 'Al vencimiento', calificadora: 'Unionratings Calificadora de Riesgos', updated: '01/06/2026' },
  { id: 203, name: 'Pofidel S.A.', mono: 'PF', idx: 4, rating: 'AAA-', min: 1000, gain: 8.25, days: 180, type: 'Papel comercial', montoDisp: 45000, garantia: 'General', pagoInteres: 'Al vencimiento', pagoCapital: 'Al vencimiento', calificadora: 'Bankwatch Ratings', updated: '02/06/2026' },
];

export const SORT_OPTIONS = [
  { id: 'name', label: 'Emisor' },
  { id: 'price', label: 'Precio de compra' },
  { id: 'change', label: 'Variación 48h' },
];

export const RANGE_OPTIONS = [
  'Ninguno', '$1 – $1,000', '$1,001 – $5,000', '$5,001 – $10,000',
  '$10,001 – $25,000', '$25,001 – $50,000', '$50,001 – $100,000', 'Más de $100,000',
];

export const ECUADOR_PROVINCES = [
  'Azuay','Bolívar','Cañar','Carchi','Chimborazo','Cotopaxi','El Oro','Esmeraldas',
  'Galápagos','Guayas','Imbabura','Loja','Los Ríos','Manabí','Morona Santiago',
  'Napo','Orellana','Pastaza','Pichincha','Santa Elena','Santo Domingo de los Tsáchilas',
  'Sucumbíos','Tungurahua','Zamora-Chinchipe',
];

export const ECUADOR_BANKS = [
  'Banco del Pacífico','Banco Guayaquil','Banco Pichincha','Banco Bolivariano',
  'Banco Internacional','Banco Produbanco','Banco de Loja','Banco de Machala',
  'Cooperativa JEP','Cooperativa Jardín Azuayo','Otro',
];

export const OCCUPATIONS = [
  'Empleado privado','Empleado público','Trabajador independiente','Dueño de negocio',
  'Jubilado','Estudiante','Ama de casa','Desempleado','Otro',
];

// Logo image lookup keyed by mono code — corresponds to renamed assets/logos/*.{png,jpg,webp}
export const LOGOS = {
  BG: require('../assets/logos/bg.png'),
  CF: require('../assets/logos/cf.webp'),
  BP: require('../assets/logos/bp.webp'),
  HC: require('../assets/logos/hc.png'),
  PB: require('../assets/logos/pb.png'),
  FI: require('../assets/logos/fi.png'),
  AB: require('../assets/logos/ab.png'),
  MP: require('../assets/logos/mp.png'),
  BA: require('../assets/logos/ba.jpg'),
  AV: require('../assets/logos/av.jpg'),
  CH: require('../assets/logos/ch.png'),
  EG: require('../assets/logos/eg.png'),
  SC: require('../assets/logos/sc.png'),
  PF: require('../assets/logos/pf.jpg'),
};

export const SLIDES = {
  s2: require('../assets/slides/slide2.png'),
  s3: require('../assets/slides/slide3.png'),
  s4: require('../assets/slides/slide4.png'),
};

export const BRAND = {
  full_white: require('../assets/brand/logo-full-white.png'),
  full_navy: require('../assets/brand/logo-full-navy.png'),
  mark: require('../assets/brand/logo-mark.png'),
  avatar: require('../assets/logos/washington-arellano.png'),
};
