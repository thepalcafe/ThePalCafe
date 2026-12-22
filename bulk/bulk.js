// USD cents per 1,000 cards. Null requires individual review.
const categories = [
  ['Mixed or unsorted', 300],
  ['Commons & uncommons', 500],
  ['Rares (R)', 1500],
  ['Double rares (RR)', 7500],
  ['Trial deck cards', null],
  ['SR, promos & other special cards', null]
];
const form=document.querySelector('#lot');
const review=document.querySelector('#review');
const message=document.querySelector('#message');
const copy=document.querySelector('#copy');
const draft=document.querySelector('#draft');
const counts=categories.map(([name,rate])=>{
  const label=document.createElement('label');
  const title=document.createElement('span');
  title.textContent=name;
  const subtitle=document.createElement('small');
  subtitle.textContent=rate===null?'Manual review':'$'+(rate/100).toFixed(2)+' per 1,000';
  title.append(document.createElement('br'),subtitle);
  label.append(title);
  const field=document.createElement('input');
  field.type='number'; field.min=0; field.max=999999; field.step=1;
  field.placeholder='0'; field.inputMode='numeric';
  label.append(field);
  document.querySelector('#counts').append(label);
  return field;
});
function calculate(){
  review.hidden=true;
  counts[0].setCustomValidity('');
  let total=0, amount=0, manual=0;
  const rows=[];
  counts.forEach((field,i)=>{
    const n=field.valueAsNumber;
    if(!field.validity.valid || !n) return;
    const [name,rate]=categories[i];
    total+=n;
    rows.push(name+' — '+n);
    if(rate===null) manual+=n;
    else amount+=n*rate;
  });
  const title=total.toLocaleString('en-US')+(total===1?' card':' cards');
  const {language,condition}=form.elements;
  const eligible=(!language.value || language.value==='English') &&
    (!condition.value || condition.value==='Near mint');
  let estimate='Estimate $0.00';
  if (counts.some(field=>!field.validity.valid)) estimate='Check quantities';
  else if (total && (!eligible || manual===total)) estimate='Quote on review';
  else if (total) {
    estimate=amount<500?'Estimate under $0.01':'Estimate $'+(Math.round(amount/1000)/100).toFixed(2);
    if(manual) estimate+=' + '+manual.toLocaleString('en-US')+' for review';
  }
  document.querySelector('#number').textContent=title;
  document.querySelector('#estimate').textContent=estimate;
  return {title,estimate,total,rows};
}
function refresh(){
  draft.href='mailto:thepalcafe@darkermail.me?subject=Palworld%20bulk%20request&body='+encodeURIComponent(message.value);
  copy.textContent='Copy request';
}
form.oninput=calculate;
form.onreset=()=>setTimeout(calculate,0);
form.onsubmit=e=>{
  e.preventDefault();
  const {title,estimate,total,rows}=calculate();
  if(!total){
    counts[0].setCustomValidity('Enter a quantity in at least one category.');
    counts[0].reportValidity();
    return;
  }
  const data=new FormData(form);
  message.value=['Hi ThePalCafe,','Could you quote my Palworld lot?',title,...rows,estimate,
    'Language — '+data.get('language'),'Condition — '+data.get('condition'),
    'Shipping from — '+data.get('region'),data.get('asking')?'Asking $'+data.get('asking'):'Open to offers',data.get('notes')].join('\n');
  refresh();
  review.hidden=false;
  message.focus();
};
message.oninput=refresh;
copy.onclick=async()=>{
  try { await navigator.clipboard.writeText(message.value); copy.textContent='Copied'; }
  catch { message.select(); copy.textContent='Text selected · copy manually'; }
};
