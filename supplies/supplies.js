// Replace placeholders with actual product names and HTTPS affiliate URLs.
const items = [
  ['Protection','Card sleeves','Soft sleeves for singles before they go into a binder or rigid holder.','M9 6h15v21H9z M6 23H4V2h15v2 M12 9h9v15h-9z',''],
  ['Storage','Sorting trays','Separate sets and colours while working through a box of bulk.','M3 5h26v22H3z M3 16h26 M12 5v22 M21 5v22',''],
  ['Shipping','Rigid mailers','Keep cards flat on the trip from the café to a collection.','M2 7h28v18H2z M2 7l14 11L30 7 M2 25l10-10 M30 25L20 15',''],
  ['Desk','Overhead camera','Capture card details and show surface condition under good lighting.','M2 10h28v16H2z M9 10l2-5h10l2 5 M21 18a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M25 14h1',''],
  ['Storage','Card boxes','Organise extra copies by set and card number for quick picking.','M3 10l13-6 13 6v13l-13 6-13-6z M3 10l13 6 13-6 M16 16v13 M10 7l13 6',''],
  ['Shipping','Label printer','Print postage and tracking labels for outgoing orders.','M8 11V3h16v8 M8 23H3V11h26v12h-5 M8 19h16v10H8z M12 24h8 M23 15h2','']
];
const grid=document.querySelector('.gear');
const filters=document.querySelector('.filters');
for (const group of new Set(['All',...items.map(item=>item[0])])) {
  const button=document.createElement('button');
  button.textContent=group;
  button.onclick=()=>{
    for(const tab of filters.children) tab.setAttribute('aria-pressed',tab===button);
    grid.replaceChildren();
    for(const [category,title,description,path,url] of items) {
      if(group!=='All' && category!==group) continue;
      const card=document.createElement('article');
      card.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path/></svg><span class="label"></span><h2></h2><p></p>';
      card.querySelector('path').setAttribute('d',path);
      card.querySelector('span').textContent=category;
      card.querySelector('h2').textContent=title;
      card.querySelector('p').textContent=description;
      const action=document.createElement(url?'a':'small');
      if(url){
        action.href=url;
        action.rel='sponsored nofollow noopener noreferrer';
        action.target='_blank';
      }
      action.textContent=url?'View product ↗ · Affiliate link':'Pick coming soon';
      card.append(action);
      grid.append(card);
    }
  };
  filters.append(button);
}
filters.firstChild.click();
