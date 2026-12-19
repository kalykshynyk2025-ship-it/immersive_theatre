import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, Phone, Mail, Sparkles } from 'lucide-react';
import { CONTACTS } from '../data';

interface ProgramRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSubject?: string;
}

export const ProgramRequestModal: React.FC<ProgramRequestModalProps> = ({
  isOpen,
  onClose,
  initialSubject,
}) => {
  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [task, setTask] = useState(initialSubject || '');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialSubject) {
      setTask(initialSubject);
    }
  }, [initialSubject]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 500);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#1C1D24] text-white w-full max-w-xl rounded-xl border border-white/15 shadow-2xl overflow-hidden relative text-left">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors z-10"
          aria-label="Закрыть"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="p-6 sm:p-8 pb-4 border-b border-white/10 bg-white/5">
          <div className="inline-flex items-center gap-1.5 text-xs text-[#C5A059] font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Калык шынык • B2B сотрудничество</span>
          </div>
          <h3 className="text-2xl font-serif font-bold text-white leading-tight">
            Обсудить сотрудничество
          </h3>
          <p className="text-xs sm:text-sm text-[#9CA3AF] mt-1">
            Оставьте контакты — мы перезвоним, ответим на вопросы и пришлем презентацию программы с расчетом.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {isSubmitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#8B2626] text-white flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-serif font-bold text-white">
                Заявка успешно принята
              </h4>
              <p className="text-xs sm:text-sm text-[#D1D5DB] max-w-md mx-auto leading-relaxed">
                Спасибо! Мы получили ваш запрос и свяжемся с вами для обсуждения программы.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-2.5 rounded bg-white/10 hover:bg-white/20 text-white text-xs font-semibold"
                >
                  Закрыть окно
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#D1D5DB] uppercase tracking-wider mb-1.5">
                    Компания <span className="text-[#8B2626]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ваша компания"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded bg-white/5 border border-white/15 focus:border-[#C5A059] text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#D1D5DB] uppercase tracking-wider mb-1.5">
                    Ваше имя <span className="text-[#8B2626]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Как к вам обращаться"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded bg-white/5 border border-white/15 focus:border-[#C5A059] text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#D1D5DB] uppercase tracking-wider mb-1.5">
                    Телефон <span className="text-[#8B2626]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+7 (___) ___-__-__"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded bg-white/5 border border-white/15 focus:border-[#C5A059] text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#D1D5DB] uppercase tracking-wider mb-1.5">
                    E-mail <span className="text-[#8B2626]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="email@company.ru"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded bg-white/5 border border-white/15 focus:border-[#C5A059] text-sm text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#D1D5DB] uppercase tracking-wider mb-1.5">
                  Формат или пожелания
                </label>
                <textarea
                  rows={3}
                  placeholder="Например: мастер-класс на 60 человек для IT-отдела или фестивальный спектакль..."
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded bg-white/5 border border-white/15 focus:border-[#C5A059] text-sm text-white outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded bg-[#8B2626] hover:bg-[#A32E2E] text-white font-semibold text-sm shadow-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Отправляем...' : 'Отправить заявку'}</span>
              </button>

              <div className="pt-2 flex items-center justify-center gap-4 text-xs text-[#9CA3AF]">
                <a href={`tel:${CONTACTS.phoneClean}`} className="hover:text-amber-200 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{CONTACTS.phone}</span>
                </a>
                <span>•</span>
                <a href={`mailto:${CONTACTS.email}`} className="hover:text-amber-200 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{CONTACTS.email}</span>
                </a>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
