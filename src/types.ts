export interface Workshop {
  id: string;
  name: string;
  category: string;
  description: string;
  participants: string;
  duration: string;
  image: string;
  tag: string;
}

export interface Game {
  id: string;
  name: string;
  region: string;
  type: string; // активная, логическая, ловкость, командная
  description: string;
  image: string;
}

export interface FormatItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  actionText: string;
  targetAnchor: string;
  iconName: string;
  image: string;
}

export interface PartnershipOption {
  id: string;
  number: string;
  title: string;
  description: string;
  tag: string;
}

export interface CaseItem {
  id: string;
  title: string;
  partner?: string;
  description: string;
  stats?: string;
  badge: string;
  image: string;
  projectUrl?: string;
}

export interface AwardItem {
  id: string;
  title: string;
  place?: string;
  nomination?: string;
  category?: string;
  year?: string;
  type: 'award' | 'forum' | 'festival';
}

export interface BusinessBenefit {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface WorkStep {
  step: string;
  title: string;
  description?: string;
}

export interface LeadFormData {
  company: string;
  name: string;
  position: string;
  phone: string;
  email: string;
  participantsCount: string;
  eventFormat: string;
  interestedFormat: string;
  taskDescription: string;
}
