(() => {
  'use strict';
  function bind(root) {
    const menu=root.querySelector('details.mobile');
    if(menu) document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false});
    document.addEventListener('keydown',e=>{if(menu && e.key==='Escape')menu.open=false});
    root.querySelector('.print')?.addEventListener('click',()=>window.print());
    const hero=root.querySelector('.hero');
    if(hero) {
      const buttons=hero.querySelectorAll('button[data-ref]'),slides=hero.querySelectorAll('.slide'),link=hero.querySelector('.pager a');
      buttons.forEach((button,i)=>button.onclick=()=>{
        buttons.forEach((other,j)=>{
          other.setAttribute('aria-pressed',String(i===j));
          slides[j].classList.toggle('active',i===j);
        });
        link.textContent=button.dataset.label;
        link.href=button.dataset.ref;
      });
    }
    const form=root.querySelector('form[data-person]');
    if(!form)return;
    const select=form.elements.service, status=form.querySelector('[role=status]'),send=form.querySelector('button[type=submit]');
    const chosen=new URLSearchParams(location.search).get('service');
    if(chosen && Array.from(select.options).some(opt=>opt.value===chosen))select.value=chosen;
    const hint=()=>form.querySelector('.inputs').textContent=select.selectedOptions[0]?.dataset.prompt || '';
    hint();
    select.onchange=hint;
    form.onreset=()=>setTimeout(hint,0);
    form.oninput=()=>{status.textContent='';status.hidden=true};
    form.onsubmit=async e=>{
      e.preventDefault();
      if(send.disabled)return;
      const data=Object.fromEntries(new FormData(form));
      const service=select.selectedOptions[0].textContent;
      const original=send.textContent;
      send.disabled=true; send.textContent='Sending…';
      status.hidden=false;status.textContent='';status.classList.remove('problem');
      try{
        const response=await fetch(form.action,{method:'POST',credentials:'omit',
          headers:{'Content-Type':'application/json'},
          body:JSON.stringify({name:data.name,email:data.email,website:data.website,location:data.location,
              service,timeline:data.due,details:data.notes,contactPerson:form.dataset.person.split(' ')[0]}),
          signal:AbortSignal.timeout(24000)});
        if(response.status===429){status.textContent='Please wait a few minutes before sending another request.';return}
        if(!response.ok || !(await response.json()).success)throw Error('Not confirmed');
        form.reset();
        status.textContent='Thank you. Your request was sent to '+form.dataset.person+'.';
      } catch {
        status.classList.add('problem');
        status.textContent='We could not confirm delivery. Please check your entries or email '+form.dataset.mail+'.';
      } finally {
        send.textContent=original;send.disabled=false;status.hidden=false;status.focus();
      }
    };
  }
  if (!customElements.get('odiscom-site')) {
    customElements.define('odiscom-site',class extends HTMLElement {
      connectedCallback(){requestAnimationFrame(()=>{if(this.isConnected && !this.bound){this.bound=true;bind(this)}})}
    });
  }
})();
