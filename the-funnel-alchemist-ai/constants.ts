
import { TrafficTemperature, OutputType } from './types';

export const TRAFFIC_SOURCES: string[] = [
  'Facebook Ads',
  'Google Ads',
  'Instagram Ads',
  'TikTok Ads',
  'YouTube Ads',
  'LinkedIn Ads',
  'Email Marketing',
  'Content Marketing / SEO',
];

export const AUDIENCE_TEMPERATURES: TrafficTemperature[] = [
  TrafficTemperature.COLD,
  TrafficTemperature.WARM,
  TrafficTemperature.HOT,
];

export const OUTPUT_TYPES: OutputType[] = [
  OutputType.OFFER_STACK,
  OutputType.VSL_SCRIPT,
  OutputType.AD_COPY,
];
