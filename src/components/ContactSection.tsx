import {useEffect, useState, type FormEvent} from 'react';
import {Check, Copy, Mail, MapPin, Phone, Send} from 'lucide-react';
import {COMPANY_INFO} from '../data/novenixData';

interface ContactSectionProps {
  selectedTopic: string;
}

const TOPIC_OPTIONS = [
  'Elektronik Ar-Ge ve PCB Tasarımı',
  'Gömülü Sistemler ve Yazılım',
  '3D Mekanik Tasarım ve Analiz',
  'Bulut, Mobil ve IoT Entegrasyonu',
  'Elektromekanik Prototipleme ve Üretime Geçiş',
  'NovXLockers Akıllı Dolap Sistemleri',
  'Solderprof SP1000 Otomasyon Sistemleri',
  'Savunma ve Havacılık Sistemleri (GPU / Data Logger)',
  'Genel Bilgi ve İş Birliği',
];

interface FormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export function ContactSection({selectedTopic}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    company: '',
    topic: selectedTopic || TOPIC_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (selectedTopic) {
      setValues((prev) => ({...prev, topic: selectedTopic}));
      setSubmittedRef(null);
    }
  }, [selectedTopic]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Lütfen adınızı ve soyadınızı girin.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Geçerli bir kurumsal e-posta adresi girin.';
    }
    const digits = values.phone.replace(/\D/g, '');
    if (values.phone.trim() && digits.length < 10) {
      nextErrors.phone = 'Telefon numarası en az 10 rakam içermelidir.';
    }
    if (values.message.trim().length < 15) {
      nextErrors.message = 'Lütfen projeniz veya talebiniz hakkında en az 15 karakter bilgi yazın.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const code = `NVX-${String(Math.floor(100000 + Math.random() * 900000))}`;
    setSubmittedRef(code);
  };

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; ignore silently.
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setValues({
      name: '',
      email: '',
      phone: '',
      company: '',
      topic: TOPIC_OPTIONS[0],
      message: '',
    });
    setErrors({});
  };

  const mailtoFallbackHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Proje Talebi: ${values.topic}`
  )}&body=${encodeURIComponent(
    `Ad Soyad: ${values.name}\nKurum: ${values.company}\nTelefon: ${values.phone}\n\n${values.message}`
  )}`;

  const topicChoices = TOPIC_OPTIONS.includes(values.topic)
    ? TOPIC_OPTIONS
    : [values.topic, ...TOPIC_OPTIONS];

  return (
    <section id="iletisim" className="w-full bg-[#F6F8FB] py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Company profile & real contact channels */}
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-4">
              <p className="text-[13px] font-medium text-[#0256B3]">Hakkımızda ve İletişim</p>
              <h2 className="font-display text-[clamp(1.75rem,2.8vw,2.4rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#0F172A]">
                Yeni donanım veya otomasyon projenizi birlikte değerlendirelim.
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#475569]">
                {COMPANY_INFO.legalName}; Ataşehir, İstanbul merkezli elektronik Ar-Ge
                laboratuvarında savunma, havacılık, akıllı şehirler ve endüstriyel
                üretim alanlarında yüksek katma değerli sistemler geliştirir.
              </p>
            </div>

            <div className="divide-y divide-[#DCE2EA] border-y border-[#DCE2EA]">
              <div className="flex items-start gap-3.5 py-5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0256B3]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="text-[13px] font-medium text-[#64748B]">Genel Merkez</p>
                  <p className="text-[15px] leading-[1.55] text-[#0F172A]">
                    {COMPANY_INFO.address}
                  </p>
                  <p className="text-[13px] text-[#64748B]">{COMPANY_INFO.hours}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 py-5">
                <div className="flex items-start gap-3.5">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0256B3]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-[13px] font-medium text-[#64748B]">
                      Telefon / WhatsApp
                    </p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="font-mono text-[15px] font-medium text-[#0F172A] hover:text-[#0256B3] tabular-nums"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(COMPANY_INFO.phoneDisplay, 'phone')}
                  aria-label="Telefon numarasını kopyala"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#DCE2EA] bg-white px-3 text-[12px] font-medium text-[#334155] transition-colors hover:bg-[#EDF1F6] hover:text-[#0F172A] shrink-0 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0256B3]" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Kopyala</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 py-5">
                <div className="flex items-start gap-3.5">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0256B3]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-[13px] font-medium text-[#64748B]">E-posta</p>
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="text-[15px] font-medium text-[#0F172A] hover:text-[#0256B3]"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(COMPANY_INFO.email, 'email')}
                  aria-label="E-posta adresini kopyala"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#DCE2EA] bg-white px-3 text-[12px] font-medium text-[#334155] transition-colors hover:bg-[#EDF1F6] hover:text-[#0F172A] shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0256B3]" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Kopyala</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Validated lead capture form */}
          <div className="rounded-lg border border-[#DCE2EA] bg-white p-7 sm:p-9 lg:col-span-7">
            {submittedRef ? (
              <div className="space-y-6 py-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#E8F1FC] text-[#0256B3]">
                  <Check className="h-6 w-6" strokeWidth={2.2} />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-[#0F172A]">
                    Proje talebiniz hazırlandı
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#475569]">
                    Sayın {values.name}, <strong className="font-medium text-[#0F172A]">{values.topic}</strong>{' '}
                    konulu başvurunuz doğrulandı. Doğrudan e-posta istemcinizle
                    ekibimize iletebilirsiniz.
                  </p>
                </div>

                <dl className="divide-y divide-[#DCE2EA] border-y border-[#DCE2EA] text-[14px]">
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-[#64748B]">Referans Numarası</dt>
                    <dd className="font-mono font-medium text-[#0F172A] tabular-nums">
                      {submittedRef}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-[#64748B]">Yanıt Adresi</dt>
                    <dd className="font-medium text-[#0F172A]">{values.email}</dd>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-[#64748B]">Konu</dt>
                    <dd className="text-right font-medium text-[#0F172A]">{values.topic}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={mailtoFallbackHref}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0256B3] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#01428A] whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>E-posta İle Gönder</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#DCE2EA] bg-white px-5 py-2.5 text-sm font-medium text-[#334155] transition-colors hover:bg-[#EDF1F6] hover:text-[#0F172A] cursor-pointer"
                  >
                    Yeni Talep Oluştur
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="space-y-1 border-b border-[#EDF1F6] pb-4">
                  <h3 className="font-display text-[20px] font-semibold tracking-[-0.015em] text-[#0F172A]">
                    Teklif ve Teknik Görüşme Formu
                  </h3>
                  <p className="text-[14px] text-[#64748B]">
                    Kapsamınızı kısaca paylaşın; mühendislik ekibimiz aynı iş günü dönüş yapsın.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-medium text-[#0F172A]"
                    >
                      Ad Soyad <span className="text-[#0256B3]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues({...values, name: e.target.value});
                        if (errors.name) setErrors({...errors, name: undefined});
                      }}
                      placeholder="Örn. Ahmet Yılmaz"
                      aria-invalid={Boolean(errors.name)}
                      className={`h-11 w-full rounded-md border bg-white px-3.5 text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors ${
                        errors.name
                          ? 'border-red-600'
                          : 'border-[#CBD5E1] hover:border-[#94A3B8]'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-[12px] font-medium text-red-700">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-medium text-[#0F172A]"
                    >
                      Kurumsal E-posta <span className="text-[#0256B3]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues({...values, email: e.target.value});
                        if (errors.email) setErrors({...errors, email: undefined});
                      }}
                      placeholder="ad@sirketiniz.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`h-11 w-full rounded-md border bg-white px-3.5 text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors ${
                        errors.email
                          ? 'border-red-600'
                          : 'border-[#CBD5E1] hover:border-[#94A3B8]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[12px] font-medium text-red-700">{errors.email}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="block text-[13px] font-medium text-[#0F172A]"
                    >
                      Telefon
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => {
                        setValues({...values, phone: e.target.value});
                        if (errors.phone) setErrors({...errors, phone: undefined});
                      }}
                      placeholder="+90 5XX XXX XX XX"
                      aria-invalid={Boolean(errors.phone)}
                      className={`h-11 w-full rounded-md border bg-white px-3.5 text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors tabular-nums ${
                        errors.phone
                          ? 'border-red-600'
                          : 'border-[#CBD5E1] hover:border-[#94A3B8]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-[12px] font-medium text-red-700">{errors.phone}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-company"
                      className="block text-[13px] font-medium text-[#0F172A]"
                    >
                      Firma / Kurum
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={values.company}
                      onChange={(e) => setValues({...values, company: e.target.value})}
                      placeholder="Firma adı"
                      className="h-11 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors hover:border-[#94A3B8]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-topic"
                    className="block text-[13px] font-medium text-[#0F172A]"
                  >
                    İlgi Alanı
                  </label>
                  <select
                    id="contact-topic"
                    value={values.topic}
                    onChange={(e) => setValues({...values, topic: e.target.value})}
                    className="h-11 w-full rounded-md border border-[#CBD5E1] bg-white px-3.5 text-[15px] text-[#0F172A] transition-colors hover:border-[#94A3B8]"
                  >
                    {topicChoices.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-medium text-[#0F172A]"
                  >
                    Proje Özeti <span className="text-[#0256B3]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      setValues({...values, message: e.target.value});
                      if (errors.message) setErrors({...errors, message: undefined});
                    }}
                    placeholder="Hedeflenen ürün, adet, zaman planı veya teknik gereksinimlerinizi kısaca yazın..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full resize-y rounded-md border bg-white px-3.5 py-2.5 text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] transition-colors ${
                      errors.message
                        ? 'border-red-600'
                        : 'border-[#CBD5E1] hover:border-[#94A3B8]'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[12px] font-medium text-red-700">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-[12px] text-[#64748B]">
                    Bilgileriniz gizlilik esaslarıyla değerlendirilir.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0256B3] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#01428A] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Talep Oluştur</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
