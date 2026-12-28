/** Whether a card's MM/YY expiry has passed. A card can be used until the last day of its expiry month. */
export function isCardExpired(expiry: string, today: Date = new Date()): boolean {
  const [month, year] = expiry.split('/').map(Number);
  const firstDayAfterExpiry = new Date(2000 + year, month, 1);
  return today >= firstDayAfterExpiry;
}
