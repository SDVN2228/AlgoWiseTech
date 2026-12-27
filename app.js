(function(){
var DUM={style:{},classList:{add:function(){},remove:function(){},toggle:function(){return false}},setAttribute:function(){},getAttribute:function(){return null},addEventListener:function(){},appendChild:function(){},focus:function(){},scrollIntoView:function(){},value:'',textContent:'',innerHTML:''};
var $=function(i){return document.getElementById(i)||DUM};
var SV=[['AI','Custom AI and ML development','Tailored machine learning models, predictive analytics and workflow automations that remove operational friction.'],
['SW','Business software consultancy','Cloud-native design, microservices, data pipelines and database engineering delivered end to end.'],
['AU','IT system audits','Legacy code review, secure cloud migration and modern developer practices for existing systems.'],
['WB','Website development','Landing pages, business sites, e-commerce stores and custom web platforms.'],
['AP','Mobile app development','Android and iOS apps from one codebase, from start-up MVPs to enterprise marketplaces.'],
['CB','AI chatbots and assistants','Website and WhatsApp bots and assistants that answer from your own documents and data.'],
['UX','UI/UX, brand design and SEO','Research, wireframes, prototypes, brand identity kits and SEO with monthly reporting.'],
['CL','Cloud, DevOps and QA','AWS, Azure and GCP setup, CI/CD, monitoring, and manual plus automated testing.'],
['ER','Custom CRM and ERP','Tailored sales, HR and inventory software built around your workflow.']];
$('svcgrid').innerHTML=SV.map(function(s){return '<article class="glass svc tilt"><div class="ic">'+s[0]+'</div><h3>'+s[1]+'</h3><p>'+s[2]+'</p></article>'}).join('');
var R='₹';
var T={
web:{n:'Websites',t:[['Basic','Launch Starter','Start-ups, freelancers and local businesses',['Up to 5 pages, custom responsive design','Contact form, WhatsApp chat, Google Maps','Basic SEO, hosting and domain setup help','30 days free post-launch fixes'],'24,999','14,999','7-10 days'],
['Standard','Business Pro','Growing and medium businesses',['Up to 12 pages, premium custom design','Self-edit CMS and blog','Advanced SEO and Google Analytics','Speed and security optimisation, CRM connection'],'54,999','32,999','3-4 weeks',1],
['Premium','Custom Web Platform','Large enterprises needing portals and dashboards',['Login, roles, admin panel and dashboards','API, ERP and CRM integrations','Scalable cloud deployment','Security review and audit trail'],'2,49,000','1,99,000','8-14 weeks','from']],
x:[['Landing Page','One mobile-first page, contact form, WhatsApp button. Flat entry offer.','','9,999'],['E-Commerce Store','Shopify or WooCommerce, up to 100 products, payments and shipping.','89,999','53,999'],['Enterprise E-Commerce / Marketplace','Multi-vendor, custom checkout, ERP and logistics integrations.','4,99,000','from 3,99,000']]},
app:{n:'Mobile apps',t:[['Basic','Start-up MVP App','Start-ups validating an idea',['Android and iOS from one codebase','Up to 8 screens and user login','Basic backend and database','Play Store and App Store publishing'],'1,49,000','89,000','6-8 weeks'],
['Standard','Business App','Growing businesses serving customers in-app',['Custom UI/UX, cross-platform build','Backend with admin panel','Payments and push notifications','Analytics and third-party integrations'],'3,99,000','2,39,000','10-14 weeks',1],
['Premium','Enterprise / Marketplace App','Large enterprises with multi-role, high-security needs',['Customers, vendors and admin roles','Advanced integrations and SSO','High-security architecture','Scalable cloud with monitoring'],'9,99,000','7,99,000','4-6 months','from']],
x:[['Admin web panel','Manage users, content and orders.','','from 19,999'],['Payment gateway','Cards, UPI and wallets.','','from 7,999'],['Push notifications','Targeted messages to users.','','from 4,999'],['Chat, maps and tracking','In-app chat, calling and live tracking.','','from 12,999']]},
ai:{n:'AI solutions',t:[['Basic','AI Chatbot Starter','Small businesses wanting 24/7 replies',['Website or WhatsApp chatbot','Trained on your FAQs and documents','Lead capture and human handoff','English and Indian languages'],'59,999','35,999','2-3 weeks'],
['Standard','AI Assistant Pro (RAG)','Medium businesses wanting answers from their data',['LLM assistant grounded in your documents','CRM, ERP and API integrations','Analytics dashboard','Multi-language, role-based access'],'1,99,000','1,19,000','4-6 weeks',1],
['Premium','Custom AI / ML Solution','Enterprises needing prediction, vision or custom models',['Computer vision and predictive analytics','Forecasting and recommendation engines','Document intelligence at scale','Custom model training and deployment'],'4,99,000','3,99,000','8-16 weeks','from']],
x:[['AI Workflow Automation','Automate invoices, emails, reports and follow-ups with AI agents.','89,999','from 53,999'],['AI Opportunity Audit','60-minute session to find where AI saves you time and money.','4,999','Free']]},
care:{n:'Care plans and add-ons',t:[['Basic','Basic Care','Small businesses',['Uptime monitoring','Security updates and backups','2 hours of changes per month','Email support'],'','3,999','per month'],
['Standard','Growth Care','Medium businesses',['Everything in Basic','6 hours of changes per month','Monthly performance report','Priority email and chat'],'','7,999','per month',1],
['Premium','Premium Care','Large enterprises',['Everything in Growth','15+ hours of changes per month','4-hour priority response','Custom SLA available'],'','14,999','per month','from']],
x:[['UI/UX design (web)','Research, wireframes, clickable prototype.','19,999','15,999'],['UI/UX design (app)','Full prototype and design system.','39,999','31,999'],['Brand identity kit','Logo, colours, typography, templates.','9,999','7,999'],['SEO and digital growth','Audit, on-page and technical SEO, monthly report.','12,999 per month','10,399 per month'],['Custom CRM / ERP','Tailored sales, HR and inventory software.','1,99,000','from 1,59,000'],['Cloud and DevOps setup','AWS, Azure or GCP, CI/CD, monitoring.','29,999','from 23,999'],['QA and testing','Manual and automated, performance and security.','14,999','from 11,999']]}
};
var keys=Object.keys(T),cur='web';
function px(v){return v.indexOf('from')==0||v=='Free'?v.replace('from ','From '+R).replace(/^Free$/,'Free'):R+v}
function render(k){cur=k;
 $('tabs').innerHTML=keys.map(function(x){return '<button role="tab" data-k="'+x+'" aria-selected="'+(x==k)+'">'+T[x].n+'</button>'}).join('');
 $('tiers').innerHTML=T[k].t.map(function(t){var f=t[7]==='from',reco=t[7]===1;
  return '<article class="glass tier tilt'+(reco?' reco':'')+'"><span class="badge">'+t[0]+(reco?' · Recommended':'')+'</span><h3>'+t[1]+'</h3><div class="for">'+t[2]+'</div><ul>'+t[3].map(function(i){return '<li>'+i+'</li>'}).join('')+'</ul><div class="tm">'+(t[6].indexOf('per')==0?'Billed '+t[6]:'Delivery: '+t[6])+'</div><div class="pr">'+(t[4]?'<s>'+(f?'From ':'')+R+t[4]+'</s>':'')+'<b>'+(f?'From ':'')+R+t[5]+'</b><small>+ GST · founding price</small></div><a class="btn'+(reco?'':' out')+'" href="about.html?s='+encodeURIComponent(t[1])+'#contact" data-s="'+t[1]+'">Get a quote</a></article>'}).join('');
 $('extras').className='extras'+(T[k].x.length===3?' c3':'');
 $('extras').innerHTML=T[k].x.map(function(e){return '<div class="glass ex"><div><b>'+e[0]+'</b><span>'+e[1]+'</span></div><em>'+(e[2]?'<s>'+R+e[2]+'</s>':'')+(e[3]=='Free'?'Free':(e[3].indexOf('from')==0?'From '+R+e[3].slice(5):R+e[3]))+'</em></div>'}).join('');
}
render('web');
$('tabs').addEventListener('click',function(e){var b=e.target.closest('button');if(b)render(b.dataset.k)});
var IN=[['Retail and e-commerce','Online store with payments, inventory and order tracking.','E-Commerce Store','₹53,999',[['AI shopping assistant (Chatbot Starter)','₹35,999'],['Shopping app (MVP App)','₹89,000']]],['Healthcare and clinics','Professional website with enquiry and appointment-request forms.','Business Pro website','₹32,999',[['Patient app (MVP App)','₹89,000'],['AI query bot (Chatbot Starter)','₹35,999']]],['Education and coaching','Course website with enquiry and enrolment forms.','Business Pro website','₹32,999',[['Learning app (MVP App)','₹89,000'],['AI doubt-solver (Assistant Pro)','₹1,19,000']]],['Real estate','Property listings website with lead capture and virtual tours.','Business Pro website','₹32,999',[['Lead CRM (Custom CRM)','From ₹1,59,000'],['AI property assistant (Chatbot Starter)','₹35,999']]],['Finance and fintech','Secure customer app with dashboards and KYC flows.','Business App','₹2,39,000',[['AI document processing (Assistant Pro)','₹1,19,000'],['Admin portal (Custom Web Platform)','From ₹1,99,000']]],['Manufacturing and logistics','Tailored ERP and CRM for orders, stock and workflow.','Custom CRM / ERP','From ₹1,59,000',[['Tracking portal (Custom Web Platform)','From ₹1,99,000'],['AI demand forecasting (Custom AI / ML)','From ₹3,99,000']]],['Hospitality and travel','Website with enquiry and booking-request forms.','Business Pro website','₹32,999',[['Guest app (MVP App)','₹89,000'],['AI concierge (Chatbot Starter)','₹35,999']]],['Professional services and NGOs','Brand website with enquiry or donation forms.','Launch Starter website','₹14,999',[['Workflow automation','From ₹53,999'],['Client portal (Custom Web Platform)','From ₹1,99,000']]]];
$('ind').innerHTML=IN.map(function(i){return '<div class="glass tilt"><h3>'+i[0]+'</h3><p>'+i[1]+'</p><b>Starter: '+i[2]+', '+i[3]+'</b><small style="display:block;color:var(--mute);font-size:13px;margin-top:10px;line-height:1.5">Add as you grow:<br>'+i[4].map(function(a){return a[0]+' – '+a[1]}).join('<br>')+'</small></div>'}).join('');
var opts=['General consultation'];keys.forEach(function(k){if(k!='care')T[k].t.forEach(function(t){opts.push(t[1])})});opts.push('Care plan or add-on','Industry solution');
$('fs').innerHTML=opts.map(function(o){return '<option>'+o+'</option>'}).join('');
var qs=(new URLSearchParams(location.search)).get('s');if(qs&&opts.indexOf(qs)>-1)$('fs').value=qs;
document.addEventListener('click',function(e){var a=e.target.closest('[data-s]');if(a){$('fs').value=a.dataset.s}});
var CFG={phone:'+918019546967',phoneShow:'+91 80195 46967',email:'info@algowisetech.com',site:'www.algowisetech.com'};
$('cinfo').innerHTML='<a href="tel:'+CFG.phone+'"><small>Call</small>'+CFG.phoneShow+'</a><a href="https://wa.me/'+CFG.phone.replace('+','')+'" target="_blank" rel="noopener"><small>WhatsApp</small>Chat with us</a><a href="mailto:'+CFG.email+'"><small>Email</small>'+CFG.email+'</a><a href="https://'+CFG.site+'" target="_blank" rel="noopener"><small>Website</small>'+CFG.site+'</a><a href="services.html#faq"><small>Working mode</small>Virtual team, serving clients anywhere</a>';
var SP={IN:[10,10,/^[6-9]\d{9}$/],US:[10,10,/^[2-9]\d{9}$/],CA:[10,10,/^[2-9]\d{9}$/],GB:[10,10,/^[1-9]\d{9}$/],AE:[9,9,/^5\d{8}$/],SA:[9,9,/^5\d{8}$/],QA:[8,8,/^[3-7]\d{7}$/],KW:[8,8,/^[569]\d{7}$/],OM:[8,8,/^[79]\d{7}$/],BH:[8,8,/^[36]\d{7}$/],SG:[8,8,/^[89]\d{7}$/],MY:[9,10,/^1\d{8,9}$/],AU:[9,9,/^4\d{8}$/],NZ:[8,10,/^2\d{7,9}$/],DE:[10,11,/^1\d{9,10}$/],FR:[9,9,/^[67]\d{8}$/],NL:[9,9,/^6\d{8}$/],LK:[9,9,/^7\d{8}$/],BD:[10,10,/^1\d{9}$/],NP:[10,10,/^9\d{9}$/],PK:[10,10,/^3\d{9}$/],RU:[10,10,/^9\d{9}$/],KZ:[10,10,/^[67]\d{9}$/],CN:[11,11,/^1\d{10}$/],JP:[10,10,/^[789]0\d{8}$/],KR:[9,10,/^1\d{8,9}$/],ID:[9,12,/^8\d{8,11}$/],PH:[10,10,/^9\d{9}$/],TH:[9,9,/^[689]\d{8}$/],VN:[9,9,/^[3-9]\d{8}$/],TR:[10,10,/^5\d{9}$/],EG:[10,10,/^1\d{9}$/],NG:[10,10,/^[789]\d{9}$/],ZA:[9,9,/^[678]\d{8}$/],ES:[9,9,/^[67]\d{8}$/],IT:[9,10,/^3\d{8,9}$/],IE:[9,9,/^8\d{8}$/],HK:[8,8,/^[4-9]\d{7}$/],IL:[9,9,/^5\d{8}$/],MX:[10,10,/^[1-9]\d{9}$/],BR:[10,11,/^[1-9]\d{9,10}$/]};
var CD="AF|93|Afghanistan;AL|355|Albania;DZ|213|Algeria;AS|1-684|American Samoa;AD|376|Andorra;AO|244|Angola;AI|1-264|Anguilla;AQ|672|Antarctica;AG|1-268|Antigua and Barbuda;AR|54|Argentina;AM|374|Armenia;AW|297|Aruba;AU|61|Australia;AT|43|Austria;AZ|994|Azerbaijan;BS|1-242|Bahamas;BH|973|Bahrain;BD|880|Bangladesh;BB|1-246|Barbados;BY|375|Belarus;BE|32|Belgium;BZ|501|Belize;BJ|229|Benin;BM|1-441|Bermuda;BT|975|Bhutan;BO|591|Bolivia;BA|387|Bosnia and Herzegovina;BW|267|Botswana;BR|55|Brazil;IO|246|British Indian Ocean Territory;VG|1-284|British Virgin Islands;BN|673|Brunei;BG|359|Bulgaria;BF|226|Burkina Faso;BI|257|Burundi;KH|855|Cambodia;CM|237|Cameroon;CA|1|Canada;CV|238|Cape Verde;KY|1-345|Cayman Islands;CF|236|Central African Republic;TD|235|Chad;CL|56|Chile;CN|86|China;CX|61|Christmas Island;CC|61|Cocos Islands;CO|57|Colombia;KM|269|Comoros;CK|682|Cook Islands;CR|506|Costa Rica;HR|385|Croatia;CU|53|Cuba;CW|599|Curacao;CY|357|Cyprus;CZ|420|Czech Republic;CD|243|DR Congo;DK|45|Denmark;DJ|253|Djibouti;DM|1-767|Dominica;DO|1-809,829,849|Dominican Republic;TL|670|East Timor;EC|593|Ecuador;EG|20|Egypt;SV|503|El Salvador;GQ|240|Equatorial Guinea;ER|291|Eritrea;EE|372|Estonia;ET|251|Ethiopia;FK|500|Falkland Islands;FO|298|Faroe Islands;FJ|679|Fiji;FI|358|Finland;FR|33|France;PF|689|French Polynesia;GA|241|Gabon;GM|220|Gambia;GE|995|Georgia;DE|49|Germany;GH|233|Ghana;GI|350|Gibraltar;GR|30|Greece;GL|299|Greenland;GD|1-473|Grenada;GU|1-671|Guam;GT|502|Guatemala;GG|44-1481|Guernsey;GN|224|Guinea;GW|245|Guinea-Bissau;GY|592|Guyana;HT|509|Haiti;HN|504|Honduras;HK|852|Hong Kong;HU|36|Hungary;IS|354|Iceland;IN|91|India;ID|62|Indonesia;IR|98|Iran;IQ|964|Iraq;IE|353|Ireland;IM|44-1624|Isle of Man;IL|972|Israel;IT|39|Italy;CI|225|Ivory Coast;JM|1-876|Jamaica;JP|81|Japan;JE|44-1534|Jersey;JO|962|Jordan;KZ|7|Kazakhstan;KE|254|Kenya;KI|686|Kiribati;XK|383|Kosovo;KW|965|Kuwait;KG|996|Kyrgyzstan;LA|856|Laos;LV|371|Latvia;LB|961|Lebanon;LS|266|Lesotho;LR|231|Liberia;LY|218|Libya;LI|423|Liechtenstein;LT|370|Lithuania;LU|352|Luxembourg;MO|853|Macau;MK|389|Macedonia;MG|261|Madagascar;MW|265|Malawi;MY|60|Malaysia;MV|960|Maldives;ML|223|Mali;MT|356|Malta;MH|692|Marshall Islands;MR|222|Mauritania;MU|230|Mauritius;YT|262|Mayotte;MX|52|Mexico;FM|691|Micronesia;MD|373|Moldova;MC|377|Monaco;MN|976|Mongolia;ME|382|Montenegro;MS|1-664|Montserrat;MA|212|Morocco;MZ|258|Mozambique;MM|95|Myanmar;NA|264|Namibia;NR|674|Nauru;NP|977|Nepal;NL|31|Netherlands;AN|599|Netherlands Antilles;NC|687|New Caledonia;NZ|64|New Zealand;NI|505|Nicaragua;NE|227|Niger;NG|234|Nigeria;NU|683|Niue;KP|850|North Korea;MP|1-670|Northern Mariana Islands;NO|47|Norway;OM|968|Oman;PK|92|Pakistan;PW|680|Palau;PS|970|Palestine;PA|507|Panama;PG|675|Papua New Guinea;PY|595|Paraguay;PE|51|Peru;PH|63|Philippines;PN|64|Pitcairn;PL|48|Poland;PT|351|Portugal;PR|1-787,939|Puerto Rico;QA|974|Qatar;CG|242|Republic of the Congo;RE|262|Reunion;RO|40|Romania;RU|7|Russia;RW|250|Rwanda;BL|590|Saint Barthelemy;SH|290|Saint Helena;KN|1-869|Saint Kitts and Nevis;LC|1-758|Saint Lucia;MF|590|Saint Martin;PM|508|Saint Pierre and Miquelon;VC|1-784|Saint Vincent and the Grenadines;WS|685|Samoa;SM|378|San Marino;ST|239|Sao Tome and Principe;SA|966|Saudi Arabia;SN|221|Senegal;RS|381|Serbia;SC|248|Seychelles;SL|232|Sierra Leone;SG|65|Singapore;SX|1-721|Sint Maarten;SK|421|Slovakia;SI|386|Slovenia;SB|677|Solomon Islands;SO|252|Somalia;ZA|27|South Africa;KR|82|South Korea;SS|211|South Sudan;ES|34|Spain;LK|94|Sri Lanka;SD|249|Sudan;SR|597|Suriname;SJ|47|Svalbard and Jan Mayen;SZ|268|Swaziland;SE|46|Sweden;CH|41|Switzerland;SY|963|Syria;TW|886|Taiwan;TJ|992|Tajikistan;TZ|255|Tanzania;TH|66|Thailand;TG|228|Togo;TK|690|Tokelau;TO|676|Tonga;TT|1-868|Trinidad and Tobago;TN|216|Tunisia;TR|90|Turkey;TM|993|Turkmenistan;TC|1-649|Turks and Caicos Islands;TV|688|Tuvalu;VI|1-340|U.S. Virgin Islands;UG|256|Uganda;UA|380|Ukraine;AE|971|United Arab Emirates;GB|44|United Kingdom;US|1|United States;UY|598|Uruguay;UZ|998|Uzbekistan;VU|678|Vanuatu;VA|379|Vatican;VE|58|Venezuela;VN|84|Vietnam;WF|681|Wallis and Futuna;EH|212|Western Sahara;YE|967|Yemen;ZM|260|Zambia;ZW|263|Zimbabwe".split(';').map(function(x){var p=x.split('|'),cc=p[1],a='',h=cc.indexOf('-');if(h>0){a=cc.slice(h+1);cc=cc.slice(0,h)}return {iso:p[0],raw:p[1],cc:'+'+cc,a:a,n:p[2]}});
CD.sort(function(a,b){return a.iso<b.iso?-1:a.iso>b.iso?1:0});
var CC=CD.map(function(d){var r=SP[d.iso],m,M,re;if(d.a){var al=d.a.split(',');m=M=10;re=new RegExp('^('+al.join('|')+')\\d{'+(10-al[0].length)+'}$')}else if(r){m=r[0];M=r[1];re=r[2]}else{m=6;M=14;re=/^[1-9]\d{5,13}$/}return [d.n,d.cc,m,M,re,d.iso,d.raw]});
CC.push(['Other country (enter full number)','',7,15,/^[1-9]\d{6,14}$/,'--','']);
var DEF=0;CC.forEach(function(c,i){if(c[5]==='IN')DEF=i});
$('fc').innerHTML=CC.map(function(c,i){return '<option value="'+i+'" title="'+c[0]+'">'+(c[1]?c[5]+' +'+c[6]:'Other (full number)')+'</option>'}).join('');
$('fc').value=DEF;
function ferr(id,t){var e=$('e-f'+id);if(e)e.textContent=t||'';var f=$('f'+id);if(f)f.setAttribute('aria-invalid',t?'true':'false')}
function check(){var bad=[],first=null;
 var n=$('fn').value.trim();
 if(n.length<2||!/[A-Za-z\u00C0-\u024F\u0900-\u0DFF]{2}/.test(n)){ferr('n','Enter your full name (at least 2 letters).');bad.push('your full name')}else ferr('n','');
 var c=CC[+$('fc').value],raw=$('fp').value.trim(),num=raw.replace(/[\s\-().]/g,''),pm='';
 if(!raw)pm='Enter your mobile number.';
 else if(!/^\+?\d+$/.test(num))pm='Use digits only, no letters or symbols.';
 else{ if(c[1]){num=num.replace(/^\+/,'');if(num.indexOf(c[1].slice(1))===0&&num.length>c[3]&&c[1]!=='+1')num=num.slice(c[1].length-1);if(c[1]!=='+91'&&c[1]!=='+1')num=num.replace(/^0+/,'')}else num=num.replace(/^\+/,'').replace(/^0+/,'');
  if(num.length<c[2]||num.length>c[3]||!c[4].test(num)){var d=c[2]==c[3]?c[2]+'-digit':c[2]+'-'+c[3]+' digit';pm=c[1]==='+91'?'Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.':c[1]?'Enter a valid '+d+' mobile number for '+c[0]+'.':'Enter the full international number with country code (7 to 15 digits).'}}
 if(pm){ferr('p',pm);bad.push('a valid mobile number')}else ferr('p','');
 var em=$('fe').value.trim();
 if(!em)ferr('e','Enter your email address.');else if(!/^[^\s@.][^\s@]*@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/.test(em)||/\.\./.test(em))ferr('e','Enter a valid email, for example name@company.com.');else ferr('e','');
 if($('e-fe').textContent)bad.push('a valid email address');
 var m=$('fm').value.trim();
 if(m.length<10){ferr('m',m?'Please add a few more details (at least 10 characters).':'Tell us briefly what you want to build or improve.');bad.push('project details')}else ferr('m','');
 var box=$('fmsg');
 if(bad.length){box.className='full bad';box.textContent='Please complete: '+bad.join(', ')+'.';var ids=['fn','fp','fe','fm'];for(var k=0;k<ids.length;k++)if($(ids[k]).getAttribute('aria-invalid')==='true'){$(ids[k]).focus();break}return null}
 box.className='full';box.textContent='';
 var full=(c[1]||'+')+num;
 return {data:{name:n,phone:full,email:em,service:$('fs').value,size:$('fz').value,message:m},text:'Hello AlgoWise Technologies,\nName: '+n+'\nMobile: '+full+'\nEmail: '+em+'\nService: '+$('fs').value+'\nBusiness size: '+$('fz').value+'\nDetails: '+m,subject:'Enquiry: '+$('fs').value+' - '+n}}
['fn','fp','fe','fm'].forEach(function(id){$(id).addEventListener('input',function(){if($(id).getAttribute('aria-invalid')==='true'){$(id).setAttribute('aria-invalid','false');$('e-'+id).textContent=''}})});
$('fc').addEventListener('change',function(){$('fp').setAttribute('aria-invalid','false');$('e-fp').textContent=''});
function go(url){var a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()}
var snap=null;
function clearForm(){snap={fn:$('fn').value,fc:$('fc').value,fp:$('fp').value,fe:$('fe').value,fs:$('fs').value,fz:$('fz').value,fm:$('fm').value};['fn','fp','fe','fm'].forEach(function(k){$(k).value='';$(k).setAttribute('aria-invalid','false');$('e-'+k).textContent=''});$('fs').selectedIndex=0;$('fz').selectedIndex=0;$('fc').value=DEF;$('mailopts').hidden=true;$('mailopts').innerHTML=''}
function restore(){if(!snap)return;for(var k in snap)$(k).value=snap[k];var b=$('fmsg');b.className='full';b.textContent='Your details are back. Choose how you want to send them.'}
function after(kind,url){clearForm();var b=$('fmsg');b.className='full';b.innerHTML=(kind==='email'?'Your email app opened with your message. Press <b>Send</b> there to finish.':'WhatsApp is opening with your message. Press <b>Send</b> there to finish.')+' This form has been cleared. '+(url?'<a href="'+url+'" target="_blank" rel="noopener" style="color:var(--goldt);font-weight:700">Did not open? Tap here</a> · ':'')+'<button type="button" class="lnk" id="rs">Restore my details</button><br>Need help? Write to '+CFG.email+'.';$('rs').onclick=restore}
$('bw').onclick=function(){$('mailopts').hidden=true;var d=check();if(!d)return;var u='https://wa.me/'+CFG.phone.replace('+','')+'?text='+encodeURIComponent(d.text);go(u);setTimeout(function(){after('wa',u)},600)};
$('mailopts').addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(a){var h=a.href;setTimeout(function(){after('email',h.indexOf('mailto:')===0?'':h)},600)}});
function emailOptions(d){var to=CFG.email,su=encodeURIComponent(d.subject),bo=encodeURIComponent(d.text),o=$('mailopts');
 o.hidden=false;o.innerHTML='<p>Your details look good. Choose how you want to send the email:</p><div><a href="https://mail.google.com/mail/?view=cm&fs=1&to='+to+'&su='+su+'&body='+bo+'" target="_blank" rel="noopener">Open in Gmail</a><a href="https://outlook.live.com/mail/0/deeplink/compose?to='+to+'&subject='+su+'&body='+bo+'" target="_blank" rel="noopener">Open in Outlook</a><a href="mailto:'+to+'?subject='+su+'&body='+bo+'">Default mail app</a><button type="button" id="cp">Copy message</button></div>';
 $('cp').onclick=function(){var t='To: '+to+'\nSubject: '+d.subject+'\n\n'+d.text,b=this;function ok(){b.textContent='Copied. Paste it into any email.'}if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){fb()})}else fb();function fb(){var x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();try{document.execCommand('copy');ok()}catch(e){b.textContent='Copy failed. Email '+to}x.remove()}};
 o.scrollIntoView({block:'nearest',behavior:'smooth'})};
