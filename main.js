
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.querySelector('#modal');
  const modalImg = document.querySelector('#modal img');
  document.querySelectorAll('.gallery img').forEach(img=>{
    img.addEventListener('click', ()=>{ modalImg.src = img.src; modal.classList.add('open'); });
  });
  modal.addEventListener('click', ()=> modal.classList.remove('open'));
  const form = document.querySelector('#booking');
  form?.addEventListener('submit', (e)=>{
    let ok = true;
    form.querySelectorAll('[required]').forEach(el=>{ if(!el.value.trim()){ ok=false; el.style.borderColor='#ef4444'} });
    if(!ok){ e.preventDefault(); alert('未入力の必須項目があります。'); }
  });
});
