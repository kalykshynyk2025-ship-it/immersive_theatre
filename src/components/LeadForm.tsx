import React, { useState } from 'react';
import { LeadFormData } from '../types';
import { CheckCircle2, Send, Sparkles } from 'lucide-react';

interface LeadFormProps {
  initialSubject?: string;
  initialFormat?: string;
}

export const LeadForm: React.FC<LeadFormProps> = ({ initialSubject, initialFormat }) => {
  const [formData, setFormData] = useState<LeadFormData>({
    company: '',
    name: '',
    position: '',
    phone: '',
    email: '',
    participantsCount: '50-100',
    eventFormat: 'корпоратив',
    interestedFormat: initialFormat || 'мастер-класс',
    taskDescription: initialSubject ? `Тема запроса: ${initialSubject}` : '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const eventFormats = [
    'корпоратив',
    'тимбилдинг',
    'фестиваль',
    'выставка',
    'семейное мероприятие',
    'программа для сотрудников',
    'другое',
  ];

  const interestedFormats = [
    'спектакль',
    'мастер-класс',
    'народные игры',
    'кулинарная программа',
    'клуб-комьюнити',
    'уроки труда',
    'другое',
  ];

  const participantRanges = [
    'до 30 человек',
    '30–50 человек',
    '50–100 человек',
    '100–300 человек',
    'более 300 человек',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate reliable form processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      company: '',
      name: '',
      position: '',
      phone: '',
      email: '',
      participantsCount: '50-100',
      eventFormat: 'корпоратив',
      interestedFormat: 'мастер-класс',
      taskDescription: '',
    });
  };

  return (
    <section id="lead-form" className="py-20 md:py-28 bg-[#FAF8F5] relative border-b border-[#E8E4DC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Card wrapper */}
        <div className="bg-white rounded-xl border border-[#DDD6C8] shadow-xl overflow-hidden p-6 sm:p-10 md:p-12 text-left">
          
          {/* Header */}
          <div className="max-w-2xl mb-10">
            <div className="text-xs uppercase font-bold tracking-widest text-[#8B2626] mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#8B2626]" />
              <span>Индивидуальный расчет программы</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#18191E] tracking-tight mb-3">
              Расскажите, что нужно вашей компании
            </h2>

            <p className="text-sm sm:text-base text-[#555B6D]">
              Заполните параметры события — мы оперативно подготовим презентацию форматов, тайминг и детальную смету под вашу площадку.
            </p>
          </div>

          {isSubmitted ? (
            <div className="py-12 px-6 rounded-lg bg-[#FAF7F2] border border-[#E3DDD1] text-center max-w-xl mx-auto animate-in fade-in duration-300">
              <div className="w-16 h-16 rounded-full bg-[#8B2626] text-white flex items-center justify-center mx-auto mb-5 shadow-lg">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <h3 className="text-2xl font-serif font-bold text-[#18191E] mb-3">
                Спасибо!
              </h3>

              <p className="text-base text-[#374151] mb-6 leading-relaxed">
                Мы получили ваш запрос и свяжемся с вами для обсуждения программы.
              </p>

              <div className="text-xs text-[#6B7280] mb-8 p-3 rounded bg-white border border-[#EAE3D6] inline-block">
                Обычно мы перезваниваем в течение 1–2 рабочих часов
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded bg-[#18191E] text-white text-xs font-semibold hover:bg-[#8B2626] transition-colors"
                >
                  Отправить ещё один запрос
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Row 1: Contact Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <div>
                  <label className="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-2">
                    Компания <span className="text-[#8B2626]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Название компании"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 rounded border border-[#D5CFC3] focus:border-[#8B2626] focus:ring-1 focus:ring-[#8B2626] text-sm text-[#18191E] bg-[#FAF8F5] outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-2">
                    Ваше имя <span className="text-[#8B2626]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Имя и фамилия"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded border border-[#D5CFC3] focus:border-[#8B2626] focus:ring-1 focus:ring-[#8B2626] text-sm text-[#18191E] bg-[#FAF8F5] outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-2">
                    Должность
                  </label>
                  <input
                    type="text"
                    placeholder="HR-директор, продюсер, менеджер"
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className="w-full px-4 py-3 rounded border border-[#D5CFC3] focus:border-[#8B2626] focus:ring-1 focus:ring-[#8B2626] text-sm text-[#18191E] bg-[#FAF8F5] outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-2">
                    Телефон <span className="text-[#8B2626]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+7 (___) ___-__-__"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded border border-[#D5CFC3] focus:border-[#8B2626] focus:ring-1 focus:ring-[#8B2626] text-sm text-[#18191E] bg-[#FAF8F5] outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-2">
                    E-mail <span className="text-[#8B2626]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="corp@company.ru"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded border border-[#D5CFC3] focus:border-[#8B2626] focus:ring-1 focus:ring-[#8B2626] text-sm text-[#18191E] bg-[#FAF8F5] outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-2">
                    Количество участников
                  </label>
                  <select
                    value={formData.participantsCount}
                    onChange={(e) => setFormData({ ...formData, participantsCount: e.target.value })}
                    className="w-full px-4 py-3 rounded border border-[#D5CFC3] focus:border-[#8B2626] focus:ring-1 focus:ring-[#8B2626] text-sm text-[#18191E] bg-[#FAF8F5] outline-none transition-all"
                  >
                    {participantRanges.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 2: Event Format Chips */}
              <div>
                <label className="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-2.5">
                  Формат мероприятия:
                </label>
                <div className="flex flex-wrap gap-2">
                  {eventFormats.map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setFormData({ ...formData, eventFormat: fmt })}
                      className={`px-3.5 py-2 rounded text-xs font-medium transition-all capitalize border ${
                        formData.eventFormat === fmt
                          ? 'bg-[#8B2626] text-white border-[#8B2626] shadow-sm'
                          : 'bg-[#FAF8F5] text-[#4B5162] border-[#D5CFC3] hover:border-[#18191E]'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 3: Interested Format Chips */}
              <div>
                <label className="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-2.5">
                  Интересующий формат:
                </label>
                <div className="flex flex-wrap gap-2">
                  {interestedFormats.map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setFormData({ ...formData, interestedFormat: fmt })}
                      className={`px-3.5 py-2 rounded text-xs font-medium transition-all capitalize border ${
                        formData.interestedFormat === fmt
                          ? 'bg-[#18191E] text-white border-[#18191E] shadow-sm'
                          : 'bg-[#FAF8F5] text-[#4B5162] border-[#D5CFC3] hover:border-[#18191E]'
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 4: Task Description */}
              <div>
                <label className="block text-xs font-bold text-[#374151] uppercase tracking-wider mb-2">
                  Расскажите о вашей задаче
                </label>
                <textarea
                  rows={4}
                  placeholder="Опишите ваши пожелания, планируемую дату, место проведения или цели мероприятия..."
                  value={formData.taskDescription}
                  onChange={(e) => setFormData({ ...formData, taskDescription: e.target.value })}
                  className="w-full px-4 py-3 rounded border border-[#D5CFC3] focus:border-[#8B2626] focus:ring-1 focus:ring-[#8B2626] text-sm text-[#18191E] bg-[#FAF8F5] outline-none transition-all"
                />
              </div>

              {/* Submit Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div className="text-xs text-[#6B7280]">
                  Нажимая кнопку, вы соглашаетесь на обработку контактных данных для связи.
                </div>

                <button
                  id="lead-submit-button"
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#8B2626] hover:bg-[#A32E2E] disabled:opacity-70 text-white font-semibold text-sm sm:text-base px-9 py-4 rounded shadow-lg shadow-red-950/20 transition-all flex items-center justify-center gap-2.5 border border-red-500/20"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Отправляем...' : 'Получить предложение'}</span>
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
