
export enum TrafficTemperature {
  COLD = 'Cold',
  WARM = 'Warm',
  HOT = 'Hot',
}

export enum OutputType {
  OFFER_STACK = 'Grand Slam Offer Stack',
  VSL_SCRIPT = 'High-Ticket VSL Script',
  AD_COPY = 'Ad Copy',
}

export interface FormData {
  niche: string;
  painPoint: string;
  price: string;
  trafficSource: string;
  temperature: TrafficTemperature;
  outputType: OutputType;
}
