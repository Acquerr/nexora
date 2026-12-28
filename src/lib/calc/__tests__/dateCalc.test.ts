import { describe, expect, it } from 'vitest';
import {
  addDays, addMonths, ageOn, dateDifference, daysInMonth, formatIsoDate, fromDays, isLeapYear, isValidDate,
  parseIsoDate, shiftDate, toDays, weekday, type CivilDate,
} from '../dateCalc';

const D = (s: string): CivilDate => {
  const r = parseIsoDate(s);
  if (!r.ok) throw new Error('geçersiz test tarihi ' + s);
  return r.value;
};
const iso = (r: { ok: boolean; value?: CivilDate }) => (r.ok && r.value ? formatIsoDate(r.value) : 'HATA');

describe('artık yıl (USNO / Gregoryen kuralı)', () => {
  it('4’e bölünenler artık', () => { for (const y of [1992, 1996, 2004, 2024, 2400]) expect(isLeapYear(y)).toBe(true); });
  it('yüzyıl yılları: yalnızca 400’e bölünenler artık', () => {
    for (const y of [1600, 2000, 2400]) expect(isLeapYear(y)).toBe(true);
    for (const y of [1700, 1800, 1900, 2100, 2200, 2300]) expect(isLeapYear(y)).toBe(false);
  });
  it('4’e bölünmeyenler artık değil', () => { for (const y of [2023, 2025, 2026, 2027]) expect(isLeapYear(y)).toBe(false); });
  it('400 yıllık döngüde 97 artık yıl ve 146 097 gün', () => {
    let leaps = 0;
    for (let y = 2001; y <= 2400; y++) if (isLeapYear(y)) leaps++;
    expect(leaps).toBe(97);
    expect(toDays(D('2401-01-01')) - toDays(D('2001-01-01'))).toBe(146097);
    expect(146097 / 400).toBeCloseTo(365.2425, 10);
  });
  it('ay uzunlukları', () => {
    expect(daysInMonth(2024, 2)).toBe(29);
    expect(daysInMonth(2023, 2)).toBe(28);
    expect(daysInMonth(1900, 2)).toBe(28);
    expect(daysInMonth(2000, 2)).toBe(29);
    expect([1, 3, 5, 7, 8, 10, 12].every((m) => daysInMonth(2025, m) === 31)).toBe(true);
    expect([4, 6, 9, 11].every((m) => daysInMonth(2025, m) === 30)).toBe(true);
  });
});

describe('ayrıştırma ve doğrulama', () => {
  it('geçerli tarih', () => expect(D('2026-12-25')).toEqual({ y: 2026, m: 12, d: 25 }));
  it('29 Şubat yalnızca artık yılda geçerli', () => {
    expect(parseIsoDate('2024-02-29').ok).toBe(true);
    expect(parseIsoDate('2023-02-29')).toEqual({ ok: false, error: 'invalid' });
    expect(parseIsoDate('1900-02-29')).toEqual({ ok: false, error: 'invalid' });
  });
  it('bozuk girdiler reddedilir', () => {
    for (const s of ['', '2026-13-01', '2026-00-10', '2026-04-31', '25.12.2026', '2026-1-1', 'abc', '0000-01-01', '2026-12-25x']) {
      expect(parseIsoDate(s)).toEqual({ ok: false, error: 'invalid' });
    }
  });
  it('isValidDate', () => { expect(isValidDate(2024, 2, 29)).toBe(true); expect(isValidDate(2025, 2, 29)).toBe(false); expect(isValidDate(2025.5, 1, 1)).toBe(false); });
  it('biçimleme gidiş-dönüş', () => expect(formatIsoDate(D('0999-01-05'))).toBe('0999-01-05'));
});

