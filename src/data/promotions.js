export const coronationOffer = {
  id: 'alakufo-coronation-offer',
  title: 'Buy 2 acres of farmland. Get 1 acre free.',
  price: 6000000,
  endDate: '2027-04-01',
  closesAt: '2027-04-02T00:00:00+01:00',
  interest: 'coronation-farmland-offer',
};

export const isCoronationOfferOpen = (now = Date.now()) => now < Date.parse(coronationOffer.closesAt);

export const offerEndDate = new Intl.DateTimeFormat('en-NG', { dateStyle: 'long', timeZone: 'Africa/Lagos' })
  .format(new Date(`${coronationOffer.endDate}T12:00:00+01:00`));
