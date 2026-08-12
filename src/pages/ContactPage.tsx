import { useState, useEffect, FC, FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { fetchPublicSettings } from '../services/api';

const DEFAULT_CONTACT = {
  address: "Toshkent shahri, Universitet ko'chasi 4-uy, Psixologiya kafedrasi",
  email: "psixologiya.darslik@edu.uz",
  phone: "+998 (71) 200-00-00",
  work_hours: "Dushanba — Shanba, 09:00 dan 18:00 gacha"
};

export const ContactPage: FC = () => {
  const [contactInfo, setContactInfo] = useState<any>(DEFAULT_CONTACT);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchPublicSettings()
      .then((settings) => {
        if (settings.contact_page) {
          setContactInfo(settings.contact_page);
        }
      })
      .catch((err) => console.error("Aloqa ma'lumotlarini yuklashda xatolik:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-12 pb-16 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
          <Mail className="w-4 h-4" /> Aloqa va Murojaatlar
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">Kafedra Bilan Bog'lanish</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
          Psixologik tarbiya fani bo'yicha savollaringiz, takliflaringiz bo'lsa bizga xabar qoldiring.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact Info Card */}
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 space-y-6 flex flex-col justify-between shadow-xl transition-colors duration-300">
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Bog'lanish Ma'lumotlari</h2>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
                <MapPin className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                <div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">Manzil</span>
                  <span className="text-sm text-slate-800 dark:text-slate-200 font-medium">{contactInfo.address}</span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
                <Mail className="w-6 h-6 text-teal-600 dark:text-teal-400 shrink-0 mt-1" />
                <div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">Elektron Pochta</span>
                  <span className="text-sm text-slate-800 dark:text-slate-200 font-medium">{contactInfo.email}</span>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80">
                <Phone className="w-6 h-6 text-indigo-600 dark:text-indigo-400 shrink-0 mt-1" />
                <div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">Telefon</span>
                  <span className="text-sm text-slate-800 dark:text-slate-200 font-medium">{contactInfo.phone}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-medium">
            💡 Ish vaqti: {contactInfo.work_hours}
          </div>
        </div>

        {/* Form Card */}
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 transition-colors duration-300">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Xabar Yuborish</h2>

          {submitted ? (
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 space-y-2 text-center">
              <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-lg font-bold">Xabaringiz qabul qilindi!</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">Tez orada javob beramiz. E'tiboringiz uchun rahmat.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs"
              >
                Yangi xabar yuborish
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Ismingiz</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ism familiyangizni kiriting..."
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700/80 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-emerald-500/80"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Elektron Pochta</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="example@mail.com"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700/80 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-emerald-500/80"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">Xabar Matni</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Savolingiz yoki fikringizni yozing..."
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700/80 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-emerald-500/80"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Xabarni Yuborish</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