describe('gün sayısı ve hafta günü', () => {
  it('1970-01-01 = 0', () => expect(toDays(D('1970-01-01'))).toBe(0));
  it('JS Date (UTC) ile çapraz doğrulama: 1900–2100 arası her gün', () => {
    for (let n = toDays(D('1900-01-01')); n <= toDays(D('2100-12-31')); n++) {
      const dt = new Date(n * 86400000);
      const c = fromDays(n);
      expect([c.y, c.m, c.d]).toEqual([dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate()]);
      expect(toDays(c)).toBe(n);
      expect(weekday(c)).toBe(dt.getUTCDay());
    }
  });
  it('JS Date ile çapraz doğrulama: 1–9999 örnekleri', () => {
    for (const [y, m, d] of [[1, 1, 1], [4, 2, 29], [100, 3, 1], [400, 2, 29], [1582, 10, 15], [1600, 2, 29], [2400, 12, 31], [5000, 7, 4], [9999, 12, 31]]) {
      const dt = new Date(Date.UTC(2000, m - 1, d)); dt.setUTCFullYear(y);
      const n = toDays({ y, m, d });
      expect(n).toBe(Math.round(dt.getTime() / 86400000));
      expect(fromDays(n)).toEqual({ y, m, d });
    }
  });
  it('hafta günü: 25 Aralık 2026 Cuma, 27 Aralık 2026 Pazar, 1 Ocak 2000 Cumartesi', () => {
    expect(weekday(D('2026-12-25'))).toBe(5);
    expect(weekday(D('2026-12-27'))).toBe(0);
    expect(weekday(D('2000-01-01'))).toBe(6);
  });
  it('yıl uzunlukları: 2023 → 365, 2024 → 366, 1900 → 365, 2000 → 366', () => {
    const len = (y: number) => toDays({ y: y + 1, m: 1, d: 1 }) - toDays({ y, m: 1, d: 1 });
    expect([len(2023), len(2024), len(1900), len(2000)]).toEqual([365, 366, 365, 366]);
  });
});

describe('addMonths / addDays / shiftDate', () => {
  it('31 Ocak + 1 ay = Şubat sonu (artık olmayan/artık)', () => {
    expect(iso(addMonths(D('2023-01-31'), 1))).toBe('2023-02-28');
    expect(iso(addMonths(D('2024-01-31'), 1))).toBe('2024-02-29');
  });
  it('31 Mart − 1 ay = 28/29 Şubat', () => expect(iso(addMonths(D('2023-03-31'), -1))).toBe('2023-02-28'));
  it('29 Şubat ± 1 yıl = 28 Şubat', () => {
    expect(iso(shiftDate(D('2024-02-29'), 1, 'year', 'add'))).toBe('2025-02-28');
    expect(iso(shiftDate(D('2024-02-29'), 1, 'year', 'subtract'))).toBe('2023-02-28');
    expect(iso(shiftDate(D('2024-02-29'), 4, 'year', 'add'))).toBe('2028-02-29');
  });
  it('12 ay = 1 yıl', () => expect(iso(addMonths(D('2025-06-15'), 12))).toBe(iso(shiftDate(D('2025-06-15'), 1, 'year', 'add'))));
  it('yıl sınırını aşar: Aralık + 1 ay = Ocak (ertesi yıl)', () => expect(iso(addMonths(D('2025-12-15'), 1))).toBe('2026-01-15'));
  it('gün ekleme ay ve yıl sınırlarını aşar', () => {
    expect(iso(addDays(D('2025-12-31'), 1))).toBe('2026-01-01');
    expect(iso(addDays(D('2024-02-28'), 1))).toBe('2024-02-29');
    expect(iso(addDays(D('2023-02-28'), 1))).toBe('2023-03-01');
    expect(iso(addDays(D('2026-01-01'), -1))).toBe('2025-12-31');
  });
  it('hafta ve gün', () => {
    expect(iso(shiftDate(D('2026-12-25'), 2, 'week', 'add'))).toBe('2027-01-08');
    expect(iso(shiftDate(D('2026-12-25'), 100, 'day', 'subtract'))).toBe('2026-09-16');
  });
  it('geçersiz miktar', () => {
    expect(shiftDate(D('2026-01-01'), -1, 'day', 'add')).toEqual({ ok: false, error: 'negative' });
    expect(shiftDate(D('2026-01-01'), 1.5, 'day', 'add')).toEqual({ ok: false, error: 'invalid' });
    expect(shiftDate(D('2026-01-01'), NaN, 'day', 'add')).toEqual({ ok: false, error: 'invalid' });
  });
  it('yıl aralığı dışı', () => {
    expect(shiftDate(D('9999-12-31'), 1, 'day', 'add')).toEqual({ ok: false, error: 'range' });
    expect(shiftDate(D('0001-01-01'), 1, 'day', 'subtract')).toEqual({ ok: false, error: 'range' });
    expect(shiftDate(D('9999-06-01'), 1, 'year', 'add')).toEqual({ ok: false, error: 'range' });
  });
});