var sending=false;
$('be').onclick=function(){if(sending)return;var d=check();if(!d)return;if($('hp').value)return;
 sending=true;var b=$('be'),old=b.textContent,box=$('fmsg');b.textContent='Sending...';b.disabled=true;box.className='full';box.textContent='Sending your enquiry...';
 var ctl=('AbortController' in window)?new AbortController():null,tm=setTimeout(function(){if(ctl)ctl.abort()},15000);
 fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d.data),signal:ctl?ctl.signal:undefined})
 .then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(!r.ok||!j.ok)throw new Error(j.error||('HTTP '+r.status));return j})})
 .then(function(){clearForm();var o=$('mailopts');o.hidden=true;o.innerHTML='';box.className='full';box.innerHTML='<b>Thank you!</b> We have received your enquiry and will reply within one working day. For anything urgent, message us on WhatsApp.'})
 .catch(function(){box.className='full bad';box.textContent='We could not send this automatically. Please choose one of the options below, or WhatsApp us.';emailOptions(d)})
 .then(function(){clearTimeout(tm);sending=false;b.textContent=old;b.disabled=false})};
var cur=(location.pathname.split('/').pop()||'index').replace('.html','');document.querySelectorAll('nav a').forEach(function(a){if(a.getAttribute('href').split('#')[0].split('?')[0].replace('.html','')===cur)a.classList.add('on')});
var btn=document.querySelector('.menu'),nav=$('nav');
btn.onclick=function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)};
nav.onclick=function(e){if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded',false)}};
document.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var el=e.target.closest&&e.target.closest('.tilt');if(!el)return;var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform='perspective(900px) rotateY('+(x*8)+'deg) rotateX('+(-y*8)+'deg) translateZ(6px)'});
document.addEventListener('pointerout',function(e){var el=e.target.closest&&e.target.closest('.tilt');if(el)el.style.transform=''});
function init3d(){
var cv=$('gl'),ren;try{ren=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true})}catch(e){return}
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var mob=matchMedia('(max-width:900px)').matches;ren.setPixelRatio(Math.min(devicePixelRatio,mob?1.5:2));
var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.z=7;
sc.add(new THREE.HemisphereLight(0xfff4d6,0x8a6a1a,.9));
var l1=new THREE.PointLight(0xffffff,1.6,40);l1.position.set(5,5,7);sc.add(l1);
var l2=new THREE.PointLight(0xffd36a,1.2,40);l2.position.set(-6,-3,5);sc.add(l2);
var knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.15,.36,220,28,2,3),new THREE.MeshStandardMaterial({color:0xf0c445,metalness:.45,roughness:.22,emissive:0x4a3500,emissiveIntensity:.35}));
var cage=new THREE.Mesh(new THREE.IcosahedronGeometry(2.15,1),new THREE.MeshBasicMaterial({color:0xb88b14,wireframe:true,transparent:true,opacity:.28}));
var g=new THREE.Group();g.add(knot);g.add(cage);sc.add(g);
var n=mob?350:700,pos=new Float32Array(n*3);for(var i=0;i<n*3;i++)pos[i]=(Math.random()-.5)*26;
var pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
var pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xb88b14,size:.04,transparent:true,opacity:.55}));sc.add(pts);
var mx=0,my=0,p=0,tp=0;
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function size(){ren.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
var lw=innerWidth,lh=innerHeight;addEventListener('resize',function(){if(innerWidth!==lw||Math.abs(innerHeight-lh)>140){lw=innerWidth;lh=innerHeight;size()}});addEventListener('orientationchange',function(){setTimeout(size,250)});size();
function sc2(){var m=document.documentElement.scrollHeight-innerHeight;tp=m>0?scrollY/m:0}
addEventListener('scroll',sc2,{passive:true});sc2();
var t0=performance.now();
function loop(){requestAnimationFrame(loop);if(document.hidden)return;var t=reduce?0:(performance.now()-t0)/1000;p+=(tp-p)*.06;
 var wide=innerWidth>900,hero=Math.max(0,1-p*7);
 g.position.x=wide?2.4*(.35+.65*hero)*Math.cos(p*Math.PI*3):0;
 g.position.y=(wide?0:1.7*hero)+Math.sin(t*.8)*.12;
 g.scale.setScalar((wide?1:.72)*(.6+.4*hero));
 g.rotation.y=t*.35+p*10+mx*.8;g.rotation.x=t*.2+p*4+my*.6;
 cage.rotation.y=-t*.15;pts.rotation.y=t*.02+p*1.2;pts.rotation.x=p*.6;
 cv.style.opacity=.16+.84*hero;ren.render(sc,cam)}
loop();}
var tries=0;(function w(){if(typeof THREE!=='undefined')init3d();else if(tries++<60)setTimeout(w,250)})();
})();
