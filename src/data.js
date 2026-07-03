export const CATEGORY_COLORS = {
  'Видео': '#8B5CF6',
  'Музыка': '#22C55E',
  'ИИ': '#3B82F6',
  'Игры': '#F59E0B',
  'Другое': '#EC4899',
};

function daysFromNow(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d;
}

export const initialSubscriptions = [
  { id: '1', name: 'Netflix', color: '#E50914', category: 'Видео', price: 3990, currency: '₸', cycle: 'месяц', nextChargeDate: daysFromNow(2), reminderEnabled: true },
  { id: '2', name: 'Spotify', color: '#1DB954', category: 'Музыка', price: 1990, currency: '₸', cycle: 'месяц', nextChargeDate: daysFromNow(5), reminderEnabled: true },
  { id: '3', name: 'Кинопоиск', color: '#FF5500', category: 'Видео', price: 2490, currency: '₸', cycle: 'месяц', nextChargeDate: daysFromNow(1), reminderEnabled: true },
  { id: '4', name: 'Яндекс Плюс', color: '#FFCC00', category: 'Другое', price: 2290, currency: '₸', cycle: 'месяц', nextChargeDate: daysFromNow(12), reminderEnabled: false },
  { id: '5', name: 'ChatGPT Plus', color: '#10A37F', category: 'ИИ', price: 9990, currency: '₸', cycle: 'месяц', nextChargeDate: daysFromNow(8), reminderEnabled: true },
  { id: '6', name: 'PlayStation Plus', color: '#003791', category: 'Игры', price: 4490, currency: '₸', cycle: 'месяц', nextChargeDate: daysFromNow(20), reminderEnabled: false },
];

export const budget = { monthlyLimit: 20000, currency: '₸' };

export const monthlyHistory = [
  { month: 'Фев', total: 18200 },
  { month: 'Мар', total: 19800 },
  { month: 'Апр', total: 21500 },
  { month: 'Май', total: 20100 },
  { month: 'Июн', total: 23400 },
  { month: 'Июл', total: 25240 },
];

export const presetServices = [
  { name: 'Netflix', color: '#E50914', category: 'Видео', price: 3990 },
  { name: 'Кинопоиск', color: '#FF5500', category: 'Видео', price: 2490 },
  { name: 'Яндекс Плюс', color: '#FFCC00', category: 'Другое', price: 2290 },
  { name: 'Spotify', color: '#1DB954', category: 'Музыка', price: 1990 },
  { name: 'Apple Music', color: '#FA57C1', category: 'Музыка', price: 1790 },
  { name: 'ChatGPT Plus', color: '#10A37F', category: 'ИИ', price: 9990 },
  { name: 'PlayStation Plus', color: '#003791', category: 'Игры', price: 4490 },
  { name: 'Xbox Game Pass', color: '#107C10', category: 'Игры', price: 3990 },
];