describe('dateDifference', () => {
  it('2024-01-01 → 2025-01-01 = 366 gün (1 yıl)', () => {
    const r = dateDifference(D('2024-01-01'), D('2025-01-01'));
    expect(r.ok && [r.value.totalDays, r.value.years, r.value.months, r.value.days]).toEqual([366, 1, 0, 0]);
  });
  it('2023-01-01 → 2024-01-01 = 365 gün', () => expect((dateDifference(D('2023-01-01'), D('2024-01-01')) as { value: { totalDays: number } }).value.totalDays).toBe(365));
  it('1990-05-15 → 2026-12-25 = 36 yıl 7 ay 10 gün', () => {
    const r = dateDifference(D('1990-05-15'), D('2026-12-25'));
    expect(r.ok && [r.value.years, r.value.months, r.value.days]).toEqual([36, 7, 10]);
  });
  it('31 Ocak → 1 Mart: 1 ay 1 gün (ay sonu kuralı)', () => {
    for (const y of [2023, 2024]) {
      const r = dateDifference(D(`${y}-01-31`), D(`${y}-03-01`));
      expect(r.ok && [r.value.years, r.value.months, r.value.days]).toEqual([0, 1, 1]);
    }
  });
  it('aynı gün: 0', () => {
    const r = dateDifference(D('2026-12-25'), D('2026-12-25'));
    expect(r.ok && [r.value.totalDays, r.value.weeks, r.value.remainderDays, r.value.years, r.value.months, r.value.days, r.value.reversed]).toEqual([0, 0, 0, 0, 0, 0, false]);
  });
  it('ters sırada: aynı fark, reversed bayrağı', () => {
    const f = dateDifference(D('2026-01-01'), D('2026-12-25'));
    const b = dateDifference(D('2026-12-25'), D('2026-01-01'));
    expect(f.ok && b.ok && f.value.totalDays === b.value.totalDays && !f.value.reversed && b.value.reversed).toBe(true);
  });
  it('hafta ve artan gün: 100 gün = 14 hafta 2 gün', () => {
    const r = dateDifference(D('2026-01-01'), D('2026-04-11'));
    expect(r.ok && [r.value.totalDays, r.value.weeks, r.value.remainderDays]).toEqual([100, 14, 2]);
  });
  it('tutarlılık: başlangıca yıl+ay ekleyip gün eklemek bitişi verir', () => {
    const pairs: [string, string][] = [['2000-02-29', '2026-12-25'], ['2019-12-31', '2020-02-29'], ['2024-03-31', '2024-04-30'], ['1999-01-31', '1999-03-30']];
    for (const [a, b] of pairs) {
      const r = dateDifference(D(a), D(b));
      if (!r.ok) throw new Error('hata');
      const m = addMonths(D(a), r.value.years * 12 + r.value.months);
      expect(m.ok && iso(addDays(m.value, r.value.days))).toBe(b);
    }
  });
});

describe('ageOn', () => {
  it('1990-05-15, hesap tarihi 2026-12-25: 36 yıl 7 ay 10 gün; sonraki doğum günü 2027-05-15', () => {
    const r = ageOn(D('1990-05-15'), D('2026-12-25'));
    expect(r.ok && [r.value.years, r.value.months, r.value.days, formatIsoDate(r.value.nextBirthday)]).toEqual([36, 7, 10, '2027-05-15']);
    expect(r.ok && r.value.daysToNextBirthday).toBe(toDays(D('2027-05-15')) - toDays(D('2026-12-25')));
  });
  it('doğum günü bugünse: 0 gün kala', () => {
    const r = ageOn(D('2000-12-25'), D('2026-12-25'));
    expect(r.ok && [r.value.years, r.value.months, r.value.days, r.value.daysToNextBirthday]).toEqual([26, 0, 0, 0]);
  });
  it('29 Şubat doğumlu: artık olmayan yılda doğum günü 28 Şubat', () => {
    const a = ageOn(D('2000-02-29'), D('2026-12-25'));
    expect(a.ok && formatIsoDate(a.value.nextBirthday)).toBe('2027-02-28');
    const b = ageOn(D('2000-02-29'), D('2027-02-28'));
    expect(b.ok && [b.value.years, b.value.months, b.value.days, b.value.daysToNextBirthday]).toEqual([27, 0, 0, 0]);
    const c = ageOn(D('2000-02-29'), D('2028-02-29'));
    expect(c.ok && [c.value.years, c.value.daysToNextBirthday]).toEqual([28, 0]);
  });
  it('doğum, hesap tarihinden sonra olamaz', () => expect(ageOn(D('2030-01-01'), D('2026-12-25'))).toEqual({ ok: false, error: 'negative' }));
  it('aynı gün doğan: 0 yıl 0 ay 0 gün', () => {
    const r = ageOn(D('2026-12-25'), D('2026-12-25'));
    expect(r.ok && [r.value.years, r.value.months, r.value.days, r.value.totalDays]).toEqual([0, 0, 0, 0]);
  });
  it('toplam gün farkla aynı', () => {
    const r = ageOn(D('1990-05-15'), D('2026-12-25'));
    expect(r.ok && r.value.totalDays).toBe(toDays(D('2026-12-25')) - toDays(D('1990-05-15')));
  });
});
