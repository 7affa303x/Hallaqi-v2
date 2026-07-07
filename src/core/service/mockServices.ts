import { ServiceItem, ServiceCatalog } from './types';

const mockServices: ServiceItem[] = [
  {
    id: 'srv_001',
    name: 'قص الشعر',
    nameEn: 'Haircut',
    description: 'قص شعر احترافي مع غسيل',
    descriptionEn: 'Professional haircut with wash',
    price: 600,
    durationMinutes: 30,
    category: 'hair',
    icon: 'scissors',
    popular: true,
  },
  {
    id: 'srv_002',
    name: 'تحديد اللحية',
    nameEn: 'Beard Trim',
    description: 'تحديد وتشذيب اللحية',
    descriptionEn: 'Beard shaping and trimming',
    price: 400,
    durationMinutes: 20,
    category: 'beard',
    icon: 'beard',
    popular: true,
  },
  {
    id: 'srv_003',
    name: 'غسيل الشعر',
    nameEn: 'Hair Wash',
    description: 'غسيل عميق مع مساج فروة الرأس',
    descriptionEn: 'Deep wash with scalp massage',
    price: 300,
    durationMinutes: 15,
    category: 'hair',
    icon: 'droplets',
  },
  {
    id: 'srv_004',
    name: 'صبغ الشعر',
    nameEn: 'Hair Color',
    description: 'صبغة احترافية بألوان متنوعة',
    descriptionEn: 'Professional coloring with various shades',
    price: 1500,
    durationMinutes: 60,
    category: 'hair',
    icon: 'palette',
  },
  {
    id: 'srv_005',
    name: 'ماسك الوجه',
    nameEn: 'Face Mask',
    description: 'عناية بالبشرة وتنظيف عميق',
    descriptionEn: 'Skin care and deep cleansing',
    price: 800,
    durationMinutes: 25,
    category: 'skin',
    icon: 'sparkles',
  },
  {
    id: 'srv_006',
    name: 'مساج',
    nameEn: 'Massage',
    description: 'مساج استرخائي للرأس والكتفين',
    descriptionEn: 'Relaxing head and shoulder massage',
    price: 1000,
    durationMinutes: 30,
    category: 'wellness',
    icon: 'hand',
  },
];

export const mockServiceCatalog: ServiceCatalog = {
  async getServices(): Promise<ServiceItem[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return mockServices;
  },

  async getServicesByCategory(category: string): Promise<ServiceItem[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return mockServices.filter((s) => s.category === category);
  },

  async getServiceById(id: string): Promise<ServiceItem | null> {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return mockServices.find((s) => s.id === id) || null;
  },

  async getPopularServices(): Promise<ServiceItem[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return mockServices.filter((s) => s.popular);
  },
};
