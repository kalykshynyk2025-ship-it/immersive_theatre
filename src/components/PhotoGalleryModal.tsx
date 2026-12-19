import React, { useEffect } from 'react';
import { X, ExternalLink, Download } from 'lucide-react';
import { assetUrl } from '../lib/asset';

interface PhotoGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  photoUrl: string;
  title: string;
}

export const PhotoGalleryModal: React.FC<PhotoGalleryModalProps> = ({
  isOpen,
  onClose,
  photoUrl,
  title,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !photoUrl) return null;

  const resolvedPhotoUrl = assetUrl(photoUrl);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center">
        {/* Top Controls */}
        <div className="w-full flex items-center justify-between text-white/80 pb-3 border-b border-white/10 mb-3">
          <span className="text-sm font-medium text-white truncate max-w-md">
            {title || 'Фотоматериал театра «Калык шынык»'}
          </span>

          <div className="flex items-center gap-3">
            <a
              href={resolvedPhotoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#C59438] hover:text-amber-200 flex items-center gap-1 transition-colors"
            >
              <span>Оригинал</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Закрыть"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Image Container */}
        <div className="relative w-full max-h-[78vh] flex items-center justify-center overflow-hidden rounded-xl bg-black/40">
          <img
            src={resolvedPhotoUrl}
            alt={title}
            className="max-w-full max-h-[78vh] object-contain rounded-lg shadow-2xl"
          />
        </div>

        {/* Bottom Caption */}
        <div className="text-xs text-[#9CA3AF] pt-3 text-center">
          Иммерсивный театр народов России «Калык шынык» • Живые архивные материалы
        </div>
      </div>
    </div>
  );
};
