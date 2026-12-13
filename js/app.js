'use strict';
const sets={Uppercase:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',Lowercase:'abcdefghijklmnopqrstuvwxyz',Numbers:'0123456789',Symbols:'!@#$%^&*()_-+=?~'};
$('options').innerHTML=Object.keys(sets).map(k=>'<label><input type="checkbox" value="'+k+'" checked>'+k+'</label>').join('');
function randomBelow(n){
  const buf=new Uint8Array(1),limit=256-(256%n);
  do{crypto.getRandomValues(buf);}while(buf[0]>=limit);
  return buf[0]%n;
}
function generate(){
  const groups=Array.from(document.querySelectorAll('#options :checked'),el=>sets[el.value]);
  const pool=groups.join(''),n=Number($('length').value);
  $('lengthText').textContent=n+' characters';
  $('copy').disabled=true;$('password').textContent='';$('estimate').textContent='';
  if(!pool){$('estimate').textContent='Choose at least one character set.';return;}
  if(!globalThis.crypto?.getRandomValues){$('estimate').textContent='Web Crypto is unavailable.';return;}
  // Draw uniformly and reject candidates missing a required character class.
  let result;
  do{
    result=Array.from({length:n},()=>pool[randomBelow(pool.length)]).join('');
  }while(!groups.every(group=>[...result].some(c=>group.includes(c))));
  $('password').textContent=result;$('copy').disabled=false;
  $('estimate').textContent=pool.length+' possible characters · '+groups.length+' sets';
}
$('options').onchange=$('length').oninput=$('reroll').onclick=generate;
$('copy').onclick=()=>copy($('password').textContent);
generate();
