import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BusinessBenefits } from './components/BusinessBenefits';
import { Formats } from './components/Formats';
import { ImmersivePerformance } from './components/ImmersivePerformance';
import { MariCuisine } from './components/MariCuisine';
import { CraftWorkshops } from './components/CraftWorkshops';
import { TraditionalGames } from './components/TraditionalGames';
import { PhotoShowcase } from './components/PhotoShowcase';
import { CommunityClubs } from './components/CommunityClubs';
import { CorporateFormat } from './components/CorporateFormat';
import { Benefits } from './components/Benefits';
import { Cases } from './components/Cases';
import { Awards } from './components/Awards';
import { Audience } from './components/Audience';
import { Partnership } from './components/Partnership';
import { LeadForm } from './components/LeadForm';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { MobileStickyCTA } from './components/MobileStickyCTA';
import { ProgramRequestModal } from './components/ProgramRequestModal';
import { PhotoGalleryModal } from './components/PhotoGalleryModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSubject, setActiveSubject] = useState<string>('Общий запрос на сотрудничество');

  // Photo modal state
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [activePhotoUrl, setActivePhotoUrl] = useState<string>('');
  const [activePhotoTitle, setActivePhotoTitle] = useState<string>('');

  const handleOpenConsultation = (subject?: string) => {
    if (subject) {
      setActiveSubject(subject);
    }
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const handleOpenPhotoModal = (photoUrl: string, title: string) => {
    setActivePhotoUrl(photoUrl);
    setActivePhotoTitle(title);
    setPhotoModalOpen(true);
  };

  const handleClosePhotoModal = () => {
    setPhotoModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#18191E] flex flex-col selection:bg-[#8B1E24] selection:text-white relative">
      {/* Sticky Navigation Header */}
      <Header onOpenConsultation={handleOpenConsultation} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero с реальным архивным фото труппы */}
        <Hero
          onOpenConsultation={handleOpenConsultation}
          onOpenPhotoModal={handleOpenPhotoModal}
        />

        {/* 2. Что мы создаём для бизнеса */}
        <BusinessBenefits />

        {/* 3. Форматы сотрудничества */}
        <Formats onOpenConsultation={handleOpenConsultation} />

        {/* 4. Спектакль «Ялысе кече (День в деревне)» с живыми фото со сцены */}
        <ImmersivePerformance
          onOpenConsultation={handleOpenConsultation}
          onOpenPhotoModal={handleOpenPhotoModal}
        />

        {/* 5. Традиционная марийская кухня: Кравец, Ӱяча, Коман мелна, Салмамуно */}
        <MariCuisine
          onOpenConsultation={handleOpenConsultation}
          onOpenPhotoModal={handleOpenPhotoModal}
        />

        {/* 6. Мастер-классы: Марийская вышивка & Изонить, Куклы без иголки, ремёсла */}
        <CraftWorkshops
          onOpenConsultation={handleOpenConsultation}
          onOpenPhotoModal={handleOpenPhotoModal}
        />

        {/* 7. Народные игры народов России */}
        <TraditionalGames onOpenConsultation={handleOpenConsultation} />

        {/* 8. Живая фотогалерея всех 10 альбомов с фильтрацией */}
        <PhotoShowcase onOpenPhotoModal={handleOpenPhotoModal} />

        {/* 9. Клубы-комьюнити */}
        <CommunityClubs onOpenConsultation={handleOpenConsultation} />

        {/* 10. Формат работы для компаний */}
        <CorporateFormat onOpenConsultation={handleOpenConsultation} />

        {/* 11. Почему компании это интересно */}
        <Benefits />

        {/* 12. Успешный опыт (Сбер Школа 21, Лужники/ВДНХ, День молодёжи) */}
        <Cases
          onOpenConsultation={handleOpenConsultation}
          onOpenPhotoModal={handleOpenPhotoModal}
        />

        {/* 13. Признание и награды */}
        <Awards />

        {/* 14. Кому подходит */}
        <Audience />

        {/* 15. Варианты сотрудничества */}
        <Partnership onOpenConsultation={handleOpenConsultation} />

        {/* 16. Создадим программу под вас */}
        <LeadForm initialSubject={activeSubject} />

        {/* 17. Финальный CTA */}
        <CTA onOpenConsultation={handleOpenConsultation} />
      </main>

      {/* 18. Footer */}
      <Footer />

      {/* Mobile Sticky CTA Bar */}
      <MobileStickyCTA onOpenConsultation={handleOpenConsultation} />

      {/* Quick Action Modal for B2B collaboration */}
      <ProgramRequestModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        initialSubject={activeSubject}
      />

      {/* Full-resolution photo inspection modal */}
      <PhotoGalleryModal
        isOpen={photoModalOpen}
        onClose={handleClosePhotoModal}
        photoUrl={activePhotoUrl}
        title={activePhotoTitle}
      />
    </div>
  );
}
