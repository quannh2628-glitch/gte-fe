export interface BusinessTestimonialModel {
  platform: string;
  link: string;
}

export interface ClientBusinessModel {
  clientId: string;
  clientName: string;
  overview: string;
  businessIntelligence: string;
  clientDomain: string;
  communicationNote: string;
  scopeOfWork: string;
  handOffProcess: string;
  handBackProcess: string;
  testimonial: BusinessTestimonialModel[];
  currencyCode: string;
}
