(()=>{
const form=document.querySelector('.estimate'), fields=[...form.querySelectorAll('input')],out=form.querySelector('output'), help=form.querySelector('.math'), fmt=n=>n.toLocaleString('es-EC',{maximumFractionDigits:2});
function calculate(){
 out.dataset.tlValid='no';
 const [a,b,c,d]=fields.map(f=>f.valueAsNumber),k=form.dataset.kind;
 function error(t){out.textContent='Revisa los datos';help.textContent=t}
 if(fields.some(f=>!Number.isFinite(f.valueAsNumber)||!f.validity.valid))return error('Completa los campos con cantidades válidas. Usa números enteros para los recuentos.');
 if((['rate','gap','ab','funnel'].includes(k)&&b>a)||(k==='ab'&&d>c)||(k==='funnel'&&c>b))return error('Cada parte debe ser menor o igual al total correspondiente.');
 if((['cost','ceil'].includes(k)&&!b)||(['rate','ab','funnel'].includes(k)&&!a)||(k==='ab'&&!c))return error('El valor que sirve de divisor debe ser mayor que cero.');
 let n='',t='';
 switch(k){
 case 'cost':n='USD '+fmt(a/b);t='USD '+fmt(a)+' repartidos entre '+fmt(b)+'.';break;
 case 'diff':n=fmt(b-a);t=b===a?'Los totales coinciden. Verifica también los identificadores.':b>a?'Hay más registros en analítica que pagos.':'Hay menos registros en analítica que pagos.';break;
 case 'hours':n=fmt(a*b/60)+' h';t=fmt(a*b)+' minutos en total.';break;
 case 'rate':n=fmt(100*b/a)+' %';t=fmt(b)+' de '+fmt(a)+'. Quedan '+fmt(a-b)+' fuera de ese grupo.';break;
 case 'gap':n=fmt(a-b);t=fmt(b)+' de '+fmt(a)+' tienen un próximo paso.';break;
 case 'ab':n=fmt((d/c-b/a)*100)+' pp';t='A · '+fmt(100*b/a)+' %   /   B · '+fmt(100*d/c)+' %';break;
 case 'ceil':n=fmt(Math.ceil(Math.round(a*100)/Math.round(b*100)));t='Para cubrir USD '+fmt(a)+' con USD '+fmt(b)+' de margen por pedido.';break;
 case 'funnel':n=fmt(100*c/a)+' %';t='Calificación · '+fmt(100*b/a)+' %. Cierre · '+(b?fmt(100*c/b)+' %':'sin oportunidades')+'.';break;
 }
 out.dataset.tlValid='yes';out.textContent=n;help.textContent=t
}
form.addEventListener('input',calculate);form.addEventListener('submit',e=>{e.preventDefault();calculate()});calculate();
document.querySelectorAll('.book').forEach(el=>el.addEventListener('click',()=>{if(typeof window.fbq==='function')window.fbq('trackCustom','BookingClick',{service:form.dataset.service})}))
})();
