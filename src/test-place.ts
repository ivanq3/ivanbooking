import { Place } from './app/places/place.model';

export const testPlace = new Place(
  'test-offer',
  'Test Offer',
  'An example offer',
  '',
  50,
  new Date('2030-06-01T00:00:00Z'),
  new Date('2030-06-14T00:00:00Z'),
  'test-owner',
  { lat: 44.8, lng: 20.46, address: 'Test location', staticMapImageUrl: '' },
);
