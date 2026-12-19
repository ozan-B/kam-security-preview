(() => {
 const root = document.querySelector('#faq');
 const form = root.querySelector('form');
 const input = form.querySelector('input');
 const select = form.querySelector('select');
 const fold = s => s.toLowerCase().replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const groups = [...root.querySelectorAll('section')].map(section => ({
   section, rows:[...section.querySelectorAll('details')].map(node => ({
     node, text:fold(section.querySelector('h2').textContent+' '+node.querySelector('summary').textContent+' '+node.querySelector('p').textContent)
   }))
 }));
 function filter(){
   const tokens = fold(input.value).trim().split(/\s+/);
   let total = 0;
   for(const {section,rows} of groups){
     const active = !select.value || section.dataset.topic === select.value;
     let count = 0;
     for(const {node,text} of rows){
       node.hidden = !active || !tokens.every(t => text.includes(t));
       if(!node.hidden) count++;
     }
     section.hidden = !count;
     total += count;
   }
   root.querySelector('[role=status]').textContent = total ? total+' soru' : 'Eşleşme bulunamadı. Başka bir ifade deneyin veya filtreleri temizleyin.';
 }
 form.hidden = false;
 form.addEventListener('submit', e => { e.preventDefault(); filter(); });
 input.addEventListener('input',filter);
 select.addEventListener('change',filter);
 form.addEventListener('reset',()=>requestAnimationFrame(filter));
 filter();
})();