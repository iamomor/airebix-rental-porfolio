// Demo + choreography engine, ported 1:1 from the approved HTML prototype.
// Loaded via dynamic import after first paint so it never blocks rendering.
// GSAP's ticker drives the scroll-scrub frame; the lerp math is unchanged,
// so motion is identical to the prototype.
// @ts-nocheck — prototype engine kept verbatim for pixel/motion fidelity.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let started = false;

export function initSite() {
  if (started) return;
  started = true;
  gsap.registerPlugin(ScrollTrigger);


  var GROUPS=[
   {id:"A",title:'No website yet',serif:'your front door is missing',note:"Searchers in {city} find your competitors first. Start here."},
   {id:"B",title:'Website half-broken',serif:'it loads, but it loses people',note:"Slow, non-mobile or impossible to request from. Rebuild it properly."},
   {id:"C",title:'Website works, features missing',serif:'the quiet leaks',note:"The site exists — but quotes, calls and reviews slip through the cracks."},
   {id:"D",title:'Your contractors need an app',serif:'re-order in two taps',note:"Repeat accounts who phone the counter for the same machine every week."},
   {id:"E",title:'AI & automation',serif:'answered while you sleep',note:"After-hours demand captured, qualified and waiting for you at opening."},
   {id:"F",title:'Business systems',serif:'the yard, in order',note:"Pipeline, dispatch, paperwork and cash — one source of truth."}
  ];
  var S=[
  ["website",1,"A","Quote-ready rental website","website","No website found for {client} — Google and Maps searchers in {city} land on competitors or a bare listing.","Every after-hours searcher who can't see machines, rates or a request button simply calls the next yard.","A complete, fast, mobile-first site for {client}: top machines with rates, delivery info, 60-second quote desk, click-to-call, Google profile linked.","Searchers become quote requests instead of the next yard's customers — and every other system plugs into this front door.","Free to try first",["Quote requests","counted weekly, by machine"],["Missed calls texted back","within 60 seconds"],["Reviews gained","asked after every return"]],
  ["app",2,"D","Contractor app (PWA)","app","Repeat contractors phone the counter to re-order the same machines, check invoices and arrange delivery.","Counter time burned on repeat orders, and loyal accounts one bad morning away from trying a competitor.","A contractor app for {client} that installs from a link — saved account, two-tap re-order of the {machine}, delivery request, invoice view. No app-store wait.","Repeat orders arrive dispatch-ready; the counter handles exceptions, not routine.","Free to try first",["Re-orders placed in-app","counted per account"],["Counter calls avoided","tracked weekly"],["Invoices viewed & paid","without a phone chase"]],
  ["quote-to-review",3,"E","Quote-to-review system","timeline3","Slow quote replies, missed calls and few reviews — three leaks at three different moments.","Each leak looks small; together they decide who wins the {city} searcher.","One operated system: missed-call text-back, instant quote acknowledgement, day 1/3/7 follow-up, and a review ask after return — run weekly for {client}.","The whole journey covered, with counted outputs at every step.","Free to try first",["Texts sent <60s","after missed calls"],["After-hours requests","captured, not lost"],["Reviews gained","month over month"]],
  ["ai-agent",4,"E","AI agent, trained on your fleet","agent4","High inquiry volume and a short-staffed counter — questions queue up while machines sit ready.","Unanswered inquiries don't wait; they rent elsewhere.","An agent trained on {client}'s fleet, rates and delivery area that collects machine, dates and address, then hands your team a dispatch-ready summary. A human always confirms availability.","After-hours and overflow inquiries arrive qualified, not lost.","Free to try first",["Inquiries qualified","by the agent, counted"],["After-hours captures","waiting at opening"],["Summaries delivered","to your phone"]],
  ["chatbot",5,"E","Website chat that takes quotes","chat5","Website traffic arrives, looks around, and leaves — no chat, no quote capture, no trace.","Night and weekend visitors are your warmest leads, and they vanish silently.","Fleet-trained chat on {client}'s site that answers rate and delivery questions and turns the conversation into a quote request with an owner summary.","Visitors become requests while the yard is closed.","Free to try first",["Chats started","counted weekly"],["Quote requests from chat","with machine + dates"],["Owner summaries","sent instantly"]],
  ["voice-agent",6,"E","AI voice receptionist","voice","After-hours and overflow calls ring out, or an answering service takes messages nobody can act on.","A caller with a broken excavator at 7am does not leave a voicemail — he dials the next yard.","A voice agent answering as {client}, collecting machine, dates and site address, with clear human-handoff rules. It never promises availability it can't verify.","No missed after-hours call; every caller captured and summarized.","Free to try first",["Calls answered","after hours, counted"],["Intakes completed","machine, dates, address"],["Handoffs to your team","with full summary"]],
  ["booking-engine",7,"C","Booking & quote engine","booking7","No online booking or quote request — renting from {client} still means catching someone on the phone.","Phone-only yards lose every customer who decides at night, on site, or between jobs.","An availability-request flow with delivery slots and optional deposit link, wired into {client}'s site. Where full live booking fits, we set up the right rental software instead.","Website traffic converts into dispatch-ready requests.","Free to try first",["Requests submitted","counted by machine"],["Delivery slots chosen","before you call back"],["Deposits collected","where enabled"]],
  ["after-hours",8,"E","After-hours quote desk","after8","The yard closes early and weekends go dark — no quote form, no auto-reply, no capture.","Demand doesn't keep yard hours; the contractor planning Monday's job searches on Sunday.","A chat-and-form quote desk for {client} collecting machine, dates, delivery and insurance details, with an instant summary to your phone.","Night and weekend demand is captured, not donated to competitors.","Free to try first",["After-hours requests","counted weekly"],["Summaries on your phone","before opening"],["Quotes sent by 9am","tracked daily"]],
  ["follow-up",9,"C","Quote follow-up automation","follow9","Quotes go out and then… silence. Nobody chases, so nobody knows why they didn't close.","A quote unanswered for three days is usually a rental someone else delivered.","A polite 3-step email and SMS follow-up on every unanswered quote from {client}, stopping the moment the customer replies.","More quotes close without your staff chasing anyone.","Free to try first",["Follow-ups sent","on time, every time"],["Replies recovered","counted per quote"],["Quotes closed after follow-up","reported weekly"]],
  ["missed-calls",10,"C","Missed-call text-back","missed","Reviews and call patterns suggest unanswered phones at {client} — especially at opening, lunch and closing.","A missed call from a job site is a rental walking to the next yard on the list.","The second a call to {phone} is missed, the caller gets a text from {client} with a quote link. Try it below — simulate the missed call.","The caller stays with you instead of dialing your competitor.","Free to try first",["Missed calls texted","within 60 seconds"],["Quote links opened","counted per text"],["Requests recovered","from missed calls"]],
  ["quote-page",11,"C","Online quote page","quotepage11","The site exists, but there's no catalogue, no rates and no request button — visitors must phone or leave.","Google sends you traffic you already earned, and the page gives it nowhere to go.","An equipment catalogue and 60-second request flow added to {client}'s existing site — your {machine} first, at your ${rate}/day rate.","Traffic converts instead of bouncing.","Free to try first",["Quote requests","from the page, counted"],["Top machines requested","ranked weekly"],["Time to first reply","measured, then shrunk"]],
  ["reviews",12,"C","Review generation system","review","{client}'s review count trails the yards ranking above it in {city} Maps results.","Searchers pick the yard that looks trusted; a thin review profile quietly taxes every call.","A post-return email and SMS review ask for every renter, with reply templates for your team. No gating, no fake reviews — just asking, every time.","More genuine reviews, stronger Maps presence, more calls.","Free to try first",["Review asks sent","after every return"],["New reviews gained","counted monthly"],["Replies posted","with templates ready"]],
  ["gbp-fix",13,"C","Google Business Profile fix-up","gbp13","Wrong hours, thin categories, few photos and no services listed on {client}'s Google profile.","Maps is where rental searches happen — an incomplete profile loses before your website even loads.","Categories, services, photos, Q&A and posts fixed and filled for {client}, with the quote link front and center.","You show up properly where {city} actually searches.","Free to try first",["Profile actions","calls, directions, clicks"],["Photos & services live","complete, not partial"],["Quote clicks from Maps","counted weekly"]],
  ["rebuild",14,"B","Website rebuild","beforeafter","The current site is broken on phones, slow, or missing the basics renters need to request a machine.","Most rental searches happen on a phone, often on site. A site that fights the phone loses the job.","A fast mobile rebuild for {client} with the quote flow built in — drag the slider below and compare.","The mobile majority can finally request quotes from you.","Free to try first",["Mobile quote requests","counted from day one"],["Page load time","measured before/after"],["Calls from site","tracked weekly"]],
  ["video",15,"C","Equipment video editing","video2","Phone footage of machines sits unused; no walkarounds on the site or socials.","Renters trust what they can see working — a silent listing asks them to gamble.","Walkarounds, before/after and seasonal clips edited for {client}'s machines, captioned and ready for site, Google and social.","Machine-specific trust that turns searches into calls.","Free to try first",["Videos delivered","per machine"],["Views & quote clicks","counted per clip"],["Listings upgraded","with working footage"]],
  ["seasonal",16,"C","Seasonal landing pages","seasonal2","Seasonal demand spikes — aerators in spring, heaters in winter — with no page built to catch it.","Seasonal searchers are ready to rent today; a generic homepage makes them work for it.","One page, one machine, one quote form per season for {client} — starting with the {machine} at ${rate}/day.","Seasonal searches convert while the season lasts.","Free to try first",["Seasonal requests","counted per page"],["Quote conversion","page vs homepage"],["Pages live before season","never during"]],
  ["catalogue",17,"C","Fleet catalogue pages","catalogue2","Machines aren't listed individually online, so per-machine searches never find {client}.","Someone searching '{machine} rental {city}' should land on your machine, your rate, your button.","A page per machine — specs, rates, delivery, quote button — starting with your top twenty.","Per-machine Google traffic you currently hand to competitors.","Free to try first",["Machine pages live","top fleet first"],["Per-machine requests","ranked weekly"],["Search impressions","reported monthly"]],
  ["integration",18,"F","Integration glue","integration2","Tools don't talk: quote form here, texting there, accounting somewhere else — staff re-type everything.","Every manual hand-off is a delay and a chance to drop a rental.","{client}'s rental software, texting, CRM, reviews and accounting wired together, with the data cleaned as we go.","Staff hours back, and nothing falls through the cracks.","Free to try first",["Hand-offs automated","counted per week"],["Duplicate entries removed","in cleanup"],["Systems connected","on your accounts"]],
  ["dispatch",19,"F","Dispatch & availability board","dispatch2","Staff can't see at a glance what's out, what's due back, and who to call.","Counter answers slow down, double-bookings creep in, returns get forgotten.","A simple live board for {client}: out, due, available, call list — updated as machines move. Try returning one below.","Fewer mistakes, faster answers at the counter.","Free to try first",["Machines tracked live","out / due / in"],["Overdue returns flagged","same day"],["Counter answer time","seconds, not phone calls"]],
  ["gbp-monthly",20,"C","Monthly Google & review operation","monthly20","The Google profile and reviews are neglected month after month — no posts, no replies, stale photos.","Maps rewards yards that look alive; silence reads as closed.","Posts, Q&A, review replies and fresh photos handled monthly for {client}, with a counted report.","A steady Maps presence without touching it yourself.","Free to try first",["Posts & photos published","monthly, counted"],["Reviews replied to","every single one"],["Profile actions","reported monthly"]],
  ["ai-search",21,"C","AI-search visibility fix pack","aisearch2","Ask an AI assistant for equipment rental in {city} and {client} isn't mentioned.","More renters now ask AI first; invisible there means invisible, period.","An audit and fix of {client}'s entity, content and Google profile so AI search can find and cite the yard. No citation guarantee — honest work, reported clearly.","Early capture of a demand channel competitors ignore.","Free to try first",["AI answers checked","monthly, reported"],["Fixes shipped","entity, content, profile"],["Citations gained","counted, never promised"]],
  ["reactivation",22,"C","Past-renter reactivation","react22","A list of past renters sits unused while {client} pays to find strangers.","People who already rented from you are the cheapest bookings you'll ever make.","A seasonal email and SMS campaign to {client}'s past renters — your {machine}, your rate, one tap to request again.","Idle machines booked by people who already trust you.","Free to try first",["Past renters contacted","cleaned list first"],["Replies & requests","counted per send"],["Repeat bookings","reported honestly"]],
  ["overdue-invoices",23,"F","Overdue-invoice follow-up","overdue23","Late payments chased by hand, awkwardly, or not at all.","Cash sitting in overdue invoices is a machine you can't buy.","Polite automated reminders from {client}'s invoice export, escalating gently, with disputes handed straight to a human.","Cash collected faster, staff spared the chase.","Free to try first",["Reminders sent on time","every invoice"],["Invoices paid after reminder","counted weekly"],["Disputes handed to you","never automated"]],
  ["fraud-proof",24,"F","Fraud-proof checkout setup","fraud2","Weak ID, deposit and insurance checks before machines leave the yard.","One stolen machine erases a season of margin, and recovery is rare.","ID verification, e-sign, card hold and insurance intake configured for {client} — we never touch or store ID documents ourselves.","Fewer bad rentals, and a paper trail if the worst happens.","Free to try first",["Checkouts verified","ID + hold + papers"],["Releases blocked","when papers fail"],["Setup on your accounts","you own it all"]],
  ["damage-proof",25,"F","Damage-proof handover","damage2","Damage disputes on return settled by argument, because there's no photo record.","Every dispute costs money, time, or a customer — usually two of the three.","A photo-inspection flow at handover and return for {client}, producing a claim pack with timestamped evidence.","Disputes settled with photos, not opinions.","Free to try first",["Handovers photographed","out and back"],["Claim packs generated","with evidence"],["Disputes resolved faster","tracked per case"]],
  ["utilisation",26,"F","Fleet utilisation audit","util2","Machines sit idle while capital is tied up in iron that rarely rents.","An idle machine still costs insurance, space and upkeep every month.","An idle / promote / sell analysis from {client}'s own rental data — which machines earn, which to push, which to move on. Not dynamic pricing, just clarity.","Capital freed and the right machines promoted.","Free to try first",["Machines analysed","from your data"],["Idle units flagged","with options"],["Promote list delivered","season by season"]],
  ["used-equipment",27,"C","Used-equipment sale pack","used2","Old machines listed for sale with poor photos and thin descriptions sit unsold.","A weak listing discounts the machine before anyone calls.","Photos, walkaround video and listing copy per machine for {client}, posted where buyers actually look.","Machines sell faster, at a better price.","Free to try first",["Listings upgraded","photo + video + copy"],["Inquiries per machine","counted weekly"],["Days to sale","tracked honestly"]],
  ["crm",28,"F","Rental CRM — quote pipeline board","crm2","Quotes live in an inbox or notebook; follow-ups and repeat contractors aren't tracked anywhere.","Quotes fall through, and your best contractors are invisible as accounts.","One board for {client}: inquiry, quote sent, follow-up due, booked, returned, review asked — with contractor history. Drag a card below.","No quote falls through; you see the whole pipeline at a glance.","Free to try first",["Quotes tracked","none lost in inbox"],["Follow-ups due","flagged daily"],["Contractor history","per account"]],
  ["operations",29,"F","Rental operations platform (ERP-lite)","ops2","Fleet, orders, dispatch, maintenance and invoices disconnected across spreadsheets and memory.","At multi-location scale, spreadsheet chaos starts costing real rentals.","Fleet inventory, order and dispatch board, maintenance reminders and invoice status in one place, wired to {client}'s quote desk and CRM. Offered after pilot proof — and if existing rental software fits you better, we'll set that up instead.","One source of truth; availability answered in seconds.","Free to try first",["Fleet & orders unified","one board"],["Maintenance flagged","before breakdown"],["Invoice status live","no spreadsheet hunt"]],
  ["documents",30,"F","Document intake automation","docs2","Staff manually chase and read insurance certificates, IDs and signed contracts before release.","Paperwork delays dispatch and weak checks invite fraud.","An upload link in {client}'s quote flow: documents are read automatically, expiry and name extracted, problems flagged, a human approves. ID documents are never stored by us.","Faster checkout, no release without papers.","Free to try first",["Documents read automatically","COI, ID, contract"],["Expired papers flagged","before release"],["Approvals by your team","always human"]]
  ];
  var FLEET=[
   {name:"{machine}",rate:"{rate}",img:"/images/img-78af45cd2927.webp",spec:"Your top machine — dig depth, bucket and delivery set up first.",tag:"Top machine"},
   {name:"Skid steer loader",rate:285,img:"/images/img-ef3a5de36b0f.webp",spec:"1,750 lb operating capacity · bucket + forks included.",tag:"Earthmoving"},
   {name:"Telehandler 5K",rate:425,img:"/images/img-289939f87a11.webp",spec:"5,000 lb lift · 19 ft reach · foam-filled tires.",tag:"Material handling"},
   {name:"Scissor lift 26 ft",rate:195,img:"/images/img-47def10025c0.webp",spec:"Electric slab lift · indoor/outdoor rated.",tag:"Access"},
   {name:"Plate compactor",rate:95,img:"/images/img-ca127094bb3f.webp",spec:"Reversible plate · trench and slab work.",tag:"Compaction"},
   {name:"Dump trailer 14 ft",rate:150,img:"/images/img-a08fcbc3b10a.webp",spec:"10K GVWR · tarp kit · ramps included.",tag:"Hauling"},
   {name:"Generator 20 kW",rate:240,img:"/images/img-f596196ea1bd.webp",spec:"Towable diesel · distribution box included.",tag:"Power"}
  ];

  /* ============ personalization state ============ */
  var P={client:"Meridian Equipment Rental",city:"Austin",country:"USA",phone:"(512) 555-0148",place:"Industrial Parkway",machine:"Kubota U35",rate:315,gap:"missed-calls",currency:"$"};
  (function(){
    var q=new URLSearchParams(location.search);
    ["client","city","country","phone","place","machine","gap","currency"].forEach(function(k){if(q.get(k))P[k]=q.get(k);});
    if(q.get("rate")&&!isNaN(+q.get("rate")))P.rate=+q.get("rate");
    if(["$","£","€","CA$","A$","NZ$","S$"].indexOf(P.currency)<0)P.currency="$";
  })();
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function fill(t){return esc(t).replace(/\{client\}/g,esc(P.client)).replace(/\{city\}/g,esc(P.city))
    .replace(/\{country\}/g,esc(P.country)).replace(/\{phone\}/g,esc(P.phone)).replace(/\{place\}/g,esc(P.place))
    .replace(/\{machine\}/g,esc(P.machine)).replace(/\{rate\}/g,esc(P.rate));}
  function svc(slug){for(var i=0;i<S.length;i++)if(S[i][0]===slug)return S[i];return S[9];}
  function money(n){return esc(P.currency)+Math.round(n).toLocaleString("en-US");}
  var toastT;
  function toast(msg){var t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");
    clearTimeout(toastT);toastT=setTimeout(function(){t.classList.remove("show");},3400);}
  function fleet(){return FLEET.map(function(f){return{name:f.name==="{machine}"?P.machine:f.name,rate:f.rate==="{rate}"?P.rate:f.rate,img:f.img,spec:f.spec,tag:f.tag};});}

  /* ============ demo renderers ============ */
  var DEMOS={};
  function stageHead(title,tag){return '<div class="stage-head"><h3>'+title+'</h3><span>'+tag+'</span></div>';}

  DEMOS.quote=function(el){
    var fl=fleet();
    el.innerHTML=stageHead("The 60-second quote desk","Try it — it works")+
    '<div class="demo-grid"><div>'+
    '<div class="field"><label>Machine</label><select class="q-machine">'+fl.map(function(f,i){return '<option value="'+i+'">'+esc(f.name)+" — "+money(f.rate)+"/day</option>";}).join("")+'</select></div>'+
    '<div class="field"><label>How many days?</label><div class="seg q-days">'+[1,2,3,7].map(function(d,i){return '<button type="button" data-d="'+d+'" class="'+(i===1?"on":"")+'">'+d+(d===1?" day":" days")+'</button>';}).join("")+'</div></div>'+
    '<div class="field"><label>Delivery</label><div class="seg q-del"><button type="button" data-v="95" class="on">Deliver to my site · $95</button><button type="button" data-v="0">I\'ll pick up</button></div></div>'+
    '<div class="field"><label>Your name</label><input class="q-name" type="text" placeholder="e.g. Marcus from Hartman Builders"></div>'+
    '<div class="est"><span style="font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--sand);font-weight:700">Estimate</span><br><b class="q-total"></b><p class="q-break"></p></div>'+
    '<button class="btn dark q-send" type="button">Request this quote</button>'+
    '</div><div><div class="phone"><div class="phone-scr"><div class="phone-top"><b>'+esc(P.client)+'</b><p>Text message · '+esc(P.phone)+'</p></div><div class="thread q-thread"><div class="bub them">Hi, this is '+esc(P.client)+' in '+esc(P.city)+'. Request a quote and we\'ll confirm availability fast — no waiting on hold.<small>Automated · replies monitored by our team</small></div></div></div></div>'+
    '<div class="owner-note q-owner" style="display:none"></div></div></div>';
    var days=2,del=95;
    function calc(){var f=fl[+el.querySelector(".q-machine").value];var rent=f.rate*days;
      var disc=days>=7?rent*0.15:0;var total=rent-disc+del;
      el.querySelector(".q-total").textContent=money(total);
      el.querySelector(".q-break").textContent=f.name+" · "+days+(days===1?" day":" days")+" × "+money(f.rate)+(disc?" · weekly rate −15%":"")+(del?" · delivery "+money(del):" · yard pickup")+". Final quote confirmed by our team — availability is never promised by a form.";
      return{f:f,total:total};}
    el.querySelector(".q-machine").addEventListener("change",calc);
    el.querySelectorAll(".q-days button").forEach(function(b){b.addEventListener("click",function(){
      el.querySelectorAll(".q-days button").forEach(function(x){x.classList.remove("on");});b.classList.add("on");days=+b.dataset.d;calc();});});
    el.querySelectorAll(".q-del button").forEach(function(b){b.addEventListener("click",function(){
      el.querySelectorAll(".q-del button").forEach(function(x){x.classList.remove("on");});b.classList.add("on");del=+b.dataset.v;calc();});});
    calc();
    el.querySelector(".q-send").addEventListener("click",function(){
      var c=calc(),name=el.querySelector(".q-name").value.trim()||"Marcus";
      var th=el.querySelector(".q-thread");
      th.insertAdjacentHTML("beforeend",'<div class="bub me">Hi, I\'m '+esc(name)+'. Can I get the '+esc(c.f.name)+" for "+days+(days===1?" day":" days")+(del?", delivered to my site":"")+'?</div>');
      setTimeout(function(){th.insertAdjacentHTML("beforeend",'<div class="bub them">Thanks '+esc(name.split(" ")[0])+' — request received at '+esc(P.client)+'. Estimate '+money(c.total)+'. We\'re confirming availability and delivery now, and will text your firm quote shortly.<small>Sent automatically · under 60 seconds</small></div>');th.scrollTop=th.scrollHeight;},700);
      setTimeout(function(){var o=el.querySelector(".q-owner");o.style.display="block";
        o.innerHTML="<b>On the owner's phone, instantly:</b> New quote request — "+esc(c.f.name)+", "+days+" days, "+(del?"delivery":"pickup")+", estimate "+money(c.total)+", from "+esc(name)+". Follow-up scheduled day 1 / 3 / 7 if unanswered. Review ask scheduled after return.";},1300);
      toast("Quote request sent — watch the phone and the owner summary.");
    });
  };

  DEMOS.missed=function(el){
    el.innerHTML=stageHead("Missed-call text-back, live","Simulate the missed call")+
    '<div class="demo-grid"><div><p style="font-size:16px;line-height:1.7;color:#454a42;max-width:460px">It is 7:04am. A contractor on site calls <strong>'+esc(P.phone)+'</strong> about the '+esc(P.machine)+'. Your counter is loading a truck — the call rings out. Watch what happens instead of silence.</p>'+
    '<div style="margin-top:24px;display:flex;gap:12px;flex-wrap:wrap"><button class="btn dark m-call" type="button">Simulate missed call</button></div>'+
    '<div class="owner-note m-owner" style="display:none"></div></div>'+
    '<div class="phone"><div class="phone-scr"><div class="phone-top"><b>'+esc(P.client)+'</b><p>Text message · '+esc(P.phone)+'</p></div><div class="thread m-thread"><div class="bub them" style="align-self:center;background:none;color:var(--mut);font-size:12.5px;text-align:center">No messages yet today</div></div></div></div></div>';
    var done=false;
    el.querySelector(".m-call").addEventListener("click",function(){
      if(done){toast("Already simulated — that is exactly what your caller receives.");return;}done=true;
      var th=el.querySelector(".m-thread");th.innerHTML='<div class="bub them" style="align-self:center;background:#f6cfc4;color:#8c3520;font-weight:700">Missed call · '+esc(P.client)+' · 7:04am</div>';
      setTimeout(function(){th.insertAdjacentHTML("beforeend",'<div class="bub them">Sorry we missed your call — this is '+esc(P.client)+' in '+esc(P.city)+'. Tell us the machine and dates here, or tap for a 60-second quote: <button class="lk m-link" type="button">Get my quote</button><small>Sent automatically · 38 seconds after the missed call</small></div>');
        el.querySelector(".m-link").addEventListener("click",function(){
          th.insertAdjacentHTML("beforeend",'<div class="bub me">Need the '+esc(P.machine)+' tomorrow, 2 days, delivered.</div>');
          setTimeout(function(){th.insertAdjacentHTML("beforeend",'<div class="bub them">Got it — '+esc(P.machine)+', 2 days at '+money(P.rate)+'/day, delivery included in your quote. Confirming availability now; firm price by text shortly.</div>');},800);
        });},1100);
      setTimeout(function(){var o=el.querySelector(".m-owner");o.style.display="block";
        o.innerHTML="<b>Counted for the owner:</b> 1 missed call → texted in 38s → quote link opened. Every recovered call appears in the weekly counted report.";},1900);
    });
  };

  DEMOS.chat=function(el){
    el.innerHTML=stageHead("Ask it anything a renter would","Trained on "+esc(P.client))+
    '<div class="demo-grid"><div><p style="font-size:16px;line-height:1.7;color:#454a42">It knows the fleet, the rates and the delivery area. It collects machine, dates and address — then hands your team a summary. <strong>A human always confirms availability.</strong></p>'+
    '<div class="chips"><button type="button" data-q="How much is the '+esc(P.machine)+' per day?">Rate for the '+esc(P.machine)+'</button><button type="button" data-q="Do you deliver in '+esc(P.city)+'?" >Delivery in '+esc(P.city)+'</button><button type="button" data-q="I need it Friday for 3 days, delivered to my site">Start a quote</button></div>'+
    '<div class="owner-note c-owner" style="display:none"></div></div>'+
    '<div class="chatbox"><div class="chat-head"><b>'+esc(P.client)+' — quote assistant</b><span>● answering now</span></div><div class="chat-log c-log"><div class="bub them">Hi, welcome to '+esc(P.client)+' in '+esc(P.city)+'. What machine are you looking for, and when do you need it?</div></div>'+
    '<form class="chat-in c-form"><input type="text" placeholder="Type like a customer…" aria-label="Chat message"><button type="submit">Send</button></form></div></div>';
    var log=el.querySelector(".c-log"),step=0;
    function add(txt,me){log.insertAdjacentHTML("beforeend",'<div class="bub '+(me?"me":"them")+'">'+txt+"</div>");log.scrollTop=log.scrollHeight;}
    function reply(q){
      var s=q.toLowerCase();step++;
      setTimeout(function(){
        if(/how much|rate|price|cost|per day/.test(s))add("The "+esc(P.machine)+" is "+money(P.rate)+"/day, with a weekly rate if you keep it 7 days. Want me to start a quote — which dates?");
        else if(/deliver|delivery/.test(s))add("Yes — we deliver across "+esc(P.city)+" and nearby. Delivery is quoted by distance, typically $95 in town. What's the site address and start date?");
        else if(/friday|tomorrow|days|need it|quote|book|rent/.test(s)){add("Perfect — I've noted the "+esc(P.machine)+" with delivery. Our team confirms availability and texts your firm quote shortly. Anything else — attachments, fuel, weekend hours?");
          var o=el.querySelector(".c-owner");o.style.display="block";
          o.innerHTML="<b>Owner summary sent:</b> Quote intake via chat — "+esc(P.machine)+", dates + delivery captured, awaiting availability confirmation. Counted in this week's report.";}
        else if(/hour|open|close|sunday|saturday/.test(s))add("The yard team is in Mon–Sat, but quote requests are taken here 24/7 — I'll make sure yours is first in the morning queue.");
        else add("I can help with rates, delivery and starting a quote for machines like the "+esc(P.machine)+" ("+money(P.rate)+"/day). What do you need, and for when?");
      },650);
    }
    el.querySelector(".c-form").addEventListener("submit",function(e){e.preventDefault();
      var inp=el.querySelector(".c-form input"),v=inp.value.trim();if(!v)return;inp.value="";add(esc(v),true);reply(v);});
    el.querySelectorAll(".chips button").forEach(function(b){b.addEventListener("click",function(){add(esc(b.dataset.q),true);reply(b.dataset.q);});});
  };

  DEMOS.voice=function(el){
    var lines=[["Caller","Hey, do you have a mini excavator available tomorrow?"],
     ["Receptionist","Good evening, thanks for calling "+P.client+". We have the "+P.machine+" at "+money(P.rate)+" a day. How many days do you need it, and is that pickup or delivery?"],
     ["Caller","Two days, delivered to my site in "+P.city+"."],
     ["Receptionist","Noted. I'll pass this to the yard team tonight — they'll confirm availability and text your firm quote first thing. What's the best number for that text?"],
     ["Caller","This one. Thanks — nobody else answered."]];
    el.innerHTML=stageHead("The 9pm call, answered","Press play")+
    '<div class="demo-grid"><div><p style="font-size:16px;line-height:1.7;color:#454a42">After-hours and overflow calls answered in '+esc(P.client)+'\'s name. Machine, dates and address collected; availability never promised without your team.</p>'+
    '<div style="margin-top:22px"><button class="btn dark v-play" type="button">▶ Play the call</button></div>'+
    '<div class="owner-note v-owner" style="display:none"></div></div>'+
    '<div class="chatbox"><div class="chat-head"><b>Incoming call · 9:12pm</b><span class="v-state">● ringing</span></div><div class="chat-log v-log"><div class="bub them" style="align-self:center;background:none;color:var(--mut);font-size:13px">Transcript appears as the call plays</div></div></div></div>';
    var played=false;
    el.querySelector(".v-play").addEventListener("click",function(){
      if(played)return;played=true;var log=el.querySelector(".v-log");log.innerHTML="";
      el.querySelector(".v-state").textContent="● in call";
      lines.forEach(function(l,i){setTimeout(function(){
        log.insertAdjacentHTML("beforeend",'<div class="bub '+(l[0]==="Caller"?"me":"them")+'"><small style="margin:0 0 4px;font-weight:700;letter-spacing:.1em;text-transform:uppercase">'+l[0]+"</small>"+esc(l[1])+"</div>");
        log.scrollTop=log.scrollHeight;
        if(i===lines.length-1){el.querySelector(".v-state").textContent="● intake complete";
          var o=el.querySelector(".v-owner");o.style.display="block";
          o.innerHTML="<b>Owner summary, 9:13pm:</b> After-hours intake — "+esc(P.machine)+", 2 days, delivery in "+esc(P.city)+", callback number captured. Confirm availability in the morning queue.";}
      },900*(i+1));});
    });
  };

  DEMOS.beforeafter=function(el){
    el.innerHTML=stageHead("Before / after — drag the slider","Same yard, rebuilt")+
    '<div class="ba"><div class="layer"><div class="old-site"><span class="ba-tag" style="left:16px">Before</span><h5>'+esc(P.client)+' Equipment Rental LLC</h5><p>Welcome to our website. We rent equipment. Please call during business hours for pricing and availability. Serving the greater area since 2009.</p><p>Phone: '+esc(P.phone)+'<br>Fax: (512) 555-0149</p><p class="tiny">Best viewed on desktop · © 2016 · No online quotes</p></div></div>'+
    '<div class="layer ba-top" style="clip-path:inset(0 0 0 55%)"><div class="new-site"><img src="/images/img-64a7e836362c.webp" alt=""><span class="ba-tag" style="right:16px;left:auto">After</span><div class="ns-in"><h5>Beyond<br>the <span class="serif">phone call.</span></h5><p>'+esc(P.machine)+' · '+money(P.rate)+'/day · delivered across '+esc(P.city)+'.</p><span class="btn" style="pointer-events:none">60-second quote</span></div></div></div>'+
    '<input type="range" min="0" max="100" value="55" aria-label="Before after slider"></div>'+
    '<p style="margin-top:16px;font-size:14.5px;color:var(--mut);line-height:1.6">Fast on the phone in the renter\'s hand, quote flow built in, Google profile linked. Mobile quote requests counted from day one.</p>';
    var top=el.querySelector(".ba-top");
    el.querySelector("input[type=range]").addEventListener("input",function(){top.style.clipPath="inset(0 0 0 "+this.value+"%)";});
  };

  DEMOS.app=function(el){
    el.innerHTML=stageHead("The contractor app","Re-order in two taps")+
    '<div class="demo-grid"><div><p style="font-size:16px;line-height:1.7;color:#454a42">Installs from a link — no app store. Saved account, last rental one tap away, delivery request and invoices in the same place.</p>'+
    '<div class="owner-note" style="display:block"><b>Why it matters:</b> your repeat contractors stop phoning the counter for routine orders, and switching yards starts to feel like work.</div></div>'+
    '<div class="phone"><div class="phone-scr"><div class="phone-top"><b>'+esc(P.client)+'</b><p>Hartman Builders · account #1042</p></div>'+
    '<div class="thread a-body" style="background:#f7f2e7"></div>'+
    '<div style="display:flex;border-top:1px solid var(--line);background:#fff">'+["Re-order","Delivery","Invoices"].map(function(t,i){return '<button type="button" class="a-tab" data-t="'+i+'" style="flex:1;padding:15px 4px;background:none;border:0;font:700 12.5px Archivo;letter-spacing:.06em;cursor:pointer;color:'+(i===0?"var(--terra)":"var(--mut)")+'">'+t+"</button>";}).join("")+"</div></div></div></div>";
    var body=el.querySelector(".a-body");
    var views=[
     '<div style="background:#fff;border-radius:16px;padding:18px"><b style="font-size:17px">Last rental</b><p style="color:var(--mut);font-size:14px;margin:6px 0 14px">'+esc(P.machine)+' · 2 days · delivered · '+money(P.rate*2+95)+'</p><button class="btn dark a-reorder" type="button" style="width:100%;justify-content:center">Re-order the same</button></div><div style="background:#fff;border-radius:16px;padding:18px"><b>Also in your yard</b><p style="color:var(--mut);font-size:14px;margin-top:6px">Skid steer · telehandler · scissor lift — rates saved to your account.</p></div>',
     '<div style="background:#fff;border-radius:16px;padding:18px"><b style="font-size:17px">Delivery request</b><p style="color:var(--mut);font-size:14px;margin:6px 0 14px">Site: '+esc(P.place||'Your yard')+', '+esc(P.city)+'<br>Window: tomorrow 7–9am</p><button class="btn dark a-deliver" type="button" style="width:100%;justify-content:center">Request this slot</button></div>',
     '<div style="background:#fff;border-radius:16px;padding:18px"><b style="font-size:17px">Invoices</b><p style="color:var(--mut);font-size:14px;line-height:1.9;margin-top:8px">#2214 · '+esc(P.machine)+' · '+money(P.rate*2+95)+' · <span class="pill in">Paid</span><br>#2241 · Skid steer · $665 · <span class="pill wait">Due Fri</span></p></div>'];
    function show(i){body.innerHTML=views[i];
      var r=body.querySelector(".a-reorder");if(r)r.addEventListener("click",function(){r.textContent="✓ Requested — confirming availability";r.disabled=true;toast("Re-order sent to "+P.client+" — dispatch-ready.");});
      var d=body.querySelector(".a-deliver");if(d)d.addEventListener("click",function(){d.textContent="✓ Slot requested";d.disabled=true;toast("Delivery slot requested for tomorrow 7–9am.");});}
    show(0);
    el.querySelectorAll(".a-tab").forEach(function(b){b.addEventListener("click",function(){
      el.querySelectorAll(".a-tab").forEach(function(x){x.style.color="var(--mut)";});b.style.color="var(--terra)";show(+b.dataset.t);});});
  };

  DEMOS.crm=function(el){
    var cols=["Inquiry","Quote sent","Follow-up due","Booked"];
    var cards=[["Hartman Builders",P.machine+" · 2 days · delivery",0],["Rivera Concrete","Skid steer · 1 week",1],["Oakline Homes","Scissor lift · 3 days",1],["D. Whitfield","Dump trailer · weekend",2],["Summit Framing","Telehandler · 5 days",2],["Alvarez Landscaping","Plate compactor · 1 day",3]];
    el.innerHTML=stageHead("The quote pipeline board","Drag a card — or tap Advance")+
    '<div class="kanban">'+cols.map(function(c,i){return '<div class="kcol" data-col="'+i+'"><h5>'+c+'</h5><div class="kdrop"></div></div>';}).join("")+"</div>"+
    '<p style="margin-top:16px;font-size:14.5px;color:var(--mut);line-height:1.6">Every inquiry from the quote desk, chat and missed-call text-back lands here automatically. Follow-ups flag themselves due — nothing lives in an inbox anymore.</p>';
    function render(){
      el.querySelectorAll(".kdrop").forEach(function(d){d.innerHTML="";});
      cards.forEach(function(c,idx){
        var d=el.querySelector('.kcol[data-col="'+c[2]+'"] .kdrop');
        var card=document.createElement("div");card.className="kcard";card.draggable=true;card.dataset.idx=idx;
        card.innerHTML="<b>"+esc(c[0])+"</b><p>"+esc(c[1])+"</p>"+(c[2]<3?'<button type="button">Advance →</button>':"<p style='color:#2e5b33;font-weight:700'>Booked · review ask scheduled</p>");
        var btn=card.querySelector("button");
        if(btn)btn.addEventListener("click",function(){cards[idx][2]++;render();toast(c[0]+" moved to "+cols[cards[idx][2]]+".");});
        card.addEventListener("dragstart",function(e){e.dataTransfer.setData("text/plain",idx);});
        d.appendChild(card);
      });
    }
    el.querySelectorAll(".kcol").forEach(function(col){
      col.addEventListener("dragover",function(e){e.preventDefault();});
      col.addEventListener("drop",function(e){e.preventDefault();var idx=+e.dataTransfer.getData("text/plain");
        if(!isNaN(idx)){cards[idx][2]=+col.dataset.col;render();toast(cards[idx][0]+" moved to "+cols[cards[idx][2]]+".");}});
    });
    render();
  };

  DEMOS.dispatch=function(el){
    var rows=[[P.machine+" #12","Hartman Builders · site in "+P.city,"due","Due back today 4pm"],
     ["Skid steer #7","Rivera Concrete","out","Out · returns Thu"],
     ["Telehandler #3","Yard — row B","in","Available"],
     ["Scissor lift #9","Oakline Homes","due","Overdue · call list"],
     ["Dump trailer #5","Yard — row A","in","Available"]];
    el.innerHTML=stageHead("Dispatch board — "+esc(P.client),"Live availability")+
    '<div class="tbl-wrap"><table class="board"><thead><tr><th>Machine</th><th>Where / who</th><th>Status</th><th></th></tr></thead><tbody>'+
    rows.map(function(r,i){return "<tr><td><strong>"+esc(r[0])+"</strong></td><td>"+esc(r[1])+'</td><td><span class="pill '+r[2]+'">'+r[3]+"</span></td><td>"+(r[2]!=="in"?'<button type="button" class="mini-btn d-ret" data-i="'+i+'">Mark returned</button>':"")+"</td></tr>";}).join("")+
    "</tbody></table></div><p style='margin-top:16px;font-size:14.5px;color:var(--mut)'>The counter answers \"is it available?\" in seconds — and overdue returns flag themselves onto the call list.</p>";
    el.querySelectorAll(".d-ret").forEach(function(b){b.addEventListener("click",function(){
      var tr=b.closest("tr");tr.querySelector(".pill").className="pill in";tr.querySelector(".pill").textContent="Available · yard";
      tr.children[1].textContent="Yard — just returned, photo check done";b.remove();toast("Returned and available — board updated.");});});
  };

  DEMOS.review=function(el){
    el.innerHTML=stageHead("The review ask, at the right moment","Try the stars")+
    '<div class="demo-grid"><div><p style="font-size:16px;line-height:1.7;color:#454a42">The machine comes back, the renter is happy, and the ask goes out while the good experience is fresh — every return, no exceptions, no gating.</p>'+
    '<div style="margin-top:22px"><button class="btn dark r-send" type="button">Machine returned — send the ask</button></div>'+
    '<div class="owner-note r-owner" style="display:none"></div></div>'+
    '<div class="phone"><div class="phone-scr"><div class="phone-top"><b>'+esc(P.client)+'</b><p>Text message</p></div><div class="thread r-thread"><div class="bub them" style="align-self:center;background:none;color:var(--mut);font-size:12.5px;text-align:center">Waiting for the return…</div></div></div></div></div>';
    var sent=false;
    el.querySelector(".r-send").addEventListener("click",function(){
      if(sent)return;sent=true;var th=el.querySelector(".r-thread");
      th.innerHTML='<div class="bub them">Thanks for renting the '+esc(P.machine)+' from '+esc(P.client)+', Marcus. How did we do?<div class="stars" style="margin-top:8px">'+[1,2,3,4,5].map(function(n){return '<button type="button" data-n="'+n+'" aria-label="'+n+' stars">★</button>';}).join("")+"</div></div>";
      th.querySelectorAll(".stars button").forEach(function(b){b.addEventListener("click",function(){
        var n=+b.dataset.n;
        th.querySelectorAll(".stars button").forEach(function(x){x.classList.toggle("on",+x.dataset.n<=n);});
        setTimeout(function(){
          if(n>=4)th.insertAdjacentHTML("beforeend",'<div class="bub them">That means a lot. Would you mind posting that on Google? It helps other '+esc(P.city)+' contractors find us. <button class="lk" type="button" onclick="return false">Review '+esc(P.client)+'</button></div>');
          else th.insertAdjacentHTML("beforeend",'<div class="bub them">Sorry it wasn\'t perfect — tell us what happened and the owner will make it right personally.</div>');
          var o=el.querySelector(".r-owner");o.style.display="block";
          o.innerHTML="<b>Counted:</b> 1 ask sent → "+n+"-star response → "+(n>=4?"Google review link delivered":"private feedback routed to owner")+". Monthly report shows asks, responses and new reviews.";
        },500);
      });});
    });
  };

  function gbpMock(fixed){
    return '<div class="gbp"><img src="/images/img-64a7e836362c.webp" alt="Equipment yard"><div class="g-in"><h5>'+esc(P.client)+'</h5>'+
    '<div class="meta">'+(fixed?"★★★★★ 4.9 · 127 reviews":"★★★★☆ 4.1 · 23 reviews")+"<br>Equipment rental agency · "+(P.place?esc(P.place)+", ":"")+esc(P.city)+", "+esc(P.country)+"<br>"+
    (fixed?"Open · Closes 6pm · "+esc(P.machine)+" "+money(P.rate)+"/day · Delivery available":"Hours may differ · No services listed")+"</div>"+
    '<div class="acts"><span class="hot">Get a quote</span><span>Call '+esc(P.phone)+'</span><span>Directions</span></div>'+
    (fixed?'<div class="meta" style="margin-top:14px">Services: excavator rental · skid steer rental · lift rental · delivery<br>Latest post: "'+esc(P.machine)+' ready this week — 60-second quote."</div>':"")+
    "</div></div>";
  }
  DEMOS.gbp=function(el){
    el.innerHTML=stageHead("Your Google profile, fixed","Toggle before / after")+
    '<div class="seg" style="margin-bottom:22px"><button type="button" class="g-b">Before</button><button type="button" class="g-a on">After</button></div><div class="g-slot">'+gbpMock(true)+"</div>"+
    '<p style="margin-top:16px;font-size:14.5px;color:var(--mut);max-width:560px;line-height:1.6">Categories, services, photos, Q&A and posts — complete, with the quote button where Maps searchers actually tap.</p>';
    var slot=el.querySelector(".g-slot");
    el.querySelector(".g-b").addEventListener("click",function(){slot.innerHTML=gbpMock(false);
      el.querySelector(".g-b").classList.add("on");el.querySelector(".g-a").classList.remove("on");});
    el.querySelector(".g-a").addEventListener("click",function(){slot.innerHTML=gbpMock(true);
      el.querySelector(".g-a").classList.add("on");el.querySelector(".g-b").classList.remove("on");});
  };

  DEMOS.catalogue=function(el){
    var fl=fleet();
    el.innerHTML=stageHead("Every machine, its own page","Tap Request on any machine")+
    '<div class="fleet-grid">'+fl.map(function(f,i){
      return '<div class="machine"><img src="'+f.img+'" alt="'+esc(f.name)+'"><div class="m-in"><span class="pill wait">'+esc(f.tag)+'</span><h5 style="margin-top:10px">'+esc(f.name)+'</h5><p>'+esc(f.spec)+'</p><p><span class="rate">'+money(f.rate)+'/day</span> · weekly rate available</p><button type="button" class="mini-btn cat-req" data-i="'+i+'">Request quote</button></div></div>';
    }).join("")+"</div>"+
    '<div class="owner-note cat-note" style="display:none"></div>';
    el.querySelectorAll(".cat-req").forEach(function(b){b.addEventListener("click",function(){
      var f=fl[+b.dataset.i];var n=el.querySelector(".cat-note");n.style.display="block";
      n.innerHTML="<b>"+esc(f.name)+"</b> — "+money(f.rate)+"/day. This button opens the 60-second quote desk with the machine pre-filled, and the request is counted against this machine's page.";
      n.scrollIntoView({behavior:"smooth",block:"nearest"});});});
  };

  DEMOS.website=function(el){
    el.innerHTML=stageHead("Your complete website — already built","Scroll inside it")+
    '<div class="browser"><div class="browser-bar"><i></i><i></i><i></i><span>'+esc(P.client.toLowerCase().replace(/[^a-z0-9]+/g,""))+'.com — equipment rental in '+esc(P.city)+'</span></div>'+
    '<div style="max-height:560px;overflow-y:auto"><div class="new-site" style="position:relative;min-height:340px"><img src="/images/img-64a7e836362c.webp" alt=""><div class="ns-in"><div style="font-size:12px;letter-spacing:.22em;text-transform:uppercase;font-weight:700;margin-bottom:14px">'+esc(P.client)+' · '+esc(P.city)+'</div><h5>Beyond<br>the <span class="serif">phone call.</span></h5><p>'+esc(P.machine)+' · '+money(P.rate)+'/day · delivered across '+esc(P.city)+', '+esc(P.country)+'.</p><span class="btn">60-second quote</span> <span class="btn ghost">Call '+esc(P.phone)+'</span></div></div>'+
    '<div style="padding:26px"><h4 style="font-size:24px;font-weight:850;margin-bottom:16px">Top machines</h4><div class="fleet-grid">'+fleet().slice(0,3).map(function(f){
      return '<div class="machine"><img src="'+f.img+'" alt="'+esc(f.name)+'"><div class="m-in"><h5>'+esc(f.name)+'</h5><p>'+esc(f.spec)+'</p><p><span class="rate">'+money(f.rate)+'/day</span></p></div></div>';}).join("")+
    '</div><p style="margin-top:20px;color:var(--mut);font-size:14.5px;line-height:1.65">Quote desk, missed-call text-back and review asks wired in from day one. Google profile linked. Every request counted weekly.</p></div></div></div>';
  };

  DEMOS.seasonal=function(el){
    el.innerHTML=stageHead("One season, one machine, one form","Landing page preview")+
    '<div class="browser"><div class="browser-bar"><i></i><i></i><i></i><span>'+esc(P.machine.toLowerCase().replace(/[^a-z0-9]+/g,"-"))+'-rental-'+esc(P.city.toLowerCase().replace(/[^a-z0-9]+/g,"-"))+'</span></div>'+
    '<div class="new-site" style="position:relative;min-height:360px"><img src="/images/img-78af45cd2927.webp" alt=""><div class="ns-in"><div class="kicker" style="color:var(--sand)">'+esc(P.city)+' · this season</div><h5 style="margin-top:12px">'+esc(P.machine)+'<br><span class="serif">ready this week.</span></h5><p>'+money(P.rate)+'/day · delivery across '+esc(P.city)+' · quote in 60 seconds, confirmed by a human.</p><span class="btn">Request my quote</span></div></div></div>'+
    '<p style="margin-top:16px;font-size:14.5px;color:var(--mut);line-height:1.6">Built before the season starts, one page per seasonal machine. Requests counted per page, so you see exactly what the season brought.</p>';
  };

  function timelineDemo(el,title,items,btnLabel){
    el.innerHTML=stageHead(title,"Run the sequence")+
    '<div class="demo-grid"><div class="tl">'+items.map(function(it){
      return '<div class="tl-item"><b>'+it[0]+'</b><h5>'+it[1]+'</h5><p>'+it[2]+'</p></div>';}).join("")+"</div>"+
    '<div><button class="btn dark tl-run" type="button">'+btnLabel+'</button><div class="owner-note tl-note" style="display:none"></div></div></div>';
    var ran=false;
    el.querySelector(".tl-run").addEventListener("click",function(){
      if(ran)return;ran=true;
      el.querySelectorAll(".tl-item").forEach(function(it,i){setTimeout(function(){it.classList.add("on");},650*i);});
      setTimeout(function(){var n=el.querySelector(".tl-note");n.style.display="block";
        n.innerHTML="<b>Counted, not claimed:</b> every step above is logged on your accounts and reported weekly — sent, opened, replied, closed.";},650*items.length+200);
    });
  }
  DEMOS.timeline3=function(el){timelineDemo(el,"Quote to review, one system",[
   ["Minute 0","Missed call → text-back","Caller to "+esc(P.phone)+" gets a quote link within 60 seconds."],
   ["Minute 1","Quote acknowledged","Request for the "+esc(P.machine)+" confirmed by text, estimate included."],
   ["Day 1 / 3 / 7","Follow-up, politely","Unanswered quotes chased automatically; stops on reply."],
   ["Return day","Review ask","Happy renter asked for a Google review while it's fresh."]],"Run the whole journey");};
  DEMOS.timeline9=function(el){timelineDemo(el,"Quote follow-up that never forgets",[
   ["Day 0","Quote sent",""+esc(P.machine)+", 2 days, "+money(P.rate*2+95)+" with delivery — logged on the pipeline board."],
   ["Day 1","Gentle nudge","\"Hi Marcus, still need the "+esc(P.machine)+" this week? We can hold Thursday delivery.\""],
   ["Day 3","Useful, not pushy","Delivery windows and a one-tap confirm link."],
   ["Day 7","Last call, gracefully","\"Closing this quote Friday — reply YES and we'll keep your slot.\""]],"Run the follow-ups");};
  DEMOS.timeline22=function(el){timelineDemo(el,"Past renters, reactivated",[
   ["Week 0","List cleaned","Past renters of "+esc(P.client)+" de-duplicated; opt-outs honored."],
   ["Send 1","Seasonal offer","\"The "+esc(P.machine)+" you rented last spring is "+money(P.rate)+"/day this month — want it again?\""],
   ["Send 2","One reminder","To non-openers only, different angle: weekend availability."],
   ["Report","Honest numbers","Contacted, replied, re-booked — counted and reported."]],"Run the campaign");};
  DEMOS.timeline23=function(el){timelineDemo(el,"Overdue invoices, chased politely",[
   ["Due date","Friendly heads-up","Invoice and payment link, before it's late."],
   ["+7 days","Polite reminder","\"Just flagging invoice #2241 — pay online here, or reply if something's off.\""],
   ["+21 days","Firmer, still human","Owner notified; a person takes over from here."],
   ["Any reply","Dispute → human","Automation stops instantly; your team handles it."]],"Run the reminders");};

  DEMOS.video=function(el){
    var shots=[["/images/img-78af45cd2927.webp",P.machine+" — walkaround: controls, bucket, tracks"],["/images/img-64a7e836362c.webp",P.client+" yard — fleet ready at opening"],["/images/img-ef3a5de36b0f.webp","Skid steer — attachment change in 40 seconds"]];
    el.innerHTML=stageHead("Equipment video, edited to sell the rental","Press play")+
    '<div style="position:relative;border-radius:18px;overflow:hidden;background:#101613;aspect-ratio:16/9;max-height:520px">'+
    '<img class="v-img" src="'+shots[0][0]+'" alt="" style="width:100%;height:100%;object-fit:cover;opacity:.92;transition:opacity .8s">'+
    '<div style="position:absolute;inset:auto 0 0 0;padding:26px;background:linear-gradient(transparent,rgba(10,16,12,.85));color:#f2ecdf"><b class="v-cap" style="font-size:clamp(17px,2.4vw,24px)">'+esc(shots[0][1])+'</b><div style="height:4px;background:rgba(242,236,223,.3);border-radius:99px;margin-top:14px"><div class="v-bar" style="height:100%;width:0;background:var(--terra);border-radius:99px;transition:width .4s linear"></div></div></div>'+
    '<button type="button" class="btn v-play2" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)">▶ Play</button></div>'+
    '<p style="margin-top:16px;font-size:14.5px;color:var(--mut);line-height:1.6">Your phone footage, edited with captions and your rates — for the website, Google profile and socials. Views and quote clicks counted per clip.</p>';
    var playing=false;
    el.querySelector(".v-play2").addEventListener("click",function(){
      if(playing)return;playing=true;this.style.display="none";
      var img=el.querySelector(".v-img"),cap=el.querySelector(".v-cap"),bar=el.querySelector(".v-bar"),i=0;
      function shot(){img.style.opacity=0;setTimeout(function(){img.src=shots[i][0];cap.textContent=shots[i][1];img.style.opacity=.92;},350);
        bar.style.width=((i+1)/shots.length*100)+"%";i++;
        if(i<shots.length)setTimeout(shot,2600);else setTimeout(function(){toast("That's the edit style — your machines, your rates, captioned.");},2600);}
      shot();
    });
  };

  DEMOS.used=function(el){
    el.innerHTML=stageHead("Used equipment, listed to sell","Listing preview")+
    '<div class="demo-grid"><div class="machine"><img src="/images/img-289939f87a11.webp" alt="Used telehandler for sale"><div class="m-in"><span class="pill due">For sale · ex-rental</span><h5 style="margin-top:10px">Telehandler 5K — 2019</h5><p>4,120 hrs · foam-filled tires · full service records from '+esc(P.client)+' · walkaround video included · delivery available in '+esc(P.country)+'.</p><p><span class="rate">$38,500</span> · financing guidance on request</p></div></div>'+
    '<div><div class="field"><label>Buyer name</label><input type="text" placeholder="e.g. Dana from Summit Framing"></div><div class="field"><label>Message</label><textarea rows="3" placeholder="Is the telehandler still available? Can I see it Saturday?"></textarea></div><button class="btn dark u-send" type="button">Send inquiry</button><div class="owner-note u-note" style="display:none"></div></div></div>';
    el.querySelector(".u-send").addEventListener("click",function(){
      var n=el.querySelector(".u-note");n.style.display="block";
      n.innerHTML="<b>Inquiry delivered to "+esc(P.client)+"</b> with the listing attached. Inquiries counted per machine, days-to-sale tracked honestly.";});
  };

  DEMOS.ops=function(el){
    el.innerHTML=stageHead("Operations platform — ERP-lite","One source of truth")+
    '<div class="counted" style="background:var(--line);border-color:var(--line);margin:0 0 22px">'+
    [["42","machines tracked"],["11","out on rent today"],["3","maintenance due this week"]].map(function(c){
      return '<div style="background:var(--pine)"><b>'+c[0]+'</b><p>'+c[1]+'</p></div>';}).join("")+"</div>"+
    '<div class="tbl-wrap"><table class="board"><thead><tr><th>Machine</th><th>Order</th><th>Maintenance</th><th>Invoice</th></tr></thead><tbody>'+
    [[P.machine+" #12","Hartman · due back today","Service in 38 hrs","Paid"], ["Skid steer #7","Rivera · returns Thu","OK","Sent"],["Telehandler #3","Available","Inspection Fri","—"],["Scissor lift #9","Oakline · overdue","OK","Overdue · reminded"]].map(function(r){
      return "<tr><td><strong>"+esc(r[0])+"</strong></td><td>"+esc(r[1])+"</td><td>"+esc(r[2])+"</td><td>"+esc(r[3])+"</td></tr>";}).join("")+
    '</tbody></table></div><p style="margin-top:16px;font-size:14.5px;color:var(--mut);line-height:1.6">Offered after pilot proof. If existing rental software fits '+esc(P.client)+' better, we set that up and wire everything around it instead.</p>';
  };

  DEMOS.integration=function(el){
    el.innerHTML=stageHead("Your tools, finally talking","Wired on your accounts")+
    '<div class="diagram"><div class="node">Quote desk<small>website + chat</small></div><span class="wire">→</span><div class="node core">'+esc(P.client)+' hub<small>one pipeline</small></div><span class="wire">→</span><div class="node">Texting<small>missed-call + follow-up</small></div></div>'+
    '<div class="diagram"><div class="node">Rental software<small>fleet + orders</small></div><span class="wire">↔</span><div class="node core">CRM board<small>quotes + contractors</small></div><span class="wire">↔</span><div class="node">Accounting<small>invoices + reminders</small></div></div>'+
    '<p style="margin-top:14px;font-size:14.5px;color:var(--mut);line-height:1.65;text-align:center;max-width:620px;margin-left:auto;margin-right:auto">No re-typing between systems. A quote request becomes a pipeline card, a text thread and — when booked — an invoice, automatically.</p>';
  };

  function checkDemo(el,title,steps,btnLabel,doneMsg){
    el.innerHTML=stageHead(title,"Run the check")+
    '<div class="demo-grid"><div>'+steps.map(function(s){
      return '<div class="check-step"><div class="ck">✓</div><div><h5>'+s[0]+'</h5><p>'+s[1]+'</p></div></div>';}).join("")+"</div>"+
    '<div><button class="btn dark ck-run" type="button">'+btnLabel+'</button><div class="owner-note ck-note" style="display:none"></div></div></div>';
    var ran=false;
    el.querySelector(".ck-run").addEventListener("click",function(){
      if(ran)return;ran=true;
      el.querySelectorAll(".check-step").forEach(function(s,i){setTimeout(function(){s.classList.add("done");},600*(i+1));});
      setTimeout(function(){var n=el.querySelector(".ck-note");n.style.display="block";n.innerHTML=doneMsg;},600*steps.length+300);
    });
  }
  DEMOS.fraud=function(el){checkDemo(el,"Fraud-proof checkout",[
   ["ID verified","Renter identity checked by a verification provider — we never touch or store ID documents."],
   ["E-signed agreement","Rental terms signed digitally before release, stored with the order."],
   ["Card hold placed","Security hold authorized, released on clean return."],
   ["Insurance on file","COI read automatically; expiry flagged before dispatch."]],
   "Run a checkout","<b>Machine released safely.</b> Every checkout counted; blocked releases reported with the reason.");};
  DEMOS.docs=function(el){checkDemo(el,"Document intake — read automatically",[
   ["Upload link sent","In the quote flow, before the "+esc(P.machine)+" is dispatched."],
   ["COI received & read","Insurer, policy and expiry extracted automatically."],
   ["Expiry flagged","Certificate expires in 12 days — renewal requested from the renter automatically."],
   ["Human approves","Your team sees the summary and approves release. Always human."]],
   "Process the documents","<b>Paperwork done in minutes, not phone calls.</b> Documents read, flags raised and approvals counted weekly.");};

  DEMOS.damage=function(el){
    el.innerHTML=stageHead("Damage-proof handover","Photo evidence, both ways")+
    '<div class="demo-grid"><div style="position:relative;border-radius:16px;overflow:hidden"><img class="dmg-img" src="/images/img-78af45cd2927.webp" alt="'+esc(P.machine)+' inspection photo" style="width:100%;aspect-ratio:4/3;object-fit:cover">'+
    '<span class="ba-tag dmg-tag" style="left:14px">Handover · Tue 8:02am</span>'+
    '<span style="position:absolute;left:34%;top:52%;width:26px;height:26px;border-radius:50%;background:var(--terra);color:#fff;display:grid;place-items:center;font-weight:800;font-size:13px;border:2px solid #fff">1</span>'+
    '<span style="position:absolute;left:68%;top:30%;width:26px;height:26px;border-radius:50%;background:var(--terra);color:#fff;display:grid;place-items:center;font-weight:800;font-size:13px;border:2px solid #fff">2</span></div>'+
    '<div><div class="seg" style="margin-bottom:18px"><button type="button" class="dmg-out on">Handover photos</button><button type="button" class="dmg-in">Return photos</button></div>'+
    '<p class="dmg-txt" style="font-size:15.5px;line-height:1.7;color:#454a42">Timestamped photos of the '+esc(P.machine)+' at handover: ① bucket edge, ② cab glass — both clean, signed by the renter on the spot.</p>'+
    '<div class="owner-note" style="display:block"><b>Dispute?</b> The claim pack generates itself — before/after photos, timestamps, signatures. Settled with evidence.</div></div></div>';
    var tag=el.querySelector(".dmg-tag"),txt=el.querySelector(".dmg-txt");
    el.querySelector(".dmg-out").addEventListener("click",function(){this.classList.add("on");el.querySelector(".dmg-in").classList.remove("on");
      tag.textContent="Handover · Tue 8:02am";txt.textContent="Timestamped photos of the "+P.machine+" at handover: ① bucket edge, ② cab glass — both clean, signed by the renter on the spot.";});
    el.querySelector(".dmg-in").addEventListener("click",function(){this.classList.add("on");el.querySelector(".dmg-out").classList.remove("on");
      tag.textContent="Return · Thu 3:47pm";txt.textContent="Same angles at return. ① bucket edge unchanged, ② new scratch on cab glass — flagged against the handover photo, claim pack ready.";});
  };

  DEMOS.utilisation=function(el){
    var rows=[[P.machine,82,"Promote — your earner"],["Skid steer",64,"Healthy"],["Telehandler",47,"Push to framers"],["Scissor lift",31,"Seasonal push"],["Generator 20 kW",18,"Idle — sell or bundle"],["Plate compactor",55,"Healthy"]];
    el.innerHTML=stageHead("Fleet utilisation — from your own data","Last 90 days, illustrative")+
    '<div class="bars">'+rows.map(function(r){
      return '<div class="bar-row"><span><strong>'+esc(r[0])+'</strong></span><div class="bar"><i data-w="'+r[1]+'" class="'+(r[1]<35?"low":"")+'"></i></div><span>'+r[1]+'% · '+r[2]+'</span></div>';}).join("")+"</div>"+
    '<p style="margin-top:18px;font-size:14.5px;color:var(--mut);line-height:1.65">Which machines earn, which to promote, which to move on — from '+esc(P.client)+'\'s rental history, not guesswork. Explicitly not dynamic pricing.</p>';
    setTimeout(function(){el.querySelectorAll(".bar i").forEach(function(b){b.style.width=b.dataset.w+"%";});},150);
  };

  DEMOS.aisearch=function(el){
    el.innerHTML=stageHead("What AI search says about "+esc(P.city),"Before / after the fix")+
    '<div class="seg" style="margin-bottom:22px"><button type="button" class="ai-b">Today</button><button type="button" class="ai-a on">After the fix pack</button></div>'+
    '<div class="chatbox"><div class="chat-head"><b>AI assistant</b><span>● answering</span></div><div class="chat-log ai-log"></div></div>'+
    '<p style="margin-top:16px;font-size:14.5px;color:var(--mut);line-height:1.65">Entity, content and Google profile fixed so AI can find and cite '+esc(P.client)+'. Checked monthly and reported — citations counted, never guaranteed.</p>';
    var log=el.querySelector(".ai-log");
    function show(after){
      log.innerHTML='<div class="bub me">Where can I rent a mini excavator in '+esc(P.city)+' this week?</div>'+
      (after?'<div class="bub them">In '+esc(P.city)+', <strong>'+esc(P.client)+'</strong> lists the '+esc(P.machine)+' at '+money(P.rate)+'/day with delivery and a 60-second online quote. They\'re rated 4.9 across 127 reviews. Want me to open their quote page?</div>'
            :'<div class="bub them">A few national chains serve '+esc(P.city)+' — here are the nearest locations and their phone numbers…</div><div class="bub them" style="background:#f6cfc4;color:#8c3520"><strong>'+esc(P.client)+' is not mentioned.</strong> The AI cannot verify the yard, its machines or its rates.</div>');
    }
    show(true);
    el.querySelector(".ai-b").addEventListener("click",function(){show(false);this.classList.add("on");el.querySelector(".ai-a").classList.remove("on");});
    el.querySelector(".ai-a").addEventListener("click",function(){show(true);this.classList.add("on");el.querySelector(".ai-b").classList.remove("on");});
  };


  /* ============ functional layer: every system operable, shared state ============ */
  var STATE={quotes:[],bookings:[],reviews:0,recovered:0};
  function addQuote(source,name,machine,detail){
    STATE.quotes.push({source:source,name:name||"Marcus · Hartman Builders",machine:machine||P.machine,detail:detail||"2 days · delivery",col:0});
    return STATE.quotes.length;
  }
  function counters(items){return '<div class="fx-counters">'+items.map(function(c){
    return '<div><b class="fx-c-'+c[2]+'">'+c[0]+'</b><p>'+c[1]+'</p></div>';}).join("")+"</div>";}
  function setCount(el,key,val){var n=el.querySelector(".fx-c-"+key);if(n)n.textContent=val;}
  function showNote(el,sel,html){var n=el.querySelector(sel);if(n){n.style.display="block";n.innerHTML=html;}return n;}
  function segBind(el,sel,cb){el.querySelectorAll(sel+" button").forEach(function(b){
    b.addEventListener("click",function(){
      el.querySelectorAll(sel+" button").forEach(function(x){x.classList.remove("on");});
      b.classList.add("on");cb(b);});});}
  function later(fn,ms){return setTimeout(fn,ms);}

  /* 1 — Website: live mini yard site, fleet click -> quote -> owner ping */
  DEMOS.website=function(el){
    var fl=fleet(),sel=0;
    el.innerHTML=stageHead("Your complete website — already built","Operate it like a renter")+
    '<div class="browser"><div class="browser-bar"><i></i><i></i><i></i><span>'+esc(P.client.toLowerCase().replace(/[^a-z0-9]+/g,""))+'.com — equipment rental in '+esc(P.city)+'</span></div>'+
    '<div class="new-site" style="position:relative;min-height:300px"><img src="/images/img-64a7e836362c.webp" alt=""><div class="ns-in">'+
    '<div style="font-size:12px;letter-spacing:.22em;text-transform:uppercase;font-weight:700;margin-bottom:12px">'+esc(P.client)+' · '+esc(P.place)+', '+esc(P.city)+'</div>'+
    '<h5>Beyond<br>the <span class="serif">phone call.</span></h5><p>'+esc(P.machine)+' · '+money(P.rate)+'/day · delivered across '+esc(P.city)+', '+esc(P.country)+'.</p>'+
    '<button type="button" class="btn w-heroquote">60-second quote</button> <a class="btn ghost" href="tel:'+esc(P.phone)+'">Call '+esc(P.phone)+'</a></div></div>'+
    '<div style="padding:24px"><h4 style="font-size:23px;font-weight:850;margin-bottom:6px">Fleet — tap a machine</h4>'+
    '<p style="color:var(--mut);font-size:14px;margin-bottom:16px">Every machine has its own page, rate and request button. Searchers land here from Google and Maps.</p>'+
    '<div class="fleet-grid w-fleet">'+fl.slice(0,6).map(function(f,i){
      return '<div class="machine'+(i===0?" sel":"")+'" data-i="'+i+'" role="button" tabindex="0" aria-label="Select '+esc(f.name)+'"><img src="'+f.img+'" alt="'+esc(f.name)+'"><div class="m-in"><span class="pill wait">'+esc(f.tag)+'</span><h5 style="margin-top:8px">'+esc(f.name)+'</h5><p>'+esc(f.spec)+'</p><p><span class="rate">'+money(f.rate)+'/day</span> · delivery in '+esc(P.city)+'</p></div></div>';}).join("")+"</div>"+
    '<div class="demo-grid" style="margin-top:22px"><div class="fx-card"><h4>Request: <span class="w-mname">'+esc(fl[0].name)+'</span></h4>'+
    '<div class="field" style="margin-top:14px"><label>Your name</label><input class="w-name" type="text" placeholder="e.g. Marcus from Hartman Builders"></div>'+
    '<div class="field"><label>Days needed</label><div class="seg w-days"><button type="button" data-d="1">1 day</button><button type="button" data-d="2" class="on">2 days</button><button type="button" data-d="7">7 days</button></div></div>'+
    '<button type="button" class="btn dark w-send">Send quote request</button></div>'+
    '<div><div class="est" style="margin-top:0"><span style="font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--sand);font-weight:700">Live estimate</span><br><b class="w-total"></b><p class="w-break"></p></div>'+
    '<div class="owner-note w-owner" style="display:none"></div></div></div></div></div>'+
    counters([[STATE.quotes.length,"quote requests this session — they land on the CRM board (#28)","q"],["60 sec","from landing to request sent","t"],["24/7","quote desk open, counter or not","h"]]);
    var days=2;
    function calc(){var f=fl[sel],rent=f.rate*days,disc=days>=7?rent*.15:0,total=rent-disc+95;
      el.querySelector(".w-mname").textContent=f.name;
      el.querySelector(".w-total").textContent=money(total);
      el.querySelector(".w-break").textContent=f.name+" · "+days+" days × "+money(f.rate)+(disc?" · weekly −15%":"")+" · delivery "+money(95)+" in "+P.city+". Human confirms availability.";
      return{f:f,total:total};}
    el.querySelectorAll(".w-fleet .machine").forEach(function(m){
      function pick(){sel=+m.dataset.i;el.querySelectorAll(".w-fleet .machine").forEach(function(x){x.classList.remove("sel");});m.classList.add("sel");calc();}
      m.addEventListener("click",pick);m.addEventListener("keydown",function(e){if(e.key==="Enter")pick();});});
    segBind(el,".w-days",function(b){days=+b.dataset.d;calc();});
    el.querySelector(".w-heroquote").addEventListener("click",function(){
      el.querySelector(".w-send").scrollIntoView({behavior:"smooth",block:"center"});toast("That button is the whole point — straight to the quote desk.");});
    el.querySelector(".w-send").addEventListener("click",function(){
      var c=calc(),name=el.querySelector(".w-name").value.trim()||"Marcus · Hartman Builders";
      var n=addQuote("website",name,c.f.name,days+" days · delivery · est. "+money(c.total));
      setCount(el,"q",n);
      showNote(el,".w-owner","<b>Owner ping, instantly:</b> New website quote — "+esc(c.f.name)+", "+days+" days, est. "+money(c.total)+", from "+esc(name)+". Card created on the CRM board (open system 28 to see it). Renter got a text acknowledgement in under 60 seconds.");
      toast("Quote sent from your website — owner notified, CRM card created.");});
    calc();
  };

  /* 2 — Contractor app: 4 tabs, re-order, delivery form, invoices */
  DEMOS.app=function(el){
    var bookings=STATE.bookings.length,invoices=[["#2214",P.machine,money(P.rate*2+95),"Paid","in"],["#2241","Skid steer loader",money(665),"Due Fri","wait"]];
    el.innerHTML=stageHead("The contractor app","Use it like Hartman Builders")+
    '<div class="demo-grid"><div><p class="fx-lede">Installs from a link — no app store. Saved account, last rental two taps away, delivery and invoices in the same place.</p>'+
    counters([[bookings,"bookings made in this demo","b"],["2 taps","to re-order the usual machine","t"],["0","counter calls for routine orders","c"]])+
    '<div class="owner-note" style="display:block"><b>Why it matters:</b> repeat contractors stop phoning the counter, and switching yards starts to feel like work.</div></div>'+
    '<div class="phone"><div class="phone-scr"><div class="phone-top"><b>'+esc(P.client)+'</b><p>Hartman Builders · account #1042 · '+esc(P.city)+'</p></div>'+
    '<div class="thread a-body" style="background:#f7f2e7"></div>'+
    '<div style="display:flex;border-top:1px solid var(--line);background:#fff">'+["Home","Re-order","Delivery","Invoices"].map(function(t,i){
      return '<button type="button" class="a-tab" data-t="'+i+'" style="flex:1;padding:14px 2px;background:none;border:0;font:700 12px Archivo;cursor:pointer;color:'+(i===0?"var(--terra)":"var(--mut)")+'">'+t+"</button>";}).join("")+"</div></div></div></div>";
    var body=el.querySelector(".a-body");
    function card(inner){return '<div style="background:#fff;border-radius:16px;padding:18px">'+inner+"</div>";}
    var views=[
     function(){return card('<b style="font-size:17px">Morning, Marcus</b><p style="color:var(--mut);font-size:14px;margin:6px 0 12px">Your '+esc(P.machine)+' is due back today 4pm. One invoice due Friday.</p><button class="btn dark a-go" data-t="1" type="button" style="width:100%;justify-content:center">Re-order the usual</button>')+
       card('<b>Saved rates</b><p style="color:var(--mut);font-size:14px;margin-top:6px;line-height:1.8">'+esc(P.machine)+' · '+money(P.rate)+'/day<br>Skid steer · '+money(285)+'/day · Telehandler · '+money(425)+'/day</p>');},
     function(){return card('<b style="font-size:17px">Last rental</b><p style="color:var(--mut);font-size:14px;margin:6px 0 14px">'+esc(P.machine)+' · 2 days · delivered · '+money(P.rate*2+95)+'</p><button class="btn dark a-reorder" type="button" style="width:100%;justify-content:center">Re-order the same</button>')+
       card('<b>Or pick another</b><p style="color:var(--mut);font-size:14px;margin:6px 0 12px">Skid steer loader · '+money(285)+'/day, delivered in '+esc(P.city)+'.</p><button class="mini-btn a-reorder2" type="button">Request skid steer</button>');},
     function(){return card('<b style="font-size:17px">Delivery request</b><div class="field" style="margin-top:12px"><label>Site address</label><input class="a-addr" type="text" value="'+esc(P.place)+', '+esc(P.city)+'"></div><div class="field"><label>Window</label><div class="seg a-win"><button type="button" class="on">Tomorrow 7–9am</button><button type="button">Tomorrow 10–12</button><button type="button">Friday 7–9am</button></div></div><button class="btn dark a-deliver" type="button" style="width:100%;justify-content:center">Request this slot</button>');},
     function(){return card('<b style="font-size:17px">Invoices</b>'+invoices.map(function(v,i){
       return '<div class="fx-row"><div><b>'+v[0]+' · '+esc(v[1])+'</b><small>'+v[2]+'</small></div><span class="pill '+v[4]+'">'+v[3]+'</span>'+(v[3]!=="Paid"?'<button type="button" class="mini-btn a-pay" data-i="'+i+'">Pay now</button>':"")+"</div>";}).join("")); }
    ];
    function show(i){body.innerHTML=views[i]();
      el.querySelectorAll(".a-tab").forEach(function(x,j){x.style.color=j===i?"var(--terra)":"var(--mut)";});
      var go=body.querySelector(".a-go");if(go)go.addEventListener("click",function(){show(1);});
      function reorder(machine){return function(){this.textContent="✓ Requested — confirming availability";this.disabled=true;
        STATE.bookings.push({machine:machine,who:"Hartman Builders (app)"});bookings=STATE.bookings.length;setCount(el,"b",bookings);
        addQuote("app","Hartman Builders (app)",machine,"re-order · 2 days · delivery");
        toast("Re-order sent to "+P.client+" — dispatch and CRM updated.");};}
      var r=body.querySelector(".a-reorder");if(r)r.addEventListener("click",reorder(P.machine));
      var r2=body.querySelector(".a-reorder2");if(r2)r2.addEventListener("click",reorder("Skid steer loader"));
      segBind(body,".a-win",function(){});
      var d=body.querySelector(".a-deliver");if(d)d.addEventListener("click",function(){
        var addr=body.querySelector(".a-addr").value.trim()||P.city;
        d.textContent="✓ Slot requested — "+addr;d.disabled=true;toast("Delivery requested to "+addr+".");});
      body.querySelectorAll(".a-pay").forEach(function(b){b.addEventListener("click",function(){
        invoices[+b.dataset.i][3]="Paid";invoices[+b.dataset.i][4]="in";show(3);toast("Invoice paid — receipt in the app and accounting.");});});
    }
    el.querySelectorAll(".a-tab").forEach(function(b){b.addEventListener("click",function(){show(+b.dataset.t);});});
    show(0);
  };

  /* 3 — Quote-to-review: full journey simulation with messages + counters */
  DEMOS.timeline3=function(el){
    var steps=[
     ["Minute 0","Missed call → text-back","Sorry we missed your call — this is "+P.client+". Need a machine? Tap for a 60-second quote."],
     ["Minute 1","Quote acknowledged","Thanks Marcus — "+P.machine+", 2 days, delivered. Estimate "+money(P.rate*2+95)+". Confirming availability now."],
     ["Day 1","Follow-up, politely","Still need the "+P.machine+" this week? We can hold Thursday delivery."],
     ["Day 3","Useful, not pushy","Delivery windows Thu/Fri morning — one tap to confirm your slot."],
     ["Day 7","Last call, gracefully","Closing this quote Friday — reply YES and we keep your slot. (He replies YES.)"],
     ["Return day","Review ask","Thanks for renting from "+P.client+", Marcus. How did we do? ★★★★★ — posted to Google."]];
    el.innerHTML=stageHead("Quote to review, one system","Run the whole journey")+
    '<div class="demo-grid"><div><p class="fx-lede">Three leaks — missed calls, slow follow-up, few reviews — closed by one wired system. Press play and watch a single renter move through it.</p>'+
    counters([["0","messages sent","m"],["0","follow-ups needed","f"],["0","reviews gained","r"]])+
    '<div class="fx-actions"><button type="button" class="btn dark j3-play">▶ Run the journey</button><button type="button" class="mini-btn j3-reset" style="align-self:center">Reset</button></div>'+
    '<div class="owner-note j3-note" style="display:none"></div></div>'+
    '<div class="phone"><div class="phone-scr"><div class="phone-top"><b>'+esc(P.client)+'</b><p>Marcus · Hartman Builders</p></div><div class="thread j3-thread"><div class="bub them" style="align-self:center;background:none;color:var(--mut);font-size:12.5px;text-align:center">Press play — the thread builds itself</div></div></div></div></div>';
    var timers=[],ran=false;
    function reset(){timers.forEach(clearTimeout);timers=[];ran=false;
      el.querySelector(".j3-thread").innerHTML='<div class="bub them" style="align-self:center;background:none;color:var(--mut);font-size:12.5px;text-align:center">Press play — the thread builds itself</div>';
      setCount(el,"m",0);setCount(el,"f",0);setCount(el,"r",0);
      el.querySelector(".j3-note").style.display="none";el.querySelector(".j3-play").disabled=false;}
    el.querySelector(".j3-reset").addEventListener("click",reset);
    el.querySelector(".j3-play").addEventListener("click",function(){
      if(ran)return;ran=true;this.disabled=true;
      var th=el.querySelector(".j3-thread");th.innerHTML="";
      steps.forEach(function(s,i){timers.push(later(function(){
        th.insertAdjacentHTML("beforeend",'<div class="bub them fx-msg"><small style="margin:0 0 4px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--terra)">'+s[0]+" · "+s[1]+"</small>"+esc(s[2])+"</div>");
        requestAnimationFrame(function(){th.lastElementChild.classList.add("in");});
        th.scrollTop=th.scrollHeight;
        setCount(el,"m",i+1);if(i>=2&&i<=4)setCount(el,"f",i-1);
        if(i===steps.length-1){setCount(el,"r",1);STATE.reviews++;
          showNote(el,".j3-note","<b>Counted, not claimed:</b> 1 missed call recovered → quote → 3 follow-ups → booked → 1 five-star review. Every step logged on your accounts, reported weekly.");}
      },950*(i+1)));});
    });
  };

  /* 4 — AI agent: stepwise intake building a dispatch-ready summary */
  DEMOS.agent4=function(el){
    var qs=[["Which machine do you need?","machine"],["How many days, and starting when?","days"],["Delivery address, or yard pickup?","addr"],["Best mobile for the firm quote text?","phone"]];
    var ans={},step=0,busy=false;
    el.innerHTML=stageHead("AI agent, trained on your fleet","Answer it like a renter")+
    '<div class="demo-grid"><div><p class="fx-lede">It asks one thing at a time, knows the fleet and rates, and builds a dispatch-ready summary. <strong>A human always confirms availability.</strong></p>'+
    '<div class="chips a4-chips"></div><div class="owner-note a4-summary" style="display:none"></div></div>'+
    '<div class="chatbox"><div class="chat-head"><b>'+esc(P.client)+' — AI agent</b><span>● answering now</span></div><div class="chat-log a4-log"></div>'+
    '<form class="chat-in a4-form"><input type="text" placeholder="Type your answer…" aria-label="Your answer"><button type="submit">Send</button></form></div></div>';
    var log=el.querySelector(".a4-log"),chips=el.querySelector(".a4-chips");
    function add(txt,me){log.insertAdjacentHTML("beforeend",'<div class="bub '+(me?"me":"them")+'">'+txt+"</div>");log.scrollTop=log.scrollHeight;}
    function chipOptions(){
      var opts=[ [P.machine+" — "+money(P.rate)+"/day","Skid steer loader","Telehandler 5K"],
        ["2 days, starting tomorrow","1 day, Friday","7 days, Monday"],
        ["Deliver to my site in "+P.city,"Yard pickup"],
        [P.phone,"Text this number"] ][step]||[];
      chips.innerHTML=opts.map(function(o){return '<button type="button">'+esc(o)+"</button>";}).join("");
      chips.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){answer(b.textContent);});});
    }
    function ask(){if(step<qs.length){add(esc(qs[step][0]));chipOptions();}}
    function answer(v){
      if(busy||step>=qs.length)return;
      busy=true;
      chips.querySelectorAll("button").forEach(function(b){b.disabled=true;});
      add(esc(v),true);ans[qs[step][1]]=v;step++;
      later(function(){
        busy=false;
        if(step===1)add("Good choice — that's our top machine in "+esc(P.city)+".");
        if(step<qs.length)ask();
        else{
          add("Perfect — intake complete. The yard team confirms availability and texts your firm quote shortly. Nothing is promised until a human checks the board.");
          chips.innerHTML="";
          var n=addQuote("ai-agent","AI agent intake",ans.machine,ans.days+" · "+ans.addr);
          showNote(el,".a4-summary","<b>Dispatch-ready summary sent to your team:</b><br>Machine: "+esc(ans.machine)+"<br>When: "+esc(ans.days)+"<br>Where: "+esc(ans.addr)+"<br>Callback: "+esc(ans.phone)+"<br>CRM card #"+n+" created (system 28). Counted in the weekly report.");
          toast("Intake complete — summary on the owner's phone, CRM card created.");
        }
      },600);
    }
    add("Hi, welcome to "+esc(P.client)+" in "+esc(P.city)+". I can take a full quote request right now.");
    ask();
    el.querySelector(".a4-form").addEventListener("submit",function(e){e.preventDefault();
      var inp=el.querySelector(".a4-form input"),v=inp.value.trim();if(!v)return;inp.value="";answer(v);});
  };

  /* 5 — Chatbot widget on a mock site, answers from fleet data + capture */
  DEMOS.chat5=function(el){
    var fl=fleet(),captured=false;
    el.innerHTML=stageHead("Website chat that takes quotes","Ask it anything")+
    '<div class="demo-grid"><div><div class="browser"><div class="browser-bar"><i></i><i></i><i></i><span>'+esc(P.client.toLowerCase().replace(/[^a-z0-9]+/g,""))+'.com</span></div>'+
    '<div style="padding:22px"><h4 style="font-size:22px;font-weight:850">'+esc(P.client)+'</h4><p style="color:var(--mut);font-size:14px;line-height:1.6;margin-top:6px">Equipment rental in '+esc(P.city)+'. The chat bubble in the corner answers while the counter is busy — try it.</p>'+
    '<div class="chips"><button type="button" data-q="How much is the '+esc(P.machine)+' per day?">Rate?</button><button type="button" data-q="Do you deliver in '+esc(P.city)+'?">Delivery?</button><button type="button" data-q="What machines do you have?">Fleet?</button><button type="button" data-q="I need the '+esc(P.machine)+' Friday for 3 days delivered">Start a quote</button></div></div></div>'+
    '<div class="owner-note c5-owner" style="display:none"></div></div>'+
    '<div class="chatbox"><div class="chat-head"><b>'+esc(P.client)+' — chat</b><span>● online</span></div><div class="chat-log c5-log"><div class="bub them">Hi! Ask me about machines, rates or delivery in '+esc(P.city)+' — or start a quote.</div></div>'+
    '<form class="chat-in c5-form"><input type="text" placeholder="Type like a customer…" aria-label="Chat message"><button type="submit">Send</button></form></div></div>';
    var log=el.querySelector(".c5-log");
    function add(txt,me){log.insertAdjacentHTML("beforeend",'<div class="bub '+(me?"me":"them")+'">'+txt+"</div>");log.scrollTop=log.scrollHeight;}
    function reply(q){
      var s=q.toLowerCase();
      later(function(){
        var hit=fl.filter(function(f){return s.indexOf(f.name.toLowerCase().split(" ")[0])>-1;})[0];
        if(/how much|rate|price|cost|per day/.test(s)){var f=hit||fl[0];
          add("The "+esc(f.name)+" is "+money(f.rate)+"/day (weekly rate at 7 days). Delivery in "+esc(P.city)+" is "+money(95)+". Want me to start a quote — which dates?");}
        else if(/deliver/.test(s))add("Yes — delivery across "+esc(P.city)+" and nearby, "+money(95)+" in town, quoted by distance beyond that. What's the site address and start date?");
        else if(/machine|fleet|have|list|catalog/.test(s))add("In the yard: "+fl.map(function(f){return esc(f.name)+" "+money(f.rate)+"/day";}).join(" · ")+". Which one fits your job?");
        else if(/hour|open|close|sunday|saturday/.test(s))add("Counter hours Mon–Sat, but quote requests are taken here 24/7 — yours goes first in the morning queue.");
        else if(/need|quote|book|rent|friday|tomorrow|days/.test(s)){
          add("Noted — "+esc(P.machine)+", delivered. Our team confirms availability and texts your firm quote shortly. Anything else — attachments, fuel, weekend hours?");
          if(!captured){captured=true;var n=addQuote("chatbot","Website chat visitor",P.machine,"3 days · delivery (chat)");
            showNote(el,".c5-owner","<b>Owner summary sent:</b> chat quote captured — "+esc(P.machine)+", delivery, awaiting availability check. CRM card #"+n+" created. Chat visitors counted weekly.");}}
        else add("I can answer rates, delivery and fleet questions for "+esc(P.client)+" — e.g. the "+esc(P.machine)+" at "+money(P.rate)+"/day. What do you need, and for when?");
      },600);
    }
    el.querySelector(".c5-form").addEventListener("submit",function(e){e.preventDefault();
      var inp=el.querySelector(".c5-form input"),v=inp.value.trim();if(!v)return;inp.value="";add(esc(v),true);reply(v);});
    el.querySelectorAll(".chips button").forEach(function(b){b.addEventListener("click",function(){add(esc(b.dataset.q),true);reply(b.dataset.q);});});
  };

  /* 6 — Voice agent: play/pause transcript, intake + handoff */
  DEMOS.voice=function(el){
    var lines=[["Caller","Hey, do you have a mini excavator available tomorrow?"],
     ["Receptionist","Good evening, thanks for calling "+P.client+". We have the "+P.machine+" at "+money(P.rate)+" a day. How many days, and pickup or delivery?"],
     ["Caller","Two days, delivered to my site in "+P.city+"."],
     ["Receptionist","Noted. I will pass this to the yard team tonight — they confirm availability and text your firm quote first thing. Best number for that text?"],
     ["Caller","This one. Thanks — nobody else answered."],
     ["Receptionist","You are welcome. If anything changes, call "+P.phone+" and ask for the morning queue."]];
    el.innerHTML=stageHead("The 9pm call, answered","Play the call")+
    '<div class="demo-grid"><div><p class="fx-lede">After-hours and overflow calls answered in '+esc(P.client)+"'s name. Machine, dates and address collected; availability never promised without your team.</p>"+
    counters([["9:12pm","call answered, counter closed","t"],["6","turns, fully transcribed","n"],["1","human handoff, with summary","h"]])+
    '<div class="fx-actions"><button type="button" class="btn dark v-play">▶ Play the call</button><button type="button" class="mini-btn v-reset" style="align-self:center">Reset</button></div>'+
    '<div class="owner-note v-owner" style="display:none"></div></div>'+
    '<div class="chatbox"><div class="chat-head"><b>Incoming call · '+esc(P.phone)+'</b><span class="v-state">● ringing</span></div><div class="chat-log v-log"><div class="bub them" style="align-self:center;background:none;color:var(--mut);font-size:13px">Transcript appears as the call plays</div></div></div></div>';
    var timers=[],played=false;
    el.querySelector(".v-reset").addEventListener("click",function(){
      timers.forEach(clearTimeout);timers=[];played=false;
      el.querySelector(".v-log").innerHTML='<div class="bub them" style="align-self:center;background:none;color:var(--mut);font-size:13px">Transcript appears as the call plays</div>';
      el.querySelector(".v-state").textContent="● ringing";
      el.querySelector(".v-owner").style.display="none";
      el.querySelector(".v-play").disabled=false;el.querySelector(".v-play").textContent="▶ Play the call";});
    el.querySelector(".v-play").addEventListener("click",function(){
      if(played)return;played=true;this.disabled=true;this.textContent="● In call…";
      var log=el.querySelector(".v-log");log.innerHTML="";
      el.querySelector(".v-state").textContent="● in call";
      lines.forEach(function(l,i){timers.push(later(function(){
        log.insertAdjacentHTML("beforeend",'<div class="bub '+(l[0]==="Caller"?"me":"them")+'"><small style="margin:0 0 4px;font-weight:700;letter-spacing:.1em;text-transform:uppercase">'+l[0]+"</small>"+esc(l[1])+"</div>");
        log.scrollTop=log.scrollHeight;setCount(el,"n",i+1);
        if(i===lines.length-1){el.querySelector(".v-state").textContent="● intake complete";
          var n=addQuote("voice","After-hours caller",P.machine,"2 days · delivery · callback captured");
          showNote(el,".v-owner","<b>Human handoff, 9:13pm:</b> "+esc(P.machine)+", 2 days, delivery in "+esc(P.city)+", callback captured. CRM card #"+n+". Your team confirms availability in the morning — the agent promised nothing it could not verify.");}
      },1000*(i+1)));});
    });
  };

  /* 7 — Booking engine: dates, availability, slots, deposit hold, confirmation */
  DEMOS.booking7=function(el){
    var fl=fleet(),machine=0,day=null,slot=null;
    var days=[];var today=new Date();
    for(var i=1;i<=14;i++){var d=new Date(today);d.setDate(today.getDate()+i);
      days.push({label:d.toLocaleDateString("en-US",{weekday:"short"}),num:d.getDate(),full:d.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"}),avail:(i%5!==3)});}
    el.innerHTML=stageHead("Booking & quote engine","Pick a real slot")+
    '<div class="demo-grid"><div>'+
    '<div class="field"><label>Machine</label><select class="b7-machine">'+fl.map(function(f,i){return '<option value="'+i+'">'+esc(f.name)+" — "+money(f.rate)+"/day</option>";}).join("")+"</select></div>"+
    '<div class="field"><label>Start date — next 14 days</label><div class="fx-cal b7-days">'+days.map(function(d,i){
      return '<button type="button" data-i="'+i+'" '+(d.avail?"":"disabled")+">"+d.label+"<br>"+d.num+"</button>";}).join("")+"</div>"+
    '<p style="font-size:13px;color:var(--mut);margin-top:8px">Struck-through days are booked out on the live board — the engine never double-books.</p></div>'+
    '<div class="field"><label>Delivery slot</label><div class="seg b7-slot"><button type="button">7–9am</button><button type="button">10am–12pm</button><button type="button">Yard pickup</button></div></div>'+
    '<div class="field"><label>Rental length</label><div class="seg b7-len"><button type="button" data-d="1">1 day</button><button type="button" data-d="2" class="on">2 days</button><button type="button" data-d="7">7 days</button></div></div>'+
    '<button type="button" class="btn dark b7-book" disabled>Select a date and slot</button></div>'+
    '<div><div class="est" style="margin-top:0"><span style="font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--sand);font-weight:700">Booking summary</span><br><b class="b7-total">—</b><p class="b7-break">Choose a machine, date and slot. A refundable deposit hold is placed, never charged, until return.</p></div>'+
    '<div class="owner-note b7-note" style="display:none"></div></div></div>';
    var len=2;
    function calc(){var f=fl[machine],rent=f.rate*len,disc=len>=7?rent*.15:0,del=slot==="Yard pickup"?0:95,total=rent-disc+del;
      el.querySelector(".b7-total").textContent=money(total);
      el.querySelector(".b7-break").textContent=f.name+" · "+(day!==null?days[day].full:"pick a date")+" · "+len+" days"+(slot?" · "+slot:"")+(del?" · delivery "+money(del):" · pickup")+" · deposit hold "+money(Math.round(total*.3))+" (authorization only).";
      var btn=el.querySelector(".b7-book");
      btn.disabled=!(day!==null&&slot);
      btn.textContent=btn.disabled?"Select a date and slot":"Hold this machine — "+money(total);
      return{f:f,total:total};}
    el.querySelector(".b7-machine").addEventListener("change",function(){machine=+this.value;calc();});
    el.querySelectorAll(".b7-days button").forEach(function(b){b.addEventListener("click",function(){
      el.querySelectorAll(".b7-days button").forEach(function(x){x.classList.remove("on");});b.classList.add("on");day=+b.dataset.i;calc();});});
    segBind(el,".b7-slot",function(b){slot=b.textContent;calc();});
    segBind(el,".b7-len",function(b){len=+b.dataset.d;calc();});
    el.querySelector(".b7-book").addEventListener("click",function(){
      var c=calc();this.disabled=true;this.textContent="✓ Held — confirmation texted";
      STATE.bookings.push({machine:c.f.name,who:"Online booking"});
      var n=addQuote("booking","Online booking",c.f.name,days[day].full+" · "+len+" days · "+slot);
      showNote(el,".b7-note","<b>Confirmed (demo):</b> "+esc(c.f.name)+" held for "+days[day].full+", "+esc(slot)+", total "+money(c.total)+", deposit hold placed. Dispatch board and CRM card #"+n+" updated; renter texted the paperwork link.");
      toast("Machine held — dispatch, CRM and renter all updated.");});
    calc();
  };

  /* 8 — After-hours quote desk: night intake -> morning queue */
  DEMOS.after8=function(el){
    el.innerHTML=stageHead("After-hours quote desk","It is 10:47pm in "+esc(P.city))+
    '<div class="demo-grid"><div><div class="fx-night"><div class="clock">10:47<span style="font-size:.4em;color:var(--sand)"> pm</span></div>'+
    '<p>The counter at '+esc(P.client)+' closed at 6pm. A contractor just found a burst pipe and needs the '+esc(P.machine)+' at dawn. This is what he meets instead of voicemail.</p></div>'+
    counters([["0","after-hours requests captured","q"],["7:00am","owner summary lands","t"],["0","calls lost to voicemail","l"]])+
    '<div class="owner-note a8-owner" style="display:none"></div></div>'+
    '<div class="fx-card"><h4>Request tonight, confirmed at opening</h4>'+
    '<div class="field" style="margin-top:14px"><label>Machine</label><select class="a8-machine">'+fleet().map(function(f){return "<option>"+esc(f.name)+" — "+money(f.rate)+"/day</option>";}).join("")+"</select></div>"+
    '<div class="field"><label>Needed</label><div class="seg a8-when"><button type="button" class="on">Tomorrow 7am</button><button type="button">Tomorrow midday</button><button type="button">This weekend</button></div></div>'+
    '<div class="field"><label>Site / delivery address</label><input class="a8-addr" type="text" placeholder="e.g. 4400 Industrial Parkway, '+esc(P.city)+'"></div>'+
    '<div class="field"><label>Your mobile</label><input class="a8-phone" type="tel" placeholder="For the 7am confirmation text"></div>'+
    '<button type="button" class="btn dark a8-send">Send tonight\'s request</button>'+
    '<p class="a8-ack" style="margin-top:14px;font-size:14px;color:var(--mut);line-height:1.6"></p></div></div>';
    var when="Tomorrow 7am";
    segBind(el,".a8-when",function(b){when=b.textContent;});
    el.querySelector(".a8-send").addEventListener("click",function(){
      var m=el.querySelector(".a8-machine").value.split(" — ")[0];
      var addr=el.querySelector(".a8-addr").value.trim()||P.place+", "+P.city;
      this.disabled=true;this.textContent="✓ Captured — see you at opening";
      el.querySelector(".a8-ack").innerHTML="<strong style='color:var(--pine)'>Instant acknowledgement (10:47pm):</strong> Thanks — "+esc(m)+" requested for "+esc(when.toLowerCase())+". "+esc(P.client)+" confirms availability by text at 7am. No need to call around tonight.";
      var n=addQuote("after-hours","After-hours request",m,when+" · "+addr);
      setCount(el,"q",1);
      showNote(el,".a8-owner","<b>Morning queue, 7:00am:</b> 1 after-hours request — "+esc(m)+", "+esc(when)+", deliver to "+esc(addr)+". CRM card #"+n+". Counted nightly: requests captured while the yard slept.");
      toast("Captured at 10:47pm — owner summary queued for 7am.");});
  };

  /* 9 — Quote follow-up: list, trigger sequence, statuses flip */
  DEMOS.follow9=function(el){
    var rows=[
      {name:"Marcus · Hartman Builders",what:P.machine+" · 2 days · "+money(P.rate*2+95),age:"Sent 2 days ago",status:"Unanswered",cls:"due"},
      {name:"Rivera Concrete",what:"Skid steer · 1 week · "+money(285*7*.85+95),age:"Sent yesterday",status:"Unanswered",cls:"due"},
      {name:"Oakline Homes",what:"Scissor lift 26 ft · 3 days · "+money(195*3+95),age:"Sent 4 days ago",status:"Unanswered",cls:"due"},
      {name:"Summit Framing",what:"Telehandler 5K · 5 days · "+money(425*5+95),age:"Sent 6 days ago",status:"Unanswered",cls:"due"}];
    el.innerHTML=stageHead("Quote follow-up that never forgets","Trigger the sequence")+
    '<p class="fx-lede" style="margin-bottom:8px">Four quotes from '+esc(P.client)+' are sitting unanswered. In most yards they die in an inbox. Run the follow-up and watch them move.</p>'+
    counters([["4","quotes unanswered","u"],["0","follow-ups sent","s"],["0","replies / booked","r"]])+
    '<div class="fx-card f9-list"></div>'+
    '<div class="fx-actions"><button type="button" class="btn dark f9-run">Run Day 1 / 3 / 7 follow-ups</button></div>'+
    '<div class="owner-note f9-note" style="display:none"></div>';
    function render(){el.querySelector(".f9-list").innerHTML=rows.map(function(r){
      return '<div class="fx-row"><div><b>'+esc(r.name)+'</b><small>'+esc(r.what)+' · '+r.age+'</small></div><span class="pill '+r.cls+'">'+r.status+"</span></div>";}).join("");}
    render();
    var ran=false;
    el.querySelector(".f9-run").addEventListener("click",function(){
      if(ran)return;ran=true;this.disabled=true;this.textContent="Sequence running…";
      var sent=0;
      rows.forEach(function(r,i){later(function(){
        r.status="Follow-up sent · Day "+[1,3,7,7][i];r.cls="wait";sent++;setCount(el,"s",sent);render();
      },700*(i+1));});
      later(function(){rows[0].status="Replied — “Hold Thursday”";rows[0].cls="in";setCount(el,"r",1);render();},3600);
      later(function(){rows[1].status="Booked ✓";rows[1].cls="in";rows[3].status="Replied — needs Friday instead";rows[3].cls="in";
        setCount(el,"r",3);setCount(el,"u",1);render();
        el.querySelector(".f9-run").textContent="Sequence complete";
        showNote(el,".f9-note","<b>Counted:</b> 4 follow-ups sent → 3 replies → 1 booked, 1 still in sequence (stops automatically on reply or booking). No quote at "+esc(P.client)+" dies quietly again.");
        toast("3 of 4 silent quotes replied — that is the system working.");},4800);
    });
  };

  /* 10 — Missed-call text-back: simulate, reply freely, quote link */
  DEMOS.missed=function(el){
    el.innerHTML=stageHead("Missed-call text-back, live","Simulate the missed call")+
    '<div class="demo-grid"><div><p class="fx-lede">It is 7:04am. A contractor calls <strong>'+esc(P.phone)+'</strong> about the '+esc(P.machine)+'. Your counter is loading a truck — the call rings out. Watch what happens instead of silence.</p>'+
    counters([["0","missed calls recovered","r"],["38 sec","call → text, automatically","t"],["0","quote links opened","q"]])+
    '<div class="fx-actions"><button type="button" class="btn dark m-call">Simulate missed call</button></div>'+
    '<div class="owner-note m-owner" style="display:none"></div></div>'+
    '<div class="phone"><div class="phone-scr"><div class="phone-top"><b>'+esc(P.client)+'</b><p>Text message · '+esc(P.phone)+'</p></div>'+
    '<div class="thread m-thread"><div class="bub them" style="align-self:center;background:none;color:var(--mut);font-size:12.5px;text-align:center">No messages yet today</div></div>'+
    '<form class="chat-in m-form" style="display:none"><input type="text" placeholder="Reply as the caller…" aria-label="Reply as caller"><button type="submit">Send</button></form>'+
    "</div></div></div>";
    var done=false,replied=false;
    el.querySelector(".m-call").addEventListener("click",function(){
      if(done){toast("Already simulated — that is exactly what your caller receives.");return;}done=true;
      var th=el.querySelector(".m-thread");
      th.innerHTML='<div class="bub them" style="align-self:center;background:#f6cfc4;color:#8c3520;font-weight:700">Missed call · '+esc(P.client)+' · 7:04am</div>';
      later(function(){
        th.insertAdjacentHTML("beforeend",'<div class="bub them">Sorry we missed your call — this is '+esc(P.client)+' in '+esc(P.city)+'. Tell us the machine and dates here, or tap for a 60-second quote: <button class="lk m-link" type="button">Get my quote</button><small>Sent automatically · 38 seconds after the missed call</small></div>');
        STATE.recovered++;setCount(el,"r",1);
        el.querySelector(".m-form").style.display="flex";
        el.querySelector(".m-link").addEventListener("click",function(){
          setCount(el,"q",1);callerSays("Need the "+P.machine+" tomorrow, 2 days, delivered.");});
      },1100);
      later(function(){showNote(el,".m-owner","<b>Counted for the owner:</b> 1 missed call → texted in 38s → thread open. Every recovered call appears in the weekly counted report — with the caller's number, not a vanity metric.");},1900);
    });
    function callerSays(v){
      if(replied)return;replied=true;
      var th=el.querySelector(".m-thread");
      th.insertAdjacentHTML("beforeend",'<div class="bub me">'+esc(v)+"</div>");th.scrollTop=th.scrollHeight;
      later(function(){
        th.insertAdjacentHTML("beforeend",'<div class="bub them">Got it — '+esc(P.machine)+", 2 days at "+money(P.rate)+"/day, delivery included in your quote. Confirming availability now; firm price by text shortly.<small>"+esc(P.client)+" · automated intake, human confirms</small></div>");
        th.scrollTop=th.scrollHeight;
        var n=addQuote("missed-call","Recovered caller",P.machine,"2 days · delivery (text-back)");
        showNote(el,".m-owner","<b>Recovered and counted:</b> missed call → text in 38s → quote intake complete → CRM card #"+n+". That rental was going to the next yard on Google.");
      },800);
    }
    el.querySelector(".m-form").addEventListener("submit",function(e){e.preventDefault();
      var inp=el.querySelector(".m-form input"),v=inp.value.trim();if(!v)return;inp.value="";callerSays(v);});
  };

  /* 11 — Quote page added to a mock existing site */
  DEMOS.quotepage11=function(el){
    var fl=fleet();
    el.innerHTML=stageHead("Online quote page, added to your site","Your site, one new page")+
    '<div class="browser"><div class="browser-bar"><i></i><i></i><i></i><span>'+esc(P.client.toLowerCase().replace(/[^a-z0-9]+/g,""))+'.com/quote — new page, same site</span></div>'+
    '<div style="padding:24px"><div style="display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:center;border-bottom:1px solid var(--line);padding-bottom:16px">'+
    '<b style="font-size:19px">'+esc(P.client)+'</b><span style="font-size:13px;color:var(--mut)">Home · Fleet · About · <strong style="color:var(--terra)">Get a quote ← new</strong></span></div>'+
    '<h4 style="font-size:clamp(24px,3.4vw,36px);font-weight:900;margin:22px 0 6px">Quote in 60 seconds, <span class="serif" style="color:var(--terra)">confirmed by a human.</span></h4>'+
    '<p style="color:var(--mut);font-size:14.5px;margin-bottom:18px">Pick a machine — the estimate builds itself. No account, no phone tag.</p>'+
    '<div class="fleet-grid q11-grid">'+fl.slice(0,3).map(function(f,i){
      return '<div class="machine'+(i===0?" sel":"")+'" data-i="'+i+'" role="button" tabindex="0"><img src="'+f.img+'" alt="'+esc(f.name)+'"><div class="m-in"><h5>'+esc(f.name)+'</h5><p><span class="rate">'+money(f.rate)+'/day</span> · '+esc(f.tag)+'</p></div></div>';}).join("")+"</div>"+
    '<div class="demo-grid" style="margin-top:20px"><div>'+
    '<div class="field"><label>Days</label><div class="seg q11-days"><button type="button" data-d="1">1</button><button type="button" data-d="2" class="on">2</button><button type="button" data-d="3">3</button><button type="button" data-d="7">7 · weekly rate</button></div></div>'+
    '<div class="field"><label>Delivery</label><div class="seg q11-del"><button type="button" data-v="95" class="on">Deliver · '+money(95)+'</button><button type="button" data-v="0">Pickup</button></div></div>'+
    '<div class="field"><label>Name + mobile</label><input class="q11-name" type="text" placeholder="Marcus · 512-555-0100"></div>'+
    '<button type="button" class="btn dark q11-send">Request this quote</button></div>'+
    '<div><div class="est" style="margin-top:0"><span style="font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--sand);font-weight:700">Estimate</span><br><b class="q11-total"></b><p class="q11-break"></p></div>'+
    '<div class="owner-note q11-note" style="display:none"></div></div></div></div></div>';
    var sel=0,days=2,del=95;
    function calc(){var f=fl[sel],rent=f.rate*days,disc=days>=7?rent*.15:0,total=rent-disc+del;
      el.querySelector(".q11-total").textContent=money(total);
      el.querySelector(".q11-break").textContent=f.name+" · "+days+" days × "+money(f.rate)+(disc?" · weekly −15%":"")+(del?" · delivery "+money(del):" · pickup")+". Firm quote by text after availability check.";
      return{f:f,total:total};}
    el.querySelectorAll(".q11-grid .machine").forEach(function(m){m.addEventListener("click",function(){
      sel=+m.dataset.i;el.querySelectorAll(".q11-grid .machine").forEach(function(x){x.classList.remove("sel");});m.classList.add("sel");calc();});});
    segBind(el,".q11-days",function(b){days=+b.dataset.d;calc();});
    segBind(el,".q11-del",function(b){del=+b.dataset.v;calc();});
    el.querySelector(".q11-send").addEventListener("click",function(){
      var c=calc(),name=el.querySelector(".q11-name").value.trim()||"Marcus";
      var n=addQuote("quote-page",name,c.f.name,days+" days · est. "+money(c.total));
      showNote(el,".q11-note","<b>Request received:</b> "+esc(c.f.name)+", "+days+" days, est. "+money(c.total)+" — acknowledgement texted to "+esc(name)+", CRM card #"+n+" created, follow-up armed if unanswered. Your existing site did not change; it just started taking quotes.");
      toast("Quote page works — request captured and counted.");});
    calc();
  };

  /* 12 — Review generation: ask, stars, posted mock, owner reply */
  DEMOS.review=function(el){
    el.innerHTML=stageHead("The review ask, at the right moment","Try the stars")+
    '<div class="demo-grid"><div><p class="fx-lede">The machine comes back, the renter is happy, and the ask goes out while the good experience is fresh — every return, no exceptions, no gating.</p>'+
    counters([["0","asks sent","a"],["0","star responses","s"],["0","reviews posted","p"]])+
    '<div class="fx-actions"><button type="button" class="btn dark r-send">Machine returned — send the ask</button></div>'+
    '<div class="owner-note r-owner" style="display:none"></div></div>'+
    '<div class="phone"><div class="phone-scr"><div class="phone-top"><b>'+esc(P.client)+'</b><p>Text message</p></div><div class="thread r-thread"><div class="bub them" style="align-self:center;background:none;color:var(--mut);font-size:12.5px;text-align:center">Waiting for the return…</div></div></div></div></div>';
    var sent=false,rated=false;
    el.querySelector(".r-send").addEventListener("click",function(){
      if(sent)return;sent=true;this.disabled=true;setCount(el,"a",1);
      var th=el.querySelector(".r-thread");
      th.innerHTML='<div class="bub them">Thanks for renting the '+esc(P.machine)+' from '+esc(P.client)+', Marcus. How did we do?<div class="stars" style="margin-top:8px">'+
        [1,2,3,4,5].map(function(n){return '<button type="button" data-n="'+n+'" aria-label="'+n+' stars">★</button>';}).join("")+"</div></div>";
      th.querySelectorAll(".stars button").forEach(function(b){b.addEventListener("click",function(){
        if(rated)return;rated=true;var n=+b.dataset.n;setCount(el,"s",n+"★");
        th.querySelectorAll(".stars button").forEach(function(x){x.classList.toggle("on",+x.dataset.n<=n);});
        later(function(){
          if(n>=4){
            th.insertAdjacentHTML("beforeend",'<div class="bub them">That means a lot. Would you post that on Google? It helps other '+esc(P.city)+' contractors find us. <button class="lk r-post" type="button">Review '+esc(P.client)+"</button></div>");
            th.querySelector(".r-post").addEventListener("click",function(){
              setCount(el,"p",1);STATE.reviews++;
              th.insertAdjacentHTML("beforeend",'<div class="bub them" style="background:#fff"><strong>Marcus H. · '+'★★★★★'.slice(0,n)+'</strong><br>"'+esc(P.machine)+' delivered on time, quote by text in minutes. Easiest rental in '+esc(P.city)+'."<small>Posted to Google · just now</small></div>'+
              '<div class="bub them"><strong>'+esc(P.client)+' replied:</strong> Thanks Marcus — glad the '+esc(P.machine)+' did the job. See you on the next one.<small>Owner reply drafted automatically, approved in one tap</small></div>');
              th.scrollTop=th.scrollHeight;
              showNote(el,".r-owner","<b>Counted:</b> 1 ask → "+n+" stars → review posted → owner reply live. Monthly report: asks, responses, new reviews, average rating — from your own Google profile.");
            });
          }else{
            th.insertAdjacentHTML("beforeend",'<div class="bub them">Sorry it was not perfect — tell us what happened and the owner will make it right personally.</div>');
            showNote(el,".r-owner","<b>Routed privately:</b> a "+n+"-star response goes to the owner first — no gating, no hiding. The renter is heard before Google is.");
          }
          th.scrollTop=th.scrollHeight;
        },500);
      });});
    });
  };

  /* 13 — GBP fix-up: toggle each fix, completeness score climbs */
  DEMOS.gbp13=function(el){
    var fixes=[
      ["Correct hours + holiday hours","“Open · Closes 6pm” — no more “hours may differ.”",18],
      ["Categories + services listed","Excavator, skid steer, lift rental + delivery — searchable.",24],
      ["Fleet photos added","12 yard and machine photos, your "+P.machine+" first.",20],
      ["Quote link + call button","“Get a quote” where Maps searchers actually tap.",22],
      ["Q&A + first post live","Delivery area answered; “"+P.machine+" ready this week.”",16]];
    var on=[false,false,false,false,false];
    el.innerHTML=stageHead("Your Google profile, fixed piece by piece","Toggle each fix")+
    '<div class="demo-grid"><div>'+fixes.map(function(f,i){
      return '<button type="button" class="fx-toggle g13-t" data-i="'+i+'"><span class="sw"></span><span><b>'+esc(f[0])+'</b><small>'+esc(f[1])+"</small></span></button>";}).join("")+
    '<div class="owner-note g13-note" style="display:none"></div></div>'+
    '<div><div class="fx-card" style="margin-bottom:16px"><span style="font-size:11px;letter-spacing:.22em;text-transform:uppercase;font-weight:800;color:var(--terra)">Profile completeness</span>'+
    '<div class="fx-score"><span class="g13-score">0</span><em> / 100</em></div><div class="fx-progress"><i class="g13-bar"></i></div>'+
    '<p class="g13-verdict">Today: thin, unverifiable, losing Maps searches in '+esc(P.city)+'.</p></div>'+
    '<div class="g13-slot"></div></div></div>';
    function render(){
      var score=0;on.forEach(function(v,i){if(v)score+=fixes[i][2];});score=Math.min(score,100);
      el.querySelector(".g13-score").textContent=score;
      el.querySelector(".g13-bar").style.width=score+"%";
      el.querySelector(".g13-verdict").textContent=score>=100?"Complete: hours, services, photos, quote link, Q&A — you show up properly where "+P.city+" searches.":
        score>50?"Getting credible — searchers can verify the yard, machines and rates.":"Today: thin, unverifiable, losing Maps searches in "+P.city+".";
      el.querySelector(".g13-slot").innerHTML=gbpMock(score>=70);
      if(score>=100)showNote(el,".g13-note","<b>Fix-up complete.</b> Profile actions — calls, directions, quote clicks — counted weekly from your own Google account. System 20 keeps it alive monthly.");
    }
    el.querySelectorAll(".g13-t").forEach(function(b){b.addEventListener("click",function(){
      var i=+b.dataset.i;on[i]=!on[i];b.classList.toggle("on",on[i]);render();});});
    render();
  };

  /* 14 — Rebuild: slider + animated speed/mobile scores */
  DEMOS.beforeafter=function(el){
    el.innerHTML=stageHead("Before / after — drag the slider","Same yard, rebuilt")+
    '<div class="ba"><div class="layer"><div class="old-site"><span class="ba-tag" style="left:16px">Before</span><h5>'+esc(P.client)+' Equipment Rental LLC</h5><p>Welcome to our website. We rent equipment. Please call during business hours for pricing and availability. Serving the greater area since 2009.</p><p>Phone: '+esc(P.phone)+'<br>Fax: (512) 555-0149</p><p class="tiny">Best viewed on desktop · © 2016 · No online quotes</p></div></div>'+
    '<div class="layer ba-top" style="clip-path:inset(0 0 0 55%)"><div class="new-site"><img src="/images/img-64a7e836362c.webp" alt=""><span class="ba-tag" style="right:16px;left:auto">After</span><div class="ns-in"><h5>Beyond<br>the <span class="serif">phone call.</span></h5><p>'+esc(P.machine)+' · '+money(P.rate)+'/day · delivered across '+esc(P.city)+'.</p><span class="btn" style="pointer-events:none">60-second quote</span></div></div></div>'+
    '<input type="range" min="0" max="100" value="55" aria-label="Before after slider"></div>'+
    '<div class="demo-grid" style="margin-top:22px"><div class="fx-card"><h4>Load speed, mobile</h4><div class="fx-score"><span class="ba-speed">8.4</span><em> sec</em></div><div class="fx-progress"><i class="ba-speedbar" style="width:12%"></i></div><p class="ba-speedtxt">Before: 8.4s on a phone at a job site. Most renters never wait.</p></div>'+
    '<div class="fx-card"><h4>Mobile quote readiness</h4><div class="fx-score"><span class="ba-ready">15</span><em> / 100</em></div><div class="fx-progress"><i class="ba-readybar" style="width:15%"></i></div><p class="ba-readytxt">Before: pinch, zoom, find a phone number, call during hours.</p></div></div>'+
    '<div class="fx-actions"><button type="button" class="btn dark ba-run">Run the rebuild numbers</button></div>'+
    '<div class="owner-note ba-note" style="display:none"></div>';
    var top=el.querySelector(".ba-top");
    el.querySelector("input[type=range]").addEventListener("input",function(){top.style.clipPath="inset(0 0 0 "+this.value+"%)";});
    el.querySelector(".ba-run").addEventListener("click",function(){
      this.disabled=true;this.textContent="Rebuilt ✓";
      top.style.transition="clip-path 1.4s cubic-bezier(.2,.7,.2,1)";top.style.clipPath="inset(0 0 0 0%)";
      el.querySelector("input[type=range]").value=0;
      var t0=null;
      function tick(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/1400);
        el.querySelector(".ba-speed").textContent=(8.4-(8.4-1.1)*p).toFixed(1);
        el.querySelector(".ba-speedbar").style.width=(12+88*p)+"%";
        el.querySelector(".ba-ready").textContent=Math.round(15+82*p);
        el.querySelector(".ba-readybar").style.width=(15+82*p)+"%";
        if(p<1)requestAnimationFrame(tick);}
      requestAnimationFrame(tick);
      el.querySelector(".ba-speedtxt").textContent="After: 1.1s, quote desk above the fold, tap-to-call everywhere.";
      el.querySelector(".ba-readytxt").textContent="After: machine, rate, delivery, request — one thumb, 60 seconds.";
      later(function(){showNote(el,".ba-note","<b>Same yard, same name, same Google history</b> — rebuilt fast and mobile-first, quote flow built in. Mobile quote requests counted from day one.");},1500);
    });
  };

  /* 15 — Video editing: raw vs edited, play, captions, formats */
  DEMOS.video2=function(el){
    var caps=["0:00 — "+P.machine+" walkaround: controls, bucket, tracks","0:08 — Dig depth and bucket options, captioned","0:16 — "+money(P.rate)+"/day · delivered across "+P.city,"0:24 — Tap for a 60-second quote · "+P.client];
    el.innerHTML=stageHead("Equipment video, edited to sell the rental","Raw phone clip vs the edit")+
    '<div class="demo-grid"><div><div class="fx-video"><img class="v15-img fx-raw" src="/images/img-78af45cd2927.webp" alt="'+esc(P.machine)+' walkaround frame">'+
    '<span class="ba-tag v15-tag" style="left:14px">Raw phone footage</span><div class="cap v15-cap" style="display:none"></div>'+
    '<button type="button" class="btn play v15-play">▶ Play the edit</button></div>'+
    '<div class="fx-actions"><button type="button" class="mini-btn v15-captions">Captions: off</button>'+
    '<div class="seg v15-fmt"><button type="button" class="on">16:9 website</button><button type="button">9:16 reels</button><button type="button">1:1 Google</button></div></div></div>'+
    '<div><p class="fx-lede">Your phone footage, edited with captions, your rates and a quote call-to-action — for the website, Google profile and socials.</p>'+
    counters([["0","clips edited this month","c"],["3","formats per clip","f"],["0","quote clicks from video","q"]])+
    '<div class="owner-note v15-note" style="display:none"></div></div></div>';
    var playing=false,capOn=false,fmt="16:9 website";
    el.querySelector(".v15-captions").addEventListener("click",function(){
      capOn=!capOn;this.textContent="Captions: "+(capOn?"on":"off");
      el.querySelector(".v15-cap").style.display=capOn?"block":"none";});
    segBind(el,".v15-fmt",function(b){fmt=b.textContent;
      var v=el.querySelector(".fx-video");
      v.style.aspectRatio=fmt.indexOf("9:16")===0?"9/12":fmt.indexOf("1:1")===0?"1/1":"16/10";
      v.style.maxWidth=fmt.indexOf("9:16")===0?"340px":"";v.style.margin=fmt.indexOf("9:16")===0?"0 auto":"";
      toast("Same edit, reframed for "+fmt+".");});
    el.querySelector(".v15-play").addEventListener("click",function(){
      if(playing)return;playing=true;this.style.display="none";
      var img=el.querySelector(".v15-img"),cap=el.querySelector(".v15-cap");
      img.classList.remove("fx-raw");el.querySelector(".fx-video").classList.add("playing");
      el.querySelector(".v15-tag").textContent="Edited · "+P.client;
      if(!capOn){capOn=true;el.querySelector(".v15-captions").textContent="Captions: on";cap.style.display="block";}
      caps.forEach(function(c,i){later(function(){cap.textContent=c;},1500*i);});
      later(function(){setCount(el,"c",4);setCount(el,"q",17);
        showNote(el,".v15-note","<b>Counted per clip:</b> views and quote clicks on the website, Google profile and socials. Four machines filmed in one yard visit, edited into a month of posts.");
        toast("That is the edit style — your machines, your rates, captioned.");},1500*caps.length);
    });
  };

  /* 16 — Seasonal pages: season switcher changes page + machine + form */
  DEMOS.seasonal2=function(el){
    var seasons={
      Spring:{machine:P.machine,img:"/images/img-78af45cd2927.webp",line:"Ground-breaking season.",note:"Excavators and skid steers for spring site work in "+P.city+".",rate:P.rate},
      Summer:{machine:"Generator 20 kW",img:"/images/img-f596196ea1bd.webp",line:"Power through the heat.",note:"Towable power for summer events, sites and outages in "+P.city+".",rate:240},
      Autumn:{machine:"Dump trailer 14 ft",img:"/images/img-a08fcbc3b10a.webp",line:"Clear it before winter.",note:"Hauling and clean-up trailers for autumn yard work in "+P.city+".",rate:150},
      Winter:{machine:"Scissor lift 26 ft",img:"/images/img-47def10025c0.webp",line:"Indoor work, sorted.",note:"Electric lifts for winter warehouse and fit-out work in "+P.city+".",rate:195}};
    el.innerHTML=stageHead("One season, one machine, one form","Switch the season")+
    '<div class="seg s16-seg" style="margin-bottom:18px">'+Object.keys(seasons).map(function(s,i){
      return '<button type="button" data-s="'+s+'" class="'+(i===0?"on":"")+'">'+s+"</button>";}).join("")+"</div>"+
    '<div class="browser"><div class="browser-bar"><i></i><i></i><i></i><span class="s16-url"></span></div>'+
    '<div class="new-site" style="position:relative;min-height:340px"><img class="s16-img" src="" alt=""><div class="ns-in">'+
    '<div class="kicker s16-kick" style="color:var(--sand)"></div><h5 class="s16-h" style="margin-top:12px"></h5><p class="s16-p"></p>'+
    '<button type="button" class="btn s16-cta">Request my quote</button></div></div></div>'+
    '<div class="owner-note s16-note" style="display:none"></div>'+
    '<p style="margin-top:16px;font-size:14.5px;color:var(--mut);line-height:1.6">Built before the season starts, one page per seasonal machine, found on Google for exactly that search. Requests counted per page — you see what each season brought.</p>';
    var cur="Spring";
    function render(){var s=seasons[cur];
      el.querySelector(".s16-url").textContent=s.machine.toLowerCase().replace(/[^a-z0-9]+/g,"-")+"-rental-"+P.city.toLowerCase().replace(/[^a-z0-9]+/g,"-")+" · "+P.client;
      el.querySelector(".s16-img").src=s.img;
      el.querySelector(".s16-kick").textContent=P.city+" · "+cur.toLowerCase();
      el.querySelector(".s16-h").innerHTML=esc(s.machine)+'<br><span class="serif">'+esc(s.line)+"</span>";
      el.querySelector(".s16-p").textContent=s.note+" "+money(s.rate)+"/day · delivery across "+P.city+" · quote in 60 seconds, confirmed by a human.";
      el.querySelector(".s16-cta").textContent="Request the "+s.machine;}
    segBind(el,".s16-seg",function(b){cur=b.dataset.s;render();});
    el.querySelector(".s16-cta").addEventListener("click",function(){
      var s=seasons[cur];var n=addQuote("seasonal","Seasonal page visitor",s.machine,cur+" page · "+money(s.rate)+"/day");
      showNote(el,".s16-note","<b>"+cur+" request captured:</b> "+esc(s.machine)+" quote started from the seasonal page — CRM card #"+n+", counted against the "+cur.toLowerCase()+" page so you know exactly what the season earned.");
      toast(cur+" quote request captured and counted.");});
    render();
  };

  /* 17 — Fleet catalogue: search, filter, machine detail, quote */
  DEMOS.catalogue2=function(el){
    var fl=fleet(),tag="All",q="";
    var tags=["All"].concat(fl.map(function(f){return f.tag;}).filter(function(v,i,a){return a.indexOf(v)===i;}));
    el.innerHTML=stageHead("Every machine, its own page","Search the fleet")+
    '<input class="fx-search c17-q" type="search" placeholder="Search machines — try “lift” or “trailer”…" aria-label="Search fleet">'+
    '<div class="seg c17-tags" style="margin-bottom:20px">'+tags.map(function(t,i){
      return '<button type="button" data-t="'+esc(t)+'" class="'+(i===0?"on":"")+'">'+esc(t)+"</button>";}).join("")+"</div>"+
    '<div class="fleet-grid c17-grid"></div><div class="owner-note c17-note" style="display:none"></div>';
    function render(){
      var list=fl.filter(function(f){return (tag==="All"||f.tag===tag)&&(f.name+" "+f.spec).toLowerCase().indexOf(q)>-1;});
      el.querySelector(".c17-grid").innerHTML=list.length?list.map(function(f){
        var i=fl.indexOf(f);
        return '<div class="machine"><img src="'+f.img+'" alt="'+esc(f.name)+'"><div class="m-in"><span class="pill wait">'+esc(f.tag)+'</span><h5 style="margin-top:10px">'+esc(f.name)+'</h5><p>'+esc(f.spec)+'</p><p><span class="rate">'+money(f.rate)+'/day</span> · weekly rate · delivery in '+esc(P.city)+'</p><button type="button" class="mini-btn c17-req" data-i="'+i+'">Request quote</button></div></div>';
      }).join(""):'<p style="color:var(--mut);font-size:15px">No machine matches — the catalogue page offers the closest alternative and a call button instead of a dead end.</p>';
      el.querySelectorAll(".c17-req").forEach(function(b){b.addEventListener("click",function(){
        var f=fl[+b.dataset.i];var n=addQuote("catalogue","Catalogue visitor",f.name,money(f.rate)+"/day · page request");
        showNote(el,".c17-note","<b>"+esc(f.name)+"</b> — "+money(f.rate)+"/day. Quote desk opened pre-filled, CRM card #"+n+" created, request counted against this machine's page. Pages like this are what Google ranks for “"+esc(f.name.toLowerCase())+" rental "+esc(P.city)+".”");
        el.querySelector(".c17-note").scrollIntoView({behavior:"smooth",block:"nearest"});});});
    }
    el.querySelector(".c17-q").addEventListener("input",function(){q=this.value.trim().toLowerCase();render();});
    segBind(el,".c17-tags",function(b){tag=b.dataset.t;render();});
    render();
  };

  /* 18 — Integration glue: toggle connections, manual steps drop */
  DEMOS.integration2=function(el){
    var links=[
      ["Quote desk → CRM board","Every request becomes a pipeline card automatically.",6],
      ["CRM → Texting","Follow-ups and review asks send themselves.",5],
      ["Booking → Dispatch board","Held machines appear on the board, no whiteboard.",4],
      ["Return → Accounting","Invoice and payment link generated on check-in.",5],
      ["Google profile → Quote page","Maps “Get a quote” lands on the 60-second desk.",3]];
    var on=links.map(function(){return false;});
    el.innerHTML=stageHead("Your tools, finally talking","Connect them, one by one")+
    '<div class="diagram"><div class="node">Quote desk<small>website + chat</small></div><span class="wire">→</span><div class="node core">'+esc(P.client)+' hub<small>one pipeline</small></div><span class="wire">→</span><div class="node">Texting · Dispatch · Accounting<small>no re-typing</small></div></div>'+
    counters([["23","manual re-typing steps / rental","m"],["0","systems connected","c"],["0","data flows automatic","f"]])+
    links.map(function(l,i){
      return '<button type="button" class="fx-toggle i18-t" data-i="'+i+'"><span class="sw"></span><span><b>'+esc(l[0])+'</b><small>'+esc(l[1])+" Removes "+l[2]+" manual steps.</small></span></button>";}).join("")+
    '<div class="owner-note i18-note" style="display:none"></div>';
    function render(){
      var manual=23,conn=0;
      on.forEach(function(v,i){if(v){manual-=links[i][2];conn++;}});
      setCount(el,"m",manual);setCount(el,"c",conn+" / 5");setCount(el,"f",conn);
      if(conn===5)showNote(el,".i18-note","<b>Fully wired on your accounts.</b> A quote request becomes a pipeline card, a text thread, a dispatch entry and — when booked — an invoice. Your team confirms and serves; the copying is gone.");
      else if(conn>0)showNote(el,".i18-note","<b>"+conn+" of 5 connected.</b> Manual steps per rental already down to "+manual+". Each connection is counted and monitored — if a flow breaks, we know before you do.");
    }
    el.querySelectorAll(".i18-t").forEach(function(b){b.addEventListener("click",function(){
      var i=+b.dataset.i;on[i]=!on[i];b.classList.toggle("on",on[i]);render();
      if(on[i])toast(links[i][0]+" — data now flows by itself.");});});
    render();
  };

  /* 19 — Dispatch board: columns, move machines, call list */
  DEMOS.dispatch2=function(el){
    var cols=["Available","Out on rent","Due back / overdue"];
    var units=[
      {name:P.machine+" #12",who:"Hartman Builders · "+P.city,col:2,note:"Due back today 4pm"},
      {name:"Skid steer #7",who:"Rivera Concrete",col:1,note:"Returns Thu"},
      {name:"Telehandler #3",who:"Yard — row B",col:0,note:"Inspected, ready"},
      {name:"Scissor lift #9",who:"Oakline Homes",col:2,note:"Overdue 1 day"},
      {name:"Dump trailer #5",who:"Yard — row A",col:0,note:"Ready"},
      {name:"Generator #2",who:"Summit Framing",col:1,note:"Returns Fri"}];
    STATE.bookings.forEach(function(b){units.push({name:b.machine+" · new booking",who:b.who,col:1,note:"Booked in this demo"});});
    el.innerHTML=stageHead("Dispatch board — "+esc(P.client),"Move a machine")+
    counters([["2","available now","a"],["0","on the call list","c"],["0","returns checked in","r"]])+
    '<div class="kanban fx-kanban3">'+cols.map(function(c,i){
      return '<div class="kcol" data-col="'+i+'"><h5>'+c+'</h5><div class="kdrop"></div></div>';}).join("")+"</div>"+
    '<div class="owner-note d19-note" style="display:none"></div>'+
    '<p style="margin-top:16px;font-size:14.5px;color:var(--mut);line-height:1.6">The counter answers “is it available?” in seconds. Overdue units flag themselves onto the call list — tap <strong>Call list</strong> actions to work it.</p>';
    var returned=0;
    function render(){
      el.querySelectorAll(".kdrop").forEach(function(d){d.innerHTML="";});
      units.forEach(function(u,idx){
        var d=el.querySelector('.kcol[data-col="'+u.col+'"] .kdrop');
        var card=document.createElement("div");card.className="kcard";
        var action=u.col===2?'<button type="button" data-a="ret">Mark returned</button> <button type="button" data-a="call">Call renter</button>':
                   u.col===1?'<button type="button" data-a="due">Mark due back</button>':
                   '<button type="button" data-a="out">Dispatch</button>';
        card.innerHTML="<b>"+esc(u.name)+"</b><p>"+esc(u.who)+" · "+esc(u.note)+"</p>"+action;
        card.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){
          var a=b.dataset.a;
          if(a==="ret"){u.col=0;u.who="Yard — just returned";u.note="Photo check done";returned++;setCount(el,"r",returned);
            toast(u.name+" returned and available.");}
          else if(a==="call"){u.note="Called — returning by 5pm, confirmed";toast("Call logged on "+u.name+" — renter confirmed 5pm.");}
          else if(a==="due"){u.col=2;u.note="Due back today";}
          else if(a==="out"){u.col=1;u.who="Next booking · "+P.city;u.note="Dispatched just now";}
          render();
        });});
        d.appendChild(card);
      });
      setCount(el,"a",units.filter(function(u){return u.col===0;}).length);
      setCount(el,"c",units.filter(function(u){return u.col===2;}).length);
      if(returned>0)showNote(el,".d19-note","<b>Board is the truth:</b> returns check in with photos, availability updates everywhere — website, quote desk and counter see the same board.");
    }
    render();
  };

  /* 20 — Monthly GBP/review operation: calendar, check off, counted report */
  DEMOS.monthly20=function(el){
    var tasks={2:"Google post — "+P.machine+" ready",5:"Reply to new reviews",9:"Q&A — delivery area",12:"Fleet photos refresh",
      16:"Google post — weekend availability",19:"Reply to new reviews",23:"Services + hours audit",26:"Q&A — weekly rates",30:"Monthly counted report"};
    var done={};
    el.innerHTML=stageHead("Monthly Google & review operation","Work the month")+
    '<p class="fx-lede" style="margin-bottom:8px">A profile fixed once decays. This is the monthly rhythm that keeps '+esc(P.client)+' visible in '+esc(P.city)+' — tap a task day to complete it.</p>'+
    counters([["0 / 9","tasks done this month","t"],["127","reviews, all replied to","r"],["0","profile actions counted","a"]])+
    '<div class="fx-cal m20-cal" style="grid-template-columns:repeat(7,1fr)">'+
    ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(function(d){return "<span>"+d+"</span>";}).join("")+
    Array.from({length:30},function(_,i){var d=i+1;
      return tasks[d]?'<button type="button" data-d="'+d+'" title="'+esc(tasks[d])+'">'+d+"<br><small style='font-size:9.5px;line-height:1.2;display:block'>"+esc(tasks[d].split(" — ")[0])+"</small></button>":"<span>"+d+"</span>";}).join("")+"</div>"+
    '<div class="owner-note m20-note" style="display:none"></div>';
    el.querySelectorAll(".m20-cal button").forEach(function(b){b.addEventListener("click",function(){
      var d=b.dataset.d;
      if(done[d])return;done[d]=true;b.classList.add("done");b.innerHTML=d+" ✓";
      var n=Object.keys(done).length;
      setCount(el,"t",n+" / 9");setCount(el,"a",n*14);
      showNote(el,".m20-note","<b>"+esc(tasks[d])+" — done.</b> "+(n===9?
        "Month complete. Counted report: 9/9 tasks, every review replied to, profile actions tallied from your own Google account. Nothing promised, everything shown.":
        n+" of 9 done. Each task is logged; the month-end report counts posts, replies, Q&A and profile actions."));
      if(n===9)toast("Month complete — counted report ready.");
    });});
  };

  /* 21 — AI-search visibility: ask, fix, cited */
  DEMOS.aisearch2=function(el){
    el.innerHTML=stageHead("What AI search says about "+esc(P.city),"Ask it, then fix it")+
    '<div class="demo-grid"><div><p class="fx-lede">Renters increasingly ask an AI assistant instead of scrolling Google. If the AI cannot verify your yard, machines and rates, you do not exist in that answer.</p>'+
    '<div class="fx-actions"><button type="button" class="btn dark ai21-ask">Ask the AI today</button><button type="button" class="mini-btn ai21-fix" style="align-self:center" disabled>Apply the fix pack</button></div>'+
    '<div class="owner-note ai21-note" style="display:none"></div></div>'+
    '<div class="chatbox"><div class="chat-head"><b>AI assistant</b><span>● answering</span></div><div class="chat-log ai21-log"><div class="bub them" style="align-self:center;background:none;color:var(--mut);font-size:13px">Press “Ask the AI today”</div></div></div></div>';
    var log=el.querySelector(".ai21-log"),fixed=false;
    function ask(after){
      log.innerHTML='<div class="bub me">Where can I rent a mini excavator in '+esc(P.city)+' this week?</div>';
      later(function(){
        log.insertAdjacentHTML("beforeend",after?
          '<div class="bub them">In '+esc(P.city)+', <strong>'+esc(P.client)+'</strong> lists the '+esc(P.machine)+' at '+money(P.rate)+'/day with delivery and a 60-second online quote. Rated 4.9 across 127 reviews. Want me to open their quote page?</div>':
          '<div class="bub them">A few national chains serve '+esc(P.city)+' — here are the nearest locations and phone numbers…</div><div class="bub them" style="background:#f6cfc4;color:#8c3520"><strong>'+esc(P.client)+' is not mentioned.</strong> The AI cannot verify the yard, its machines or its rates.</div>');
        log.scrollTop=log.scrollHeight;
      },700);
    }
    el.querySelector(".ai21-ask").addEventListener("click",function(){
      ask(fixed);
      if(!fixed){el.querySelector(".ai21-fix").disabled=false;
        showNote(el,".ai21-note","<b>That is the gap.</b> Entity, catalogue pages and Google profile are too thin for AI to cite. Apply the fix pack and ask again.");}
    });
    el.querySelector(".ai21-fix").addEventListener("click",function(){
      fixed=true;this.disabled=true;this.textContent="Fix pack applied ✓";
      el.querySelector(".ai21-ask").textContent="Ask the AI again";
      showNote(el,".ai21-note","<b>Fix pack:</b> verified entity, machine pages with rates, complete Google profile, review depth. Checked monthly — citations counted, never guaranteed. Now ask again.");
      toast("Fix pack applied — ask the AI again.");
    });
  };

  /* 22 — Past-renter reactivation: list, send, replies/bookings */
  DEMOS.react22=function(el){
    var renters=[
      ["Marcus · Hartman Builders",P.machine+" · last spring","Not contacted"],
      ["D. Whitfield","Dump trailer · 8 months ago","Not contacted"],
      ["Alvarez Landscaping","Plate compactor · last summer","Not contacted"],
      ["Oakline Homes","Scissor lift · 5 months ago","Not contacted"],
      ["Rivera Concrete","Skid steer · 11 months ago","Not contacted"],
      ["Summit Framing","Telehandler · 7 months ago","Not contacted"]];
    el.innerHTML=stageHead("Past renters, reactivated","Send the campaign")+
    '<p class="fx-lede" style="margin-bottom:8px">Your cheapest rentals are people who already rented from '+esc(P.client)+'. Cleaned list, opt-outs honored, one useful message — not spam.</p>'+
    counters([["6","past renters, cleaned","l"],["0","contacted","c"],["0","replies / re-booked","r"]])+
    '<div class="fx-card r22-list"></div>'+
    '<div class="fx-actions"><button type="button" class="btn dark r22-send">Send: “Your machine is ready again”</button></div>'+
    '<div class="owner-note r22-note" style="display:none"></div>';
    function render(){el.querySelector(".r22-list").innerHTML=renters.map(function(r){
      var cls=r[2].indexOf("Booked")===0?"in":r[2].indexOf("Replied")===0?"in":r[2]==="Not contacted"?"wait":"out";
      return '<div class="fx-row"><div><b>'+esc(r[0])+'</b><small>'+esc(r[1])+'</small></div><span class="pill '+cls+'">'+esc(r[2])+"</span></div>";}).join("");}
    render();
    var sent=false;
    el.querySelector(".r22-send").addEventListener("click",function(){
      if(sent)return;sent=true;this.disabled=true;this.textContent="Campaign sending…";
      renters.forEach(function(r,i){later(function(){r[2]="Message sent";setCount(el,"c",i+1);render();},450*(i+1));});
      later(function(){renters[0][2]="Replied — needs it Friday";renters[3][2]="Replied — quote please";setCount(el,"r",2);render();},3400);
      later(function(){renters[0][2]="Booked ✓ "+P.machine;setCount(el,"r","2 / 1");
        el.querySelector(".r22-send").textContent="Campaign complete";
        showNote(el,".r22-note","<b>Honest numbers:</b> 6 contacted → 2 replies → 1 re-booked, counted and reported. One reminder goes to non-openers only; opt-outs are honored instantly.");
        toast("A past renter just re-booked — cheapest rental you will ever win.");render();},4600);
    });
  };

  /* 23 — Overdue invoices: aging list, reminders, paid flips */
  DEMOS.overdue23=function(el){
    var inv=[
      {no:"#2241",who:"Hartman Builders",what:"Skid steer · 1 week",amt:money(665),age:"Due Friday",status:"Not due yet",cls:"wait"},
      {no:"#2198",who:"Oakline Homes",what:"Scissor lift · 3 days",amt:money(195*3+95),age:"7 days overdue",status:"Overdue",cls:"due"},
      {no:"#2140",who:"D. Whitfield",what:"Dump trailer · weekend",amt:money(150*2+95),age:"21 days overdue",status:"Overdue",cls:"due"},
      {no:"#2214",who:"Hartman Builders",what:P.machine+" · 2 days",amt:money(P.rate*2+95),age:"Paid on time",status:"Paid",cls:"in"}];
    el.innerHTML=stageHead("Overdue invoices, chased politely","Send the reminders")+
    '<p class="fx-lede" style="margin-bottom:8px">Cash sitting in other people\'s accounts. Polite, escalating reminders with a payment link — and automation stops the second a human replies.</p>'+
    counters([["2","invoices overdue","o"],["0","reminders sent","s"],["0","paid after reminder","p"]])+
    '<div class="fx-card o23-list"></div>'+
    '<div class="fx-actions"><button type="button" class="btn dark o23-run">Send polite reminders</button></div>'+
    '<div class="owner-note o23-note" style="display:none"></div>';
    function render(){el.querySelector(".o23-list").innerHTML=inv.map(function(v){
      return '<div class="fx-row"><div><b>'+v.no+" · "+esc(v.who)+'</b><small>'+esc(v.what)+" · "+v.amt+" · "+v.age+'</small></div><span class="pill '+v.cls+'">'+esc(v.status)+"</span></div>";}).join("");}
    render();
    var ran=false;
    el.querySelector(".o23-run").addEventListener("click",function(){
      if(ran)return;ran=true;this.disabled=true;this.textContent="Reminders sending…";
      later(function(){inv[1].status="Reminder sent · payment link";inv[1].cls="wait";setCount(el,"s",1);render();},700);
      later(function(){inv[2].status="Firmer reminder · owner copied";inv[2].cls="wait";setCount(el,"s",2);render();},1500);
      later(function(){inv[1].status="Paid ✓";inv[1].cls="in";inv[1].age="Paid after reminder";setCount(el,"p",1);setCount(el,"o",1);render();},2700);
      later(function(){inv[2].status="Replied — dispute → human";inv[2].cls="out";render();
        el.querySelector(".o23-run").textContent="Reminders complete";
        showNote(el,".o23-note","<b>Counted:</b> 2 reminders → 1 paid, 1 dispute handed to a human instantly (automation stopped). Aging report weekly — who owes "+esc(P.client)+", since when, what happened next.");},3900);
    });
  };

  /* 24 — Fraud-proof checkout: step-by-step verify, approve/flag */
  DEMOS.fraud2=function(el){
    var steps=[
      ["ID verified","Renter identity checked by a verification provider — we never touch or store ID documents."],
      ["E-signed agreement","Rental terms signed digitally before release, stored with the order."],
      ["Card hold placed","Security hold authorized on the renter's card, released on clean return."],
      ["Insurance on file","COI read automatically; expiry flagged before dispatch."]];
    var state=steps.map(function(){return "pending";});
    el.innerHTML=stageHead("Fraud-proof checkout","Run a checkout, step by step")+
    '<p class="fx-lede" style="margin-bottom:14px">A first-time renter wants the '+esc(P.machine)+' today. Release it safely — approve each check, or flag one and see the machine stay put.</p>'+
    '<div class="demo-grid"><div class="f24-steps">'+steps.map(function(s,i){
      return '<div class="check-step" data-i="'+i+'"><div class="ck">✓</div><div style="flex:1"><h5>'+s[0]+'</h5><p>'+s[1]+'</p>'+
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="mini-btn f24-ok" data-i="'+i+'">Verify ✓</button><button type="button" class="mini-btn f24-flag" data-i="'+i+'" style="border-color:var(--terra);color:var(--terra)">Flag problem</button></div></div></div>';}).join("")+"</div>"+
    '<div><div class="fx-card"><h4>Release decision</h4><div class="fx-score" style="font-size:clamp(30px,4vw,44px)"><span class="f24-verdict">Waiting</span></div>'+
    '<div class="fx-progress"><i class="f24-bar"></i></div><p class="f24-txt">0 of 4 checks verified. The '+esc(P.machine)+' does not move until all four pass.</p></div>'+
    '<div class="owner-note f24-note" style="display:none"></div></div></div>';
    function render(){
      var ok=state.filter(function(s){return s==="ok";}).length;
      var flagged=state.indexOf("flag")>-1;
      el.querySelector(".f24-bar").style.width=(ok/4*100)+"%";
      el.querySelector(".f24-verdict").textContent=flagged?"Held — flagged":ok===4?"Release ✓":"Waiting";
      el.querySelector(".f24-verdict").style.color=flagged?"var(--terra)":ok===4?"#2e5b33":"var(--pine)";
      el.querySelector(".f24-txt").textContent=flagged?"A check failed — machine held, owner notified with the reason. No argument at the counter.":
        ok+" of 4 checks verified."+(ok===4?" Machine released safely; hold and paperwork on file.":" The "+P.machine+" does not move until all four pass.");
      if(ok===4&&!flagged)showNote(el,".f24-note","<b>Checkout complete and counted.</b> Every release logged; blocked releases reported with the reason. ID documents are verified by the provider and never stored by us.");
      if(flagged)showNote(el,".f24-note","<b>Flagged and held.</b> That is the system earning its keep — one prevented theft or write-off pays for years of checkouts. Tap Verify to clear it if the renter fixes the issue.");
    }
    el.querySelectorAll(".f24-ok").forEach(function(b){b.addEventListener("click",function(){
      var i=+b.dataset.i;state[i]="ok";
      el.querySelector('.check-step[data-i="'+i+'"]').classList.add("done");render();});});
    el.querySelectorAll(".f24-flag").forEach(function(b){b.addEventListener("click",function(){
      var i=+b.dataset.i;state[i]="flag";
      el.querySelector('.check-step[data-i="'+i+'"]').classList.remove("done");render();
      toast("Flagged — machine held, owner notified.");});});
    render();
  };

  /* 25 — Damage-proof handover: checklist, flag damage, claim pack */
  DEMOS.damage2=function(el){
    var points=["Bucket edge + teeth","Cab glass","Tracks / tires","Hydraulic hoses","Fuel + hour meter"];
    var phase="out",checks={},flagged={};
    el.innerHTML=stageHead("Damage-proof handover","Inspect it yourself")+
    '<div class="demo-grid"><div style="position:relative;border-radius:16px;overflow:hidden"><img src="/images/img-78af45cd2927.webp" alt="'+esc(P.machine)+' inspection photo" style="width:100%;aspect-ratio:4/3;object-fit:cover">'+
    '<span class="ba-tag d25-tag" style="left:14px">Handover · Tue 8:02am</span>'+
    '<span style="position:absolute;left:34%;top:52%;width:26px;height:26px;border-radius:50%;background:var(--terra);color:#fff;display:grid;place-items:center;font-weight:800;font-size:13px;border:2px solid #fff">1</span>'+
    '<span style="position:absolute;left:68%;top:30%;width:26px;height:26px;border-radius:50%;background:var(--terra);color:#fff;display:grid;place-items:center;font-weight:800;font-size:13px;border:2px solid #fff">2</span></div>'+
    '<div><div class="seg d25-seg" style="margin-bottom:16px"><button type="button" data-p="out" class="on">Handover photos</button><button type="button" data-p="in">Return photos</button></div>'+
    '<div class="fx-card d25-list"></div>'+
    '<div class="fx-actions"><button type="button" class="btn dark d25-pack" disabled>Generate claim pack</button></div>'+
    '<div class="owner-note d25-note" style="display:none"></div></div></div>';
    function render(){
      el.querySelector(".d25-tag").textContent=phase==="out"?"Handover · Tue 8:02am":"Return · Thu 3:47pm";
      el.querySelector(".d25-list").innerHTML=points.map(function(p,i){
        var key=phase+"-"+i, done=checks[key], flag=flagged[key];
        return '<div class="fx-row"><div><b>'+(i+1)+". "+p+'</b><small>'+(flag?"New damage flagged vs handover photo":done?"Photo taken · timestamped · renter signed":"Not photographed yet")+'</small></div>'+
        '<span style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="mini-btn d25-photo" data-i="'+i+'">'+(done?"✓ Photo":"Take photo")+"</button>"+
        (phase==="in"?'<button type="button" class="mini-btn d25-flag" data-i="'+i+'" style="border-color:var(--terra);color:var(--terra)">'+(flag?"Flagged":"Flag damage")+"</button>":"")+"</span></div>";
      }).join("");
      el.querySelectorAll(".d25-photo").forEach(function(b){b.addEventListener("click",function(){
        checks[phase+"-"+b.dataset.i]=true;render();updatePack();});});
      el.querySelectorAll(".d25-flag").forEach(function(b){b.addEventListener("click",function(){
        var k="in-"+b.dataset.i;flagged[k]=!flagged[k];checks[k]=true;render();updatePack();});});
    }
    function updatePack(){
      var outDone=points.every(function(_,i){return checks["out-"+i];});
      var inDone=points.every(function(_,i){return checks["in-"+i];});
      var btn=el.querySelector(".d25-pack");
      btn.disabled=!(outDone&&inDone);
      btn.textContent=btn.disabled?"Photograph all 5 points, both ways":"Generate claim pack";
      if(outDone&&phase==="out")showNote(el,".d25-note","<b>Handover complete.</b> Switch to Return photos — same five angles, Thursday 3:47pm. Flag anything new.");
    }
    segBind(el,".d25-seg",function(b){phase=b.dataset.p;render();updatePack();});
    el.querySelector(".d25-pack").addEventListener("click",function(){
      var flags=points.filter(function(_,i){return flagged["in-"+i];});
      showNote(el,".d25-note","<b>Claim pack generated:</b> before/after photos of all 5 points, timestamps, renter signatures"+(flags.length?(", flagged: "+flags.join(", ")+". Settled with evidence, deposit hold applied fairly."):" — no new damage, deposit hold released in full. That fairness is why renters come back."));
      toast("Claim pack ready — evidence, not arguments.");});
    render();updatePack();
  };

  /* 26 — Utilisation audit: bars, idle flags, promote/sell toggles */
  DEMOS.util2=function(el){
    var rows=[
      {name:P.machine,pct:82,rec:"Promote — your earner",rate:P.rate},
      {name:"Skid steer loader",pct:64,rec:"Healthy",rate:285},
      {name:"Telehandler 5K",pct:47,rec:"Push to framers",rate:425},
      {name:"Scissor lift 26 ft",pct:31,rec:"Seasonal push",rate:195},
      {name:"Generator 20 kW",pct:18,rec:"Idle — sell or bundle",rate:240},
      {name:"Plate compactor",pct:55,rec:"Healthy",rate:95}];
    var decisions={};
    el.innerHTML=stageHead("Fleet utilisation — from your own data","Decide each machine")+
    '<p class="fx-lede" style="margin-bottom:14px">Last 90 days at '+esc(P.client)+' (illustrative). Which machines earn, which to promote, which to move on — from rental history, not guesswork. Explicitly not dynamic pricing.</p>'+
    '<div class="bars u26-bars">'+rows.map(function(r,i){
      return '<div class="bar-row"><span><strong>'+esc(r.name)+'</strong></span><div class="bar"><i data-w="'+r.pct+'" class="'+(r.pct<35?"low":"")+'"></i></div><span>'+r.pct+"% · "+esc(r.rec)+"</span></div>"+
      '<div style="display:flex;gap:8px;margin:-6px 0 4px 186px;flex-wrap:wrap" class="u26-acts" data-i="'+i+'">'+
      ["Promote","Hold","Sell / bundle"].map(function(d){return '<button type="button" class="mini-btn u26-dec" data-i="'+i+'" data-d="'+d+'">'+d+"</button>";}).join("")+"</div>";
    }).join("")+"</div>"+
    '<div class="owner-note u26-note" style="display:none"></div>';
    later(function(){el.querySelectorAll(".bar i").forEach(function(b){b.style.width=b.dataset.w+"%";});},150);
    el.querySelectorAll(".u26-dec").forEach(function(b){b.addEventListener("click",function(){
      var i=+b.dataset.i;decisions[i]=b.dataset.d;
      el.querySelectorAll('.u26-acts[data-i="'+i+'"] .u26-dec').forEach(function(x){
        x.style.background=x===b?"var(--pine)":"";x.style.color=x===b?"#f6f1e7":"";});
      var idle=rows.filter(function(r){return r.pct<35;});
      var idleDays=idle.reduce(function(a,r){return a+Math.round(90*(1-r.pct/100));},0);
      showNote(el,".u26-note","<b>"+esc(rows[i].name)+" → "+esc(b.dataset.d)+".</b> Audit view: "+idle.length+" machines under 35% utilisation sat idle ~"+idleDays+" machine-days last quarter. Decisions logged; next quarter's audit shows whether promoting or selling actually moved the number.");
    });});
  };

  /* 27 — Used-equipment sale pack: listing builder + publish */
  DEMOS.used2=function(el){
    el.innerHTML=stageHead("Used equipment, listed to sell","Build the listing")+
    '<div class="demo-grid"><div>'+
    '<div class="field"><label>Machine</label><input class="u27-name" type="text" value="Telehandler 5K — 2019"></div>'+
    '<div class="field"><label>Hours</label><input class="u27-hrs" type="text" value="4,120 hrs"></div>'+
    '<div class="field"><label>Condition notes</label><textarea class="u27-notes" rows="3">Foam-filled tires · full service records · walkaround video included</textarea></div>'+
    '<div class="field"><label>Photos + video</label><div class="seg u27-media"><button type="button" class="on">12 photos + walkaround video</button><button type="button">Photos only</button></div></div>'+
    '<div class="fx-actions"><button type="button" class="btn dark u27-publish">Publish listing</button></div>'+
    '<div class="owner-note u27-note" style="display:none"></div></div>'+
    '<div><div class="machine"><img src="/images/img-289939f87a11.webp" alt="Used telehandler for sale"><div class="m-in">'+
    '<span class="pill due u27-badge">Draft listing</span><h5 class="u27-title" style="margin-top:10px"></h5><p class="u27-body"></p>'+
    '<p><span class="rate">Price on request</span> · financing guidance available · delivery in '+esc(P.country)+'</p>'+
    '<div class="field" style="margin-top:14px"><label>Buyer inquiry</label><input class="u27-buyer" type="text" placeholder="e.g. Dana from Summit Framing — can I see it Saturday?"></div>'+
    '<button type="button" class="mini-btn u27-inquire">Send inquiry</button></div></div></div></div>';
    function render(){
      el.querySelector(".u27-title").textContent=el.querySelector(".u27-name").value||"Used machine";
      el.querySelector(".u27-body").textContent=(el.querySelector(".u27-hrs").value||"")+" · "+(el.querySelector(".u27-notes").value||"")+" · sold by "+P.client+", "+P.city+".";
    }
    ["u27-name","u27-hrs","u27-notes"].forEach(function(c){
      el.querySelector("."+c).addEventListener("input",render);});
    segBind(el,".u27-media",function(){});
    el.querySelector(".u27-publish").addEventListener("click",function(){
      this.disabled=true;this.textContent="Published ✓";
      el.querySelector(".u27-badge").textContent="For sale · ex-rental · live";
      el.querySelector(".u27-badge").className="pill in u27-badge";
      showNote(el,".u27-note","<b>Listing live</b> on your site, Google profile and marketplaces — photos, walkaround video, service history. Inquiries counted per machine; days-to-sale tracked honestly.");
      toast("Listing published — inquiries land in one inbox.");});
    el.querySelector(".u27-inquire").addEventListener("click",function(){
      var v=el.querySelector(".u27-buyer").value.trim()||"Dana from Summit Framing";
      showNote(el,".u27-note","<b>Inquiry delivered to "+esc(P.client)+":</b> “"+esc(v)+"” — with the listing attached and a viewing slot offered. Counted against this machine.");
      toast("Buyer inquiry delivered and counted.");});
    render();
  };

  /* 28 — Rental CRM: pipeline, move cards, due badges, history, shared quotes */
  DEMOS.crm2=function(el){
    var cols=["Inquiry","Quote sent","Follow-up due","Booked"];
    var cards=[
      ["Rivera Concrete","Skid steer · 1 week",1,"Rented 6× · pays on time"],
      ["Oakline Homes","Scissor lift · 3 days",1,"Rented 3× · COI on file"],
      ["D. Whitfield","Dump trailer · weekend",2,"Rented 1× · follow-up Day 3"],
      ["Summit Framing","Telehandler · 5 days",2,"Rented 9× · account terms"],
      ["Alvarez Landscaping","Plate compactor · 1 day",3,"Rented 4× · review left ★★★★★"]];
    STATE.quotes.forEach(function(q){cards.unshift([q.name,q.machine+" · "+q.detail,q.col||0,"Arrived via "+q.source+" in this demo"]);});
    el.innerHTML=stageHead("The quote pipeline board","Drag a card — or tap Advance")+
    counters([[cards.length,"live opportunities","n"],[cards.filter(function(c){return c[2]===2;}).length,"follow-ups due","d"],[STATE.quotes.length,"arrived from demos above","s"]])+
    '<div class="kanban">'+cols.map(function(c,i){return '<div class="kcol" data-col="'+i+'"><h5>'+c+'</h5><div class="kdrop"></div></div>';}).join("")+"</div>"+
    '<div class="owner-note crm28-note" style="display:none"></div>'+
    '<p style="margin-top:16px;font-size:14.5px;color:var(--mut);line-height:1.6">Every inquiry from the quote desk, chat, missed-call text-back and app lands here automatically. Tap a card for contractor history. Follow-ups flag themselves due — nothing lives in an inbox.</p>';
    function render(){
      el.querySelectorAll(".kdrop").forEach(function(d){d.innerHTML="";});
      cards.forEach(function(c,idx){
        var d=el.querySelector('.kcol[data-col="'+c[2]+'"] .kdrop');
        var card=document.createElement("div");card.className="kcard";card.draggable=true;
        card.innerHTML="<b>"+esc(c[0])+"</b><p>"+esc(c[1])+"</p>"+
          (c[2]===2?'<span class="due-badge">Follow-up due today</span>':"")+
          (c[2]<3?'<br><button type="button">Advance →</button>':"<p style='color:#2e5b33;font-weight:700;margin-top:8px'>Booked · review ask scheduled</p>");
        card.addEventListener("click",function(e){
          if(e.target.tagName==="BUTTON")return;
          showNote(el,".crm28-note","<b>"+esc(c[0])+"</b> — "+esc(c[3])+". Full history, paperwork and past invoices one tap away, so the counter never asks a loyal contractor to repeat himself.");});
        var btn=card.querySelector("button");
        if(btn)btn.addEventListener("click",function(){c[2]++;render();
          setCount(el,"d",cards.filter(function(x){return x[2]===2;}).length);
          toast(c[0]+" moved to "+cols[c[2]]+".");});
        card.addEventListener("dragstart",function(e){e.dataTransfer.setData("text/plain",idx);});
        d.appendChild(card);
      });
    }
    el.querySelectorAll(".kcol").forEach(function(col){
      col.addEventListener("dragover",function(e){e.preventDefault();});
      col.addEventListener("drop",function(e){e.preventDefault();var idx=+e.dataTransfer.getData("text/plain");
        if(!isNaN(idx)&&cards[idx]){cards[idx][2]=+col.dataset.col;render();
          setCount(el,"d",cards.filter(function(x){return x[2]===2;}).length);
          toast(cards[idx][0]+" moved to "+cols[cards[idx][2]]+".");}});
    });
    render();
  };

  /* 29 — Operations platform: tabs with live status changes */
  DEMOS.ops2=function(el){
    var fleetRows=[
      [P.machine+" #12","Hartman · due back today","Service in 38 hrs","Paid"],
      ["Skid steer #7","Rivera · returns Thu","OK","Sent"],
      ["Telehandler #3","Available · row B","Inspection Fri","—"],
      ["Scissor lift #9","Oakline · overdue","OK","Overdue · reminded"],
      ["Generator #2","Summit · returns Fri","Service due Mon","Sent"]];
    STATE.bookings.forEach(function(b){fleetRows.push([b.machine+" · new",b.who,"OK","Deposit hold placed"]);});
    var tabs=["Fleet & orders","Dispatch","Maintenance","Invoices"];
    el.innerHTML=stageHead("Operations platform — ERP-lite","One source of truth")+
    counters([["42","machines tracked","m"],["11","out on rent today","o"],["3","maintenance due this week","d"]])+
    '<div class="fx-tabs o29-tabs">'+tabs.map(function(t,i){return '<button type="button" data-t="'+i+'" class="'+(i===0?"on":"")+'">'+t+"</button>";}).join("")+"</div>"+
    '<div class="o29-body"></div>'+
    '<p style="margin-top:16px;font-size:14.5px;color:var(--mut);line-height:1.6">Offered after pilot proof. If existing rental software fits '+esc(P.client)+' better, we set that up and wire everything around it instead — the system around the tool is the product.</p>';
    var body=el.querySelector(".o29-body");
    function table(head,rows){return '<div class="tbl-wrap"><table class="board"><thead><tr>'+head.map(function(h){return "<th>"+h+"</th>";}).join("")+"</tr></thead><tbody>"+
      rows.map(function(r){return "<tr>"+r.map(function(c,i){return i===0?"<td><strong>"+esc(c)+"</strong></td>":"<td>"+c+"</td>";}).join("")+"</tr>";}).join("")+"</tbody></table></div>";}
    function pill(s){var cls=s==="Paid"?"in":s.indexOf("Overdue")===0?"due":s==="Sent"?"wait":"out";
      return '<span class="pill '+cls+'">'+esc(s)+"</span>";}
    var views=[
      function(){return table(["Machine","Order","Maintenance","Invoice"],fleetRows.map(function(r){return [r[0],esc(r[1]),esc(r[2]),pill(r[3])];}));},
      function(){return table(["Machine","Where / who","Status",""],fleetRows.map(function(r,i){
        var out=r[1].indexOf("Available")!==0;
        return [r[0],esc(r[1]),pill(out?"Out on rent":"Available"),out?'<button type="button" class="mini-btn o29-ret" data-i="'+i+'">Mark returned</button>':""]; }));},
      function(){return table(["Machine","Next service","Status",""],fleetRows.map(function(r,i){
        return [r[0],esc(r[2]),pill(r[2]==="OK"?"Paid":"Sent"),r[2]!=="OK"?'<button type="button" class="mini-btn o29-svc" data-i="'+i+'">Book service</button>':""]; }));},
      function(){return table(["Machine","Order","Invoice",""],fleetRows.map(function(r,i){
        return [r[0],esc(r[1]),pill(r[3]),r[3]!=="Paid"&&r[3]!=="—"?'<button type="button" class="mini-btn o29-remind" data-i="'+i+'">Send reminder</button>':""]; }));}
    ];
    function show(i){
      body.innerHTML=views[i]();
      el.querySelectorAll(".o29-tabs button").forEach(function(x,j){x.classList.toggle("on",j===i);});
      body.querySelectorAll(".o29-ret").forEach(function(b){b.addEventListener("click",function(){
        fleetRows[+b.dataset.i][1]="Available · just returned";show(1);toast("Returned — fleet, dispatch and invoice updated together.");});});
      body.querySelectorAll(".o29-svc").forEach(function(b){b.addEventListener("click",function(){
        fleetRows[+b.dataset.i][2]="Service booked ✓";show(2);setCount(el,"d",2);toast("Service booked — machine blocked out on the board.");});});
      body.querySelectorAll(".o29-remind").forEach(function(b){b.addEventListener("click",function(){
        fleetRows[+b.dataset.i][3]="Paid";show(3);toast("Reminder sent — invoice paid (demo), accounting synced.");});});
    }
    el.querySelectorAll(".o29-tabs button").forEach(function(b){b.addEventListener("click",function(){show(+b.dataset.t);});});
    show(0);
  };

  /* 30 — Document intake: upload mock, extraction, expiry flag, approve */
  DEMOS.docs2=function(el){
    var docs=[
      {name:"Certificate of Insurance — Hartman Builders",fields:[["Insurer","Hartford Mutual"],["Policy","GL-8841207"],["Coverage","$1M general liability"],["Expires","in 12 days ⚠"]],flag:true},
      {name:"Rental agreement — signed",fields:[["Renter","Marcus Hartman"],["Machine",P.machine],["Term","2 days · delivery"],["Signed","Today 7:41am ✓"]],flag:false},
      {name:"Driver licence — verified by provider",fields:[["Name matches agreement","Yes ✓"],["Expiry","2028 ✓"],["Stored by us","Never — provider-held"]],flag:false}];
    var processed=0,approved=false;
    el.innerHTML=stageHead("Document intake — read automatically","Upload the paperwork")+
    '<p class="fx-lede" style="margin-bottom:14px">COI, agreement and ID arrive through one upload link in the quote flow. The system reads them; a human approves release. Always human.</p>'+
    counters([["0 / 3","documents read","d"],["0","expiry flags raised","f"],["0","releases approved","a"]])+
    '<div class="fx-actions" style="margin:0 0 18px"><button type="button" class="btn dark d30-upload">⬆ Renter uploads documents (demo)</button></div>'+
    '<div class="d30-list"></div>'+
    '<div class="fx-actions"><button type="button" class="btn dark d30-approve" disabled>Approve release</button>'+
    '<button type="button" class="mini-btn d30-renew" style="align-self:center" disabled>Request COI renewal</button></div>'+
    '<div class="owner-note d30-note" style="display:none"></div>';
    el.querySelector(".d30-upload").addEventListener("click",function(){
      this.disabled=true;this.textContent="Reading documents…";
      var list=el.querySelector(".d30-list");
      docs.forEach(function(doc,i){later(function(){
        processed++;setCount(el,"d",processed+" / 3");
        if(doc.flag)setCount(el,"f",1);
        list.insertAdjacentHTML("beforeend",
          '<div class="fx-card fx-msg" style="margin-bottom:12px'+(doc.flag?";border-color:rgba(194,94,58,.55)":"")+'"><h4>'+esc(doc.name)+(doc.flag?' <span class="pill due">Expiry flag</span>':' <span class="pill in">Read ✓</span>')+"</h4>"+
          doc.fields.map(function(f){return '<div class="fx-row"><div><b>'+esc(f[0])+'</b></div><span>'+esc(f[1])+"</span></div>";}).join("")+"</div>");
        requestAnimationFrame(function(){list.lastElementChild.classList.add("in");});
        if(processed===3){
          el.querySelector(".d30-upload").textContent="Documents read ✓";
          el.querySelector(".d30-approve").disabled=false;
          el.querySelector(".d30-renew").disabled=false;
          showNote(el,".d30-note","<b>One flag:</b> Hartman's COI expires in 12 days — renewal can be requested automatically, and dispatch after expiry is blocked until it lands. Everything else is clean. Your call, human.");
        }
      },900*(i+1));});
    });
    el.querySelector(".d30-renew").addEventListener("click",function(){
      this.disabled=true;this.textContent="Renewal requested ✓";
      toast("COI renewal requested from Hartman Builders automatically.");});
    el.querySelector(".d30-approve").addEventListener("click",function(){
      if(approved)return;approved=true;this.disabled=true;this.textContent="Release approved ✓";
      setCount(el,"a",1);
      showNote(el,".d30-note","<b>Release approved by a human.</b> Paperwork done in minutes, not phone calls. Documents read, flags raised and approvals counted weekly — ID documents are never stored by us.");
      toast("Approved — "+P.machine+" cleared for dispatch.");});
  };

  /* ============ page rendering ============ */
  function renderDemoInto(el,s){
    el.innerHTML="";
    var fn=DEMOS[s[4]]||DEMOS.quote;
    fn(el);
  }
  function renderGap(){
    var s=svc(P.gap);
    document.getElementById("gapTitle").innerHTML="We looked at "+esc(P.client)+" in "+esc(P.city)+" — <span class='serif'>here's the gap we found.</span>";
    document.getElementById("gapLede").textContent="Not a generic pitch. We audited how "+P.client+" ("+(P.place?P.place+", ":"")+P.city+", "+P.country+") shows up to the next renter — and this is the one gap worth fixing first. The fix is already built below, running with your name, your "+P.machine+" and your "+money(P.rate)+"/day rate. Operate it.";
    document.getElementById("gapFault").textContent=fill(s[5]).replace(/&amp;/g,"&");
    document.getElementById("gapCost").textContent=fill(s[6]).replace(/&amp;/g,"&");
    document.getElementById("gapBuilt").textContent=fill(s[7]).replace(/&amp;/g,"&");
    renderDemoInto(document.getElementById("gapStage"),s);
    document.getElementById("gapCounted").innerHTML=s.slice(10,13).map(function(c){
      return "<div><b>"+esc(c[0])+"</b><p>"+esc(c[1])+" — reported weekly, from your own accounts.</p></div>";}).join("");
  }
  function renderExplore(){
    document.getElementById("groups").innerHTML='<div class="pathways">'+GROUPS.map(function(g){
      var items=S.filter(function(s){return s[2]===g.id;});
      var hasGap=items.some(function(s){return s[0]===P.gap;});
      return '<div class="path rv"><div class="path-top"><span class="path-letter">'+g.id+'</span><span class="path-count">'+items.length+(items.length===1?' system':' systems')+(hasGap?' · your gap is here':'')+'</span></div>'+
      '<h3>'+esc(g.title)+' — <span class="serif">'+esc(g.serif)+'</span></h3><p class="path-note">'+fill(g.note)+'</p>'+
      '<div class="path-list">'+items.map(function(s){
        return '<button type="button" class="path-svc" data-slug="'+s[0]+'"><span class="no">'+String(s[1]).padStart(2,"0")+'</span><span class="nm">'+esc(s[3])+(s[0]===P.gap?' <span class="pill due">Your gap</span>':"")+'</span><span class="arr">→</span></button>';
      }).join("")+'</div><div class="path-foot">Open any system — fault, working demo, integrate</div></div>';
    }).join("")+"</div>";
    document.querySelectorAll(".path-svc").forEach(function(b){
      b.addEventListener("click",function(){location.hash="#/system/"+b.dataset.slug;});
    });
    observeReveals();
  }
  function renderBinds(){
    document.querySelectorAll("[data-bind]").forEach(function(el){
      var k=el.dataset.bind;
      el.textContent=k==="place-line"?(P.place?P.place+" · ":"")+P.city+", "+P.country:P[k];
    });
    document.title="Already Built for "+P.client+" — "+P.city+" Equipment Rental Systems";
  }
  function openDetail(slug){
    var s=svc(slug),idx=S.indexOf(s),next=S[(idx+1)%S.length];
    var g=GROUPS.filter(function(x){return x.id===s[2];})[0];
    document.getElementById("home").style.display="none";
    var d=document.getElementById("detail");d.classList.add("open");
    document.getElementById("detailIn").innerHTML=
     '<button type="button" class="back" id="backBtn">← All systems</button>'+
     '<div class="kicker" style="margin-top:14px">System '+String(s[1]).padStart(2,"0")+" of 30 · "+esc(g.title)+"</div>"+
     "<h2>"+esc(s[3])+' — <span class="serif">already built for '+esc(P.client)+'.</span></h2>'+
     '<p class="lede">'+fill(s[8])+"</p>"+
     '<div class="detail-cols"><div><b>The fault we check for</b><p>'+fill(s[5])+"</p></div>"+
     "<div><b>What we build &amp; integrate</b><p>"+fill(s[7])+"</p></div>"+
     "<div><b>How the yard grows</b><p>"+fill(s[8])+"</p></div></div>"+
     '<div class="stage" id="detailStage"></div>'+
     '<div class="counted" style="background:var(--line);border-color:var(--line)">'+s.slice(10,13).map(function(c){
       return '<div style="background:var(--pine)"><b>'+esc(c[0])+"</b><p>"+esc(c[1])+" — counted and reported weekly.</p></div>";}).join("")+"</div>"+
     '<div class="detail-cta"><a class="btn" href="#pilot" data-home-link>Say the word — we integrate it</a>'+
     "<p><strong>Free to try first.</strong> If it grows your business, then we talk — sized to your yard and the work involved. Everything is built on your accounts, under your name.</p></div>"+
     '<div class="next-svc"><span>Next system</span><button type="button" id="nextBtn"><h4>'+esc(next[3])+" →</h4></button></div>";
    renderDemoInto(document.getElementById("detailStage"),s);
    document.getElementById("backBtn").addEventListener("click",function(){location.hash="#explore";});
    document.getElementById("nextBtn").addEventListener("click",function(){location.hash="#/system/"+next[0];});
    bindHomeLinks();
    window.scrollTo({top:0,behavior:'instant'});
  }
  function closeDetail(target){
    document.getElementById("detail").classList.remove("open");
    document.getElementById("home").style.display="";
    if(target){var t=document.querySelector(target);if(t)setTimeout(function(){t.scrollIntoView({behavior:"smooth"});},30);}
  }
  function bindHomeLinks(){
    document.querySelectorAll("[data-home-link]").forEach(function(a){
      a.addEventListener("click",function(e){e.preventDefault();location.hash="#pilot";});
    });
  }
  function route(){
    var h=location.hash;
    if(h.indexOf("#/system/")===0){openDetail(h.slice(9));}
    else if(h==="#gap"||h==="#pilot"||h==="#explore"){closeDetail(h);}
    else if(h===""||h==="#"){closeDetail(null);}
  }
  window.addEventListener("hashchange",route);
  document.querySelectorAll("[data-nav]").forEach(function(a){
    a.addEventListener("click",function(e){
      if(document.getElementById("detail").classList.contains("open")){
        e.preventDefault();location.hash=a.getAttribute("href");
      }
    });
  });

  /* ============ owner panel ============ */
  var panel=document.getElementById("panel");
  function linkSuffix(){
    var q=new URLSearchParams();
    q.set("client",P.client);q.set("city",P.city);q.set("country",P.country);
    q.set("phone",P.phone);q.set("place",P.place);q.set("machine",P.machine);q.set("rate",P.rate);q.set("gap",P.gap);q.set("currency",P.currency);
    return "?"+q.toString();
  }
  function syncPanel(){
    ["client","city","country","phone","place","machine","rate","currency"].forEach(function(k){
      document.getElementById("f-"+k).value=P[k];});
    document.getElementById("f-gap").value=P.gap;
    document.getElementById("f-link").value=linkSuffix();
  }
  function refreshAll(){
    renderBinds();renderGap();renderExplore();syncPanel();
    if(document.getElementById("detail").classList.contains("open")&&location.hash.indexOf("#/system/")===0){
      openDetail(location.hash.slice(9));
    }
  }
  (function initPanel(){
    var sel=document.getElementById("f-gap");
    sel.innerHTML=GROUPS.map(function(g){
      return '<optgroup label="'+esc(g.title)+'">'+S.filter(function(s){return s[2]===g.id;}).map(function(s){
        return '<option value="'+s[0]+'">'+String(s[1]).padStart(2,"0")+" · "+esc(s[3])+"</option>";}).join("")+"</optgroup>";
    }).join("");
    ["client","city","country","phone","place","machine"].forEach(function(k){
      document.getElementById("f-"+k).addEventListener("input",function(){P[k]=this.value;refreshAll();});
    });
    document.getElementById("f-rate").addEventListener("input",function(){P.rate=+this.value||0;refreshAll();});
    sel.addEventListener("change",function(){P.gap=this.value;refreshAll();});
    document.getElementById("f-currency").addEventListener("change",function(){P.currency=this.value;refreshAll();});
    document.getElementById("ownerBtn").addEventListener("click",function(){syncPanel();panel.classList.add("open");});
    document.getElementById("panelX").addEventListener("click",function(){panel.classList.remove("open");});
    document.getElementById("panelScrim").addEventListener("click",function(){panel.classList.remove("open");});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")panel.classList.remove("open");});
    document.getElementById("previewGap").addEventListener("click",function(){
      panel.classList.remove("open");location.hash="#gap";
      setTimeout(function(){document.getElementById("gap").scrollIntoView({behavior:"smooth"});},60);
      toast("This is exactly what "+P.client+" lands on.");
    });
  })();

  /* ============ motion ============ */
  var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});
  },{threshold:0,rootMargin:'0px 0px 12% 0px'}):null;
  function observeReveals(){
    var groups={};
    document.querySelectorAll(".rv:not(.in)").forEach(function(el){
      var key=el.parentElement?el.parentElement.className:"";
      groups[key]=(groups[key]||0)+1;
      el.style.transitionDelay=Math.min((groups[key]-1)%6,5)*110+"ms";
      if(io)io.observe(el);else el.classList.add("in");
    });
  }
  (function alive(){
    var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    /* marquee of all 30 system names */
    var track=document.getElementById("marqueeTrack");
    if(track){
      var names=S.map(function(s){return "<span>"+esc(s[3])+"<i>◆</i></span>";}).join("");
      track.innerHTML=names+names;
    }
    /* journey line lights step by step */
    var steps=document.querySelector(".steps");
    if(steps){
      var light=function(){
        steps.style.setProperty("--jp","100%");
        steps.querySelectorAll(".step").forEach(function(st,i){
          setTimeout(function(){st.classList.add("lit");},reduced?0:350+i*520);
        });
      };
      if(reduced||!("IntersectionObserver" in window))light();
      else new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){light();o.disconnect();}});},{threshold:.25}).observe(steps);
    }
    /* animated counters */
    document.querySelectorAll(".count-num").forEach(function(el){
      var target=+el.dataset.n;
      var run=function(){
        if(reduced){el.textContent=target;return;}
        el.textContent="0";var t0=null;
        var tick=function(t){if(!t0)t0=t;var p=Math.min((t-t0)/1500,1);
          el.textContent=Math.round(target*(1-Math.pow(1-p,3)));
          if(p<1)requestAnimationFrame(tick);};
        requestAnimationFrame(tick);
      };
      if(!("IntersectionObserver" in window))run();
      else new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){run();o.disconnect();}});},{threshold:.4}).observe(el);
    });
    /* gentle parallax on marked imagery */
    if(!reduced){
      var plx=document.querySelectorAll("[data-plx]"),ticking=false;
      var move=function(){
        plx.forEach(function(img){
          var r=img.parentElement.getBoundingClientRect();
          if(r.bottom<0||r.top>window.innerHeight)return;
          var p=(r.top+r.height/2-window.innerHeight/2)/window.innerHeight;
          img.style.transform="scale(1.12) translateY("+(p*-26)+"px)";
        });
        ticking=false;
      };
      window.addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(move);}},{passive:true});
      move();
    }
  })();
  (function parallax(){
    var bg=document.getElementById("heroBg"),reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduced||!bg)return;
    var ticking=false;
    window.addEventListener("scroll",function(){
      if(ticking)return;ticking=true;
      requestAnimationFrame(function(){
        var y=window.scrollY;
        /* hero bg transform owned by choreography engine */
        ticking=false;
      });
    },{passive:true});
  })();

  /* ============ init ============ */
  renderBinds();renderGap();renderExplore();syncPanel();observeReveals();route();
  setTimeout(function(){document.querySelectorAll(".rv").forEach(function(el){el.classList.add("in");});},1600);
  (function(){var nav=document.querySelector("nav");
    function onScroll(){var hs=document.getElementById("heroScroll");nav.classList.toggle("solid",window.scrollY>((hs?hs.offsetHeight:window.innerHeight)-window.innerHeight*0.92));}
    window.addEventListener("scroll",onScroll,{passive:true});onScroll();})();
  if(location.search&&!location.hash){
    /* personalized landing: land directly on his gap story (QA fix) */
    var gapEl=document.getElementById("gap");
    if(gapEl)window.scrollTo({top:gapEl.getBoundingClientRect().top+window.scrollY,behavior:"instant"});
  }

  /* ============ scroll-scrubbed choreography engine ============ */
  (function choreo(){
    var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduced)return;
    function clamp(v){return v<0?0:v>1?1:v;}
    function seg(p,a,b){return clamp((p-a)/(b-a));}
    function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
    function lerp(a,b,t){return a+(b-a)*t;}
    function pinP(el){var r=el.getBoundingClientRect();var d=r.height-window.innerHeight;return d>0?clamp(-r.top/d):0;}
    function viewP(el){var r=el.getBoundingClientRect();return clamp((window.innerHeight-r.top)/(window.innerHeight+r.height));}
    var scenes=[];
    function scene(el,apply){if(el)scenes.push({el:el,cur:-1,apply:apply,pin:true});}
    function vscene(el,apply){if(el)scenes.push({el:el,cur:-1,apply:apply,pin:false});}

    /* hero: solid -> glowing wireframe -> solid shifted, type scales */
    var heroScroll=document.getElementById("heroScroll"),heroPin=document.getElementById("heroPin"),
        heroBg=document.getElementById("heroBg"),heroDark=document.getElementById("heroDark"),
        heroGlow=document.getElementById("heroGlow"),heroWire=document.getElementById("heroWire"),
        heroIn=heroPin?heroPin.querySelector(".hero-in"):null,
        mega1=document.getElementById("mega1"),mega2=document.getElementById("mega2"),
        heroCap=document.getElementById("heroCap"),hint=document.getElementById("scrollHint"),
        wirePaths=heroWire?heroWire.querySelectorAll("path"):[],capWords=heroCap?heroCap.querySelectorAll(".w"):[];
    wirePaths.forEach(function(pth){pth.style.strokeDasharray="100";pth.style.strokeDashoffset="100";});
    scene(heroScroll,function(p){
      var wireIn=ease(seg(p,.14,.40)),wireOut=ease(seg(p,.54,.72)),wire=wireIn*(1-wireOut);
      var shift=ease(seg(p,.50,.82)),grow=ease(seg(p,.74,1));
      heroBg.style.transform="translateX("+(-4.5*shift)+"%) translateY("+(3*shift)+"%) scale("+(1.05+.20*ease(seg(p,0,.85)))+")";
      heroBg.style.opacity=String(1-.72*wire);
      heroDark.style.opacity=String(Math.max(wire*.96,seg(p,.86,1)*.55));
      heroGlow.style.opacity=String(wire*.62);
      heroGlow.style.transform="scale("+(.7+.55*wireIn)+")";
      heroWire.style.opacity=String(wire);
      heroWire.style.transform="translateY(-54%) translateX("+(-6*shift)+"vw) scale("+(.84+.26*ease(seg(p,.14,.66)))+") rotate("+(-2+2*shift)+"deg)";
      wirePaths.forEach(function(pth,i){
        var lp=ease(seg(p,.15+i*.014,.33+i*.014));
        pth.style.strokeDashoffset=String(100*(1-lp));
      });
      var subOut=ease(seg(p,.06,.20));
      if(heroIn){heroIn.style.opacity=String(1-subOut*.0);}
      var sub=heroPin.querySelector(".hero-sub"),prep=heroPin.querySelector(".prepared");
      if(sub){sub.style.opacity=String(1-subOut);sub.style.transform="translateY("+(-34*subOut)+"px)";}
      if(prep){prep.style.opacity=String(1-subOut);}
      heroPin.classList.toggle("ctas-off",p>.06);
      mega1.style.transform="translateX("+(-3.4*ease(seg(p,.10,.46))-3*grow)+"vw) translateY("+(-46*grow)+"px) scale("+(1+.16*grow)+")";
      mega2.style.transform="translateX("+(3*ease(seg(p,.10,.46))+3*grow)+"vw) translateY("+(-30*grow)+"px) scale("+(1+.16*grow)+")";
      var megaFade=1-ease(seg(p,.84,.99))*.92;
      mega1.style.opacity=String(megaFade);mega2.style.opacity=String(megaFade);
      var capOut=ease(seg(p,.84,.97));
      heroCap.style.opacity=String((p>.44?1:0)*(1-capOut));
      capWords.forEach(function(w,i){
        var wp=ease(seg(p,.47+i*.034,.59+i*.034));
        w.style.opacity=String(wp);
        w.style.transform="translateY("+((1-wp)*44)+"px) rotate("+((1-wp)*3)+"deg)";
      });
      if(hint)hint.style.opacity=String(1-seg(p,.02,.10));
    });

    /* image expand moments: small card -> full bleed, edge text pinned */
    document.querySelectorAll("[data-expand]").forEach(function(wrap){
      var card=wrap.querySelector(".expand-card"),img=card.querySelector("img"),
          el=wrap.querySelector(".expand-edge.l"),er=wrap.querySelector(".expand-edge.r"),
          cap=wrap.querySelector(".expand-cap");
      scene(wrap,function(p){
        var start=window.innerWidth<700?.5:.33;
        var g=ease(seg(p,.04,.80));
        card.style.transform="scale("+lerp(start,1,g)+")";
        card.style.borderRadius=(36*(1-g))+"px";
        img.style.transform="scale("+lerp(1.38,1,g)+")";
        var eo=ease(seg(p,.30,.62));
        el.style.opacity=String(1-eo);er.style.opacity=String(1-eo);
        el.style.transform="translateY(-50%) translateX("+(-70*eo)+"px)";
        er.style.transform=(window.innerWidth<700?"":"translateY(-50%) ")+"translateX("+(70*eo)+"px)";
        var cp=ease(seg(p,.66,.88));
        cap.style.opacity=String(cp);
        cap.style.transform="translateY("+((1-cp)*40)+"px)";
      });
    });

    /* pinned journey: panels + images slide/scale step by step, line glows */
    var jScroll=document.getElementById("journeyScroll");
    if(jScroll){
      var panels=jScroll.querySelectorAll(".j-panel"),visuals=jScroll.querySelectorAll(".j-visual"),
          labels=jScroll.querySelectorAll(".j-labels button"),rail=document.getElementById("jRail"),
          jNum=document.getElementById("jNum"),lastNum=-1;
      labels.forEach(function(b,i){b.addEventListener("click",function(){
        var top=jScroll.getBoundingClientRect().top+window.scrollY;
        window.scrollTo({top:top+(jScroll.offsetHeight-window.innerHeight)*(i/4),behavior:"smooth"});
      });});
      scene(jScroll,function(p){
        var t=p*4;
        panels.forEach(function(pan,i){
          var d=t-i,ad=Math.abs(d);
          pan.style.opacity=String(clamp(1-ad*1.35));
          pan.style.transform="translateY(calc(-50% + "+(d*-56)+"px)) translateX("+(d*-70)+"px) scale("+(1-ad*.05)+")";
          pan.style.zIndex=String(20-Math.round(ad*4));
        });
        visuals.forEach(function(vis,i){
          var d=t-i,ad=Math.abs(d);
          vis.style.opacity=String(clamp(1-ad*1.15));
          vis.style.transform="translateY(calc(-50% + "+(d*34)+"px)) translateX("+(d*-150)+"px) scale("+(1-ad*.09)+") rotate("+(d*-2.2)+"deg)";
          vis.style.zIndex=String(10-Math.round(ad*3));
        });
        if(window.innerWidth<=820){
          panels.forEach(function(pan,i){var d=t-i;pan.style.transform="translateX("+(d*-60)+"px)";});
          visuals.forEach(function(vis,i){var d=t-i,ad=Math.abs(d);
            vis.style.transform="translateX("+(d*-110)+"px) scale("+(1-ad*.08)+") rotate("+(d*-2)+"deg)";});
        }
        labels.forEach(function(b,i){b.classList.toggle("lit",t>=i-.45);});
        rail.style.setProperty("--jp",(p*100)+"%");
        var n=Math.round(t);
        if(n!==lastNum){lastNum=n;jNum.textContent="0"+(n+1);}
        jNum.style.transform="translateY(calc(-50% + "+((t-n)*-36)+"px))";
        jNum.style.opacity=String(.55+.45*(1-Math.abs(t-n)*2));
      });
    }

    /* anatomy: layers separate over giant word */
    var aScroll=document.getElementById("anatomyScroll");
    if(aScroll){
      var word=document.getElementById("anatomyWord"),cards=aScroll.querySelectorAll(".layer-card");
      scene(aScroll,function(p){
        var g=ease(seg(p,.06,.84));
        word.style.transform="translate(calc(-50% + "+lerp(7,-7,g)+"vw),-50%) scale("+lerp(.94,1.06,g)+")";
        var step=window.innerWidth<860?76:104;
        cards.forEach(function(c,i){
          var off=i-2;
          var y=lerp(off*16,off*step,g);
          var x=lerp(0,off*16,g);
          c.style.transform="translateY(calc(-50% + "+y+"px)) translateX("+x+"px) rotateX("+lerp(10,0,g)+"deg) scale("+lerp(.96,1,g)+")";
          c.style.boxShadow="0 24px 50px rgba(29,36,32,.16),0 0 "+(44*g)+"px rgba(194,94,58,"+(.20*g)+")";
          c.style.zIndex=String(10-Math.abs(off));
        });
      });
    }

    /* giant horizontal type at two speeds */
    var kin=document.getElementById("kinetic");
    if(kin){
      var k1=document.getElementById("kin1"),k2=document.getElementById("kin2");
      vscene(kin,function(p){
        k1.style.transform="translateX("+lerp(3,-42,p)+"%)";
        k2.style.transform="translateX("+lerp(-38,4,p)+"%)";
      });
    }

    /* footer brand letters rise */
    var fBrand=document.getElementById("fBrand");
    if(fBrand){
      var letters=fBrand.querySelectorAll("span");
      vscene(fBrand,function(p){
        var g=ease(seg(p,.04,.42));
        letters.forEach(function(L,i){
          var lp=ease(seg(g,i*.07,i*.07+.55));
          L.style.opacity=String(lp);
          L.style.transform="translateY("+((1-lp)*(58+i*9))+"px) scale("+lerp(.9,1,lp)+")";
        });
      });
    }

    /* soft glow following scroll progress between sections */
    var glow=document.getElementById("scrollGlow"),glowCur={x:-999,y:-999};
    function frame(){
      var detailOpen=document.getElementById("detail").classList.contains("open");
      if(!document.hidden){
        scenes.forEach(function(sc){
          if(detailOpen&&sc.el.id!=="fBrand")return;
          var target=sc.pin?pinP(sc.el):viewP(sc.el);
          if(sc.cur<0)sc.cur=target;
          sc.cur+=(target-sc.cur)*.085;
          if(Math.abs(target-sc.cur)<.0004)sc.cur=target;
          sc.apply(clamp(sc.cur));
        });
        var doc=document.documentElement;
        var max=doc.scrollHeight-window.innerHeight;
        var prog=max>0?clamp(window.scrollY/max):0;
        var gx=window.innerWidth*(.5+.42*Math.sin(prog*Math.PI*3.2));
        var gy=window.innerHeight*(.18+.64*prog);
        if(glowCur.x<-100){glowCur.x=gx;glowCur.y=gy;}
        glowCur.x+=(gx-glowCur.x)*.05;glowCur.y+=(gy-glowCur.y)*.05;
        glow.style.transform="translate("+glowCur.x+"px,"+glowCur.y+"px)";
      }
    }
    gsap.ticker.add(frame);
  })();

  ScrollTrigger.refresh();
}
