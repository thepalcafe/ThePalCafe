// Use only verified shop profiles. Keep personal accounts separate.
const profiles = [
  ['Mercari','https://www.mercari.com/u/thepalcafe/'],
  ['eBay','https://www.ebay.com/usr/thepalcafe'],
  ['CardTrader','https://www.cardtrader.com/en-US/users/thepalcafe'],
  ['CardNexus','https://cardnexus.com/en/users/thepalcafe/inventory?listings=all&game=palworld#shop'],
  ['TCGplayer','https://www.tcgplayer.com/sellers/ThePalCafe/08a0d3ab']
];
for (const [name,url] of profiles) {
  const a = document.createElement('a');
  a.href=url;
  a.textContent=name+' ↗';
  a.target='_blank';
  a.rel='noopener noreferrer';
  document.querySelector('#socials nav').append(a);
}
