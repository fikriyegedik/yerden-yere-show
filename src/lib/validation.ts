import { z } from 'zod';

export const TURKISH_MONTHS = [
  { value: '1', label: 'Ocak' },
  { value: '2', label: 'Şubat' },
  { value: '3', label: 'Mart' },
  { value: '4', label: 'Nisan' },
  { value: '5', label: 'Mayıs' },
  { value: '6', label: 'Haziran' },
  { value: '7', label: 'Temmuz' },
  { value: '8', label: 'Ağustos' },
  { value: '9', label: 'Eylül' },
  { value: '10', label: 'Ekim' },
  { value: '11', label: 'Kasım' },
  { value: '12', label: 'Aralık' },
] as const;

export const audienceApplicationSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(3, 'Lütfen adınızı ve soyadınızı eksiksiz girin.')
      .max(100, 'Ad soyad en fazla 100 karakter olabilir.'),
    birthDay: z
      .string()
      .trim()
      .min(1, 'Gün seçin.')
      .refine((val) => {
        const n = Number(val);
        return Number.isInteger(n) && n >= 1 && n <= 31;
      }, 'Geçerli bir gün girin (1-31).'),
    birthMonth: z
      .string()
      .trim()
      .min(1, 'Ay seçin.')
      .refine((val) => {
        const n = Number(val);
        return Number.isInteger(n) && n >= 1 && n <= 12;
      }, 'Geçerli bir ay seçin.'),
    birthYear: z
      .string()
      .trim()
      .min(4, 'Yıl girin.')
      .refine((val) => {
        const n = Number(val);
        const currentYear = new Date().getFullYear();
        return Number.isInteger(n) && n >= 1920 && n <= currentYear - 12;
      }, 'Geçerli bir doğum yılı girin.'),
    phone: z
      .string()
      .trim()
      .min(10, 'Telefon numaranızı eksiksiz girin.')
      .refine((val) => {
        const digits = val.replace(/\D/g, '');
        return digits.length >= 10 && digits.length <= 13;
      }, 'Geçerli bir telefon numarası girin (ör. 05XX XXX XX XX).'),
    email: z
      .string()
      .trim()
      .min(1, 'E-posta adresinizi girin.')
      .email('Geçerli bir e-posta adresi girin.'),
    city: z
      .string()
      .trim()
      .min(2, 'Yaşadığınız şehri girin.')
      .max(60, 'Şehir adı en fazla 60 karakter olabilir.'),
    profession: z
      .string()
      .trim()
      .min(2, 'Mesleğinizi girin.')
      .max(80, 'Meslek en fazla 80 karakter olabilir.'),
    instagram: z
      .string()
      .trim()
      .max(60, 'Instagram kullanıcı adı en fazla 60 karakter olabilir.')
      .optional()
      .or(z.literal('')),
    attendedBefore: z.enum(['evet', 'hayir'], {
      message: 'Lütfen daha önce katılıp katılmadığınızı seçin.',
    }),
    kvkkAccepted: z.boolean().refine((val) => val === true, {
      message: 'Devam etmek için KVKK Aydınlatma Metni’ni onaylamanız gerekir.',
    }),
  })
  .superRefine((data, ctx) => {
    const d = Number(data.birthDay);
    const m = Number(data.birthMonth);
    const y = Number(data.birthYear);
    if (!Number.isInteger(d) || !Number.isInteger(m) || !Number.isInteger(y)) return;
    const candidate = new Date(y, m - 1, d);
    if (
      candidate.getFullYear() !== y ||
      candidate.getMonth() !== m - 1 ||
      candidate.getDate() !== d
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['birthDay'],
        message: 'Seçilen ay için geçerli bir gün girin.',
      });
    }
  });

export type AudienceApplicationValues = z.infer<typeof audienceApplicationSchema>;
