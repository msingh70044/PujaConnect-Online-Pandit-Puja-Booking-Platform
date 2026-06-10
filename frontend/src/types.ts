export type Page = 'home' | 'browse' | 'ritual' | 'pandit' | 'booking' | 'my-bookings' | 'admin' | 'pandit-onboard';

export interface NavParams {
  ritualId?: string;
  panditId?: string;
}
