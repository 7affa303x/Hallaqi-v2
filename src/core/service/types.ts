export interface ServiceItem {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  price: number;
  durationMinutes: number;
  category: string;
  icon: string;
  popular?: boolean;
}

export interface ServiceCatalog {
  getServices(): Promise<ServiceItem[]>;
  getServicesByCategory(category: string): Promise<ServiceItem[]>;
  getServiceById(id: string): Promise<ServiceItem | null>;
  getPopularServices(): Promise<ServiceItem[]>;
}
