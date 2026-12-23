(()=>{var ra=location.hostname==="notsamuelwang.github.io"&&location.pathname.startsWith("/shuo/"),ve="Saving for offline\u2026";function ke(t){ve=t;for(let e of document.querySelectorAll("[data-offline]"))e.textContent=t}function at(){return ra?'<span data-offline role="status">'+ve+"</span>":""}async function sa(){if(ra){if(!navigator.serviceWorker){ke("Online only");return}try{let t=navigator.serviceWorker;async function e(){let o=await t.getRegistration("./");if(!o?.active||o.active.scriptURL!==new URL("offline.js",location.href).href)return;let r=new MessageChannel;r.port1.onmessage=s=>{ke(s.data?"Ready offline":"Reconnect to download"),r.port1.close()},o.active.postMessage("check-shuo-cache",[r.port2])}t.addEventListener("controllerchange",e),await e();let a=await t.getRegistration("./");(navigator.onLine||!a)&&(a=await t.register("offline.js",{scope:"./",updateViaCache:"none"})),a?.installing&&a.installing.addEventListener("statechange",o=>{o.target.state==="activated"&&e(),o.target.state==="redundant"&&ve!=="Ready offline"&&ke("Reconnect to download")}),await t.ready,await e()}catch{ve!=="Ready offline"&&ke("Reconnect to download")}}}var c=(t=>(t[t.New=0]="New",t[t.Learning=1]="Learning",t[t.Review=2]="Review",t[t.Relearning=3]="Relearning",t))(c||{}),d=(t=>(t[t.Manual=0]="Manual",t[t.Again=1]="Again",t[t.Hard=2]="Hard",t[t.Good=3]="Good",t[t.Easy=4]="Easy",t))(d||{}),m=class t{static card(e){return{...e,state:t.state(e.state),due:t.time(e.due),last_review:e.last_review?t.time(e.last_review):void 0}}static rating(e){if(typeof e=="string"){let a=e.charAt(0).toUpperCase(),o=e.slice(1).toLowerCase(),r=d[`${a}${o}`];if(r===void 0)throw new Error(`Invalid rating:[${e}]`);return r}else if(typeof e=="number")return e;throw new Error(`Invalid rating:[${e}]`)}static state(e){if(typeof e=="string"){let a=e.charAt(0).toUpperCase(),o=e.slice(1).toLowerCase(),r=c[`${a}${o}`];if(r===void 0)throw new Error(`Invalid state:[${e}]`);return r}else if(typeof e=="number")return e;throw new Error(`Invalid state:[${e}]`)}static time(e){let a=new Date(e);if(typeof e=="object"&&e!==null&&!Number.isNaN(Date.parse(e)||+a))return a;if(typeof e=="string"){let o=Date.parse(e);if(Number.isNaN(o))throw new Error(`Invalid date:[${e}]`);return new Date(o)}else if(typeof e=="number")return new Date(e);throw new Error(`Invalid date:[${e}]`)}static review_log(e){return{...e,due:t.time(e.due),rating:t.rating(e.rating),state:t.state(e.state),review:t.time(e.review)}}};Date.prototype.scheduler=function(t,e){return P(this,t,e)};Date.prototype.diff=function(t,e){return X(this,t,e)};Date.prototype.format=function(){return Ea(this)};Date.prototype.dueFormat=function(t,e,a){return Ga(this,t,e,a)};function P(t,e,a){return new Date(a?m.time(t).getTime()+e*24*60*60*1e3:m.time(t).getTime()+e*60*1e3)}function X(t,e,a){if(!t||!e)throw new Error("Invalid date");let o=m.time(t).getTime()-m.time(e).getTime(),r=0;switch(a){case"days":r=Math.floor(o/(1440*60*1e3));break;case"minutes":r=Math.floor(o/(60*1e3));break}return r}function Ea(t){let e=m.time(t),a=e.getFullYear(),o=e.getMonth()+1,r=e.getDate(),s=e.getHours(),n=e.getMinutes(),i=e.getSeconds();return`${a}-${le(o)}-${le(r)} ${le(s)}:${le(n)}:${le(i)}`}function le(t){return t<10?`0${t}`:`${t}`}var ot=[60,60,24,31,12],rt=["second","min","hour","day","month","year"];function Ga(t,e,a,o=rt){t=m.time(t),e=m.time(e),o.length!==rt.length&&(o=rt);let r=t.getTime()-e.getTime(),s=0;for(r/=1e3,s=0;s<ot.length&&!(r<ot[s]);s++)r/=ot[s];return`${Math.floor(r)}${a?o[s]:""}`}var Ya=Object.freeze([d.Again,d.Hard,d.Good,d.Easy]),Va=[{start:2.5,end:7,factor:.15},{start:7,end:20,factor:.1},{start:20,end:1/0,factor:.05}];function Za(t,e,a){let o=1;for(let n of Va)o+=n.factor*Math.max(Math.min(t,n.end)-n.start,0);t=Math.min(t,a);let r=Math.max(2,Math.round(t-o)),s=Math.min(Math.round(t+o),a);return t>e&&(r=Math.max(r,e+1)),r=Math.min(r,s),{min_ivl:r,max_ivl:s}}function S(t,e,a){return Math.min(Math.max(t,e),a)}function Xa(t,e){let a=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()),o=Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate());return Math.floor((o-a)/864e5)}var Ka=t=>{let e=t.slice(-1),a=parseInt(t.slice(0,-1),10);if(Number.isNaN(a)||!Number.isFinite(a)||a<0)throw new Error(`Invalid step value: ${t}`);switch(e){case"m":return a;case"h":return a*60;case"d":return a*1440;default:throw new Error(`Invalid step unit: ${t}, expected m/h/d`)}},Ja=(t,e,a)=>{let o=e===c.Relearning||e===c.Review?t.relearning_steps:t.learning_steps,r=o.length;if(r===0||a>=r)return{};let s=o[0],n=Ka,i=()=>n(s),l=()=>{if(r===1)return Math.round(n(s)*1.5);let g=o[1];return Math.round((n(s)+n(g))/2)},u=g=>g<0||g>=r?null:o[g],h=g=>n(g),b={},k=u(Math.max(0,a));if(e===c.Review)return b[d.Again]={scheduled_minutes:n(k),next_step:0},b;{b[d.Again]={scheduled_minutes:i(),next_step:0},b[d.Hard]={scheduled_minutes:l(),next_step:a};let g=u(a+1);if(g){let C=h(g);C&&(b[d.Good]={scheduled_minutes:Math.round(C),next_step:a+1})}}return b};function Qa(){let t=this.review_time.getTime(),e=this.current.reps,a=this.current.difficulty*this.current.stability;return`${t}_${e}_${a}`}var Me=(t=>(t.SCHEDULER="Scheduler",t.LEARNING_STEPS="LearningSteps",t.SEED="Seed",t))(Me||{}),Ce=class{last;current;review_time;next=new Map;algorithm;strategies;elapsed_days=0;constructor(e,a,o,r){this.algorithm=o,this.last=m.card(e),this.current=m.card(e),this.review_time=m.time(a),this.strategies=r,this.init()}checkGrade(e){if(!Number.isFinite(e)||e<0||e>4)throw new Error(`Invalid grade "${e}",expected 1-4`)}init(){let{state:e,last_review:a}=this.current,o=0;e!==c.New&&a&&(o=Xa(a,this.review_time)),this.current.last_review=this.review_time,this.elapsed_days=o,this.current.elapsed_days=o,this.current.reps+=1;let r=Qa;if(this.strategies){let s=this.strategies.get(Me.SEED);s&&(r=s)}this.algorithm.seed=r.call(this)}preview(){return{[d.Again]:this.review(d.Again),[d.Hard]:this.review(d.Hard),[d.Good]:this.review(d.Good),[d.Easy]:this.review(d.Easy),[Symbol.iterator]:this.previewIterator.bind(this)}}*previewIterator(){for(let e of Ya)yield this.review(e)}review(e){let{state:a}=this.last,o;switch(this.checkGrade(e),a){case c.New:o=this.newState(e);break;case c.Learning:case c.Relearning:o=this.learningState(e);break;case c.Review:o=this.reviewState(e);break}return o}buildLog(e){let{last_review:a,due:o,elapsed_days:r}=this.last;return{rating:e,state:this.current.state,due:a||o,stability:this.current.stability,difficulty:this.current.difficulty,elapsed_days:this.elapsed_days,last_elapsed_days:r,scheduled_days:this.current.scheduled_days,learning_steps:this.current.learning_steps,review:this.review_time}}},nt=class{c;s0;s1;s2;constructor(e){let a=eo();this.c=1,this.s0=a(" "),this.s1=a(" "),this.s2=a(" "),e==null&&(e=Date.now()),this.s0-=a(e),this.s0<0&&(this.s0+=1),this.s1-=a(e),this.s1<0&&(this.s1+=1),this.s2-=a(e),this.s2<0&&(this.s2+=1)}next(){let e=2091639*this.s0+this.c*23283064365386963e-26;return this.s0=this.s1,this.s1=this.s2,this.c=e|0,this.s2=e-this.c,this.s2}set state(e){this.c=e.c,this.s0=e.s0,this.s1=e.s1,this.s2=e.s2}get state(){return{c:this.c,s0:this.s0,s1:this.s1,s2:this.s2}}};function eo(){let t=4022871197;return function(a){a=String(a);for(let o=0;o<a.length;o++){t+=a.charCodeAt(o);let r=.02519603282416938*t;t=r>>>0,r-=t,r*=t,t=r>>>0,r-=t,t+=r*4294967296}return(t>>>0)*23283064365386963e-26}}function to(t){let e=new nt(t),a=()=>e.next();return a.int32=()=>e.next()*4294967296|0,a.double=()=>a()+(a()*2097152|0)*11102230246251565e-32,a.state=()=>e.state,a.importState=o=>(e.state=o,a),a}var ao="5.2.3",oo=.9,ro=36500,so=!1,_e=!0,no=Object.freeze(["1m","10m"]),io=Object.freeze(["10m"]),jo=`v${ao} using FSRS-6.0`,T=.001;var Se=100,na=.5,lo=.1542,ia=Object.freeze([.212,1.2931,2.3065,8.2956,6.4133,.8334,3.0194,.001,1.8722,.1666,.796,1.4835,.0614,.2629,1.6483,.6014,1.8729,.5425,.0912,.0658,lo]),fo=2,uo=(t,e=_e)=>[[T,Se],[T,Se],[T,Se],[T,Se],[1,10],[.001,4],[.001,4],[.001,.75],[0,4.5],[0,.8],[.001,3.5],[.001,5],[.001,.25],[.001,.9],[0,4],[0,1],[1,6],[0,t],[0,t],[e?.01:0,.8],[.1,.8]],st=(t,e,a=_e)=>{let o=fo;if(Math.max(0,e)>1){let s=-(Math.log(t[11])+Math.log(Math.pow(2,t[13])-1)+t[14]*.3)/e;o=S(+s.toFixed(8),.01,2)}return uo(o,a).slice(0,t.length).map(([s,n],i)=>S(t[i]||0,s,n))};var dt=(t,e=0,a=_e)=>{if(t===void 0)return[...ia];switch(t.length){case 21:return st(Array.from(t),e,a);case 19:return console.debug("[FSRS-6]auto fill w from 19 to 21 length"),st(Array.from(t),e,a).concat([0,na]);case 17:{let o=st(Array.from(t),e,a);return o[4]=+(o[5]*2+o[4]).toFixed(8),o[5]=+(Math.log(o[5]*3+1)/3).toFixed(8),o[6]=+(o[6]+.5).toFixed(8),console.debug("[FSRS-6]auto fill w from 17 to 21 length"),o.concat([0,0,0,na])}default:return console.warn("[FSRS]Invalid parameters length, using default parameters"),[...ia]}},la=t=>{let e=Array.isArray(t?.learning_steps)?t.learning_steps:no,a=Array.isArray(t?.relearning_steps)?t.relearning_steps:io,o=t?.enable_short_term??_e,r=dt(t?.w,a.length,o);return{request_retention:t?.request_retention||oo,maximum_interval:t?.maximum_interval||ro,w:r,enable_fuzz:t?.enable_fuzz??so,enable_short_term:o,learning_steps:e,relearning_steps:a}};function fe(t,e){let a={due:t?m.time(t):new Date,stability:0,difficulty:0,elapsed_days:0,scheduled_days:0,reps:0,lapses:0,learning_steps:0,state:c.New,last_review:void 0};return e&&typeof e=="function"?e(a):a}var fa=t=>{let e=typeof t=="number"?-t:-t[20],a=Math.exp(Math.pow(e,-1)*Math.log(.9))-1;return{decay:e,factor:+a.toFixed(8)}};function it(t,e,a){let{decay:o,factor:r}=fa(t);return+Math.pow(1+r*e/a,o).toFixed(8)}var lt=class{param;intervalModifier;_seed;constructor(e){this.param=new Proxy(la(e),this.params_handler_proxy()),this.intervalModifier=this.calculate_interval_modifier(this.param.request_retention),this.forgetting_curve=it.bind(this,this.param.w)}get interval_modifier(){return this.intervalModifier}set seed(e){this._seed=e}calculate_interval_modifier(e){if(e<=0||e>1)throw new Error("Requested retention rate should be in the range (0,1]");let{decay:a,factor:o}=fa(this.param.w);return+((Math.pow(e,1/a)-1)/o).toFixed(8)}get parameters(){return this.param}set parameters(e){this.update_parameters(e)}params_handler_proxy(){let e=this;return{set:function(a,o,r){return o==="request_retention"&&Number.isFinite(r)?e.intervalModifier=e.calculate_interval_modifier(Number(r)):o==="w"&&(r=dt(r,a.relearning_steps.length,a.enable_short_term),e.forgetting_curve=it.bind(this,r),e.intervalModifier=e.calculate_interval_modifier(Number(a.request_retention))),Reflect.set(a,o,r),!0}}}update_parameters(e){let a=la(e);for(let o in a){let r=o;this.param[r]=a[r]}}init_stability(e){return Math.max(this.param.w[e-1],.1)}init_difficulty(e){return+(this.param.w[4]-Math.exp((e-1)*this.param.w[5])+1).toFixed(8)}apply_fuzz(e,a){if(!this.param.enable_fuzz||e<2.5)return Math.round(e);let r=to(this._seed)(),{min_ivl:s,max_ivl:n}=Za(e,a,this.param.maximum_interval);return Math.floor(r*(n-s+1)+s)}next_interval(e,a){let o=Math.min(Math.max(1,Math.round(e*this.intervalModifier)),this.param.maximum_interval);return this.apply_fuzz(o,a)}linear_damping(e,a){return+(e*(10-a)/9).toFixed(8)}next_difficulty(e,a){let o=-this.param.w[6]*(a-3),r=e+this.linear_damping(o,e);return S(this.mean_reversion(this.init_difficulty(d.Easy),r),1,10)}mean_reversion(e,a){return+(this.param.w[7]*e+(1-this.param.w[7])*a).toFixed(8)}next_recall_stability(e,a,o,r){let s=d.Hard===r?this.param.w[15]:1,n=d.Easy===r?this.param.w[16]:1;return+S(a*(1+Math.exp(this.param.w[8])*(11-e)*Math.pow(a,-this.param.w[9])*(Math.exp((1-o)*this.param.w[10])-1)*s*n),T,36500).toFixed(8)}next_forget_stability(e,a,o){return+S(this.param.w[11]*Math.pow(e,-this.param.w[12])*(Math.pow(a+1,this.param.w[13])-1)*Math.exp((1-o)*this.param.w[14]),T,36500).toFixed(8)}next_short_term_stability(e,a){let o=Math.pow(e,-this.param.w[19])*Math.exp(this.param.w[17]*(a-3+this.param.w[18])),r=a>=3?Math.max(o,1):o;return+S(e*r,T,36500).toFixed(8)}forgetting_curve;next_state(e,a,o){let{difficulty:r,stability:s}=e??{difficulty:0,stability:0};if(a<0)throw new Error(`Invalid delta_t "${a}"`);if(o<0||o>4)throw new Error(`Invalid grade "${o}"`);if(r===0&&s===0)return{difficulty:S(this.init_difficulty(o),1,10),stability:this.init_stability(o)};if(o===0)return{difficulty:r,stability:s};if(r<1||s<T)throw new Error(`Invalid memory state { difficulty: ${r}, stability: ${s} }`);let n=this.forgetting_curve(a,s),i=this.next_recall_stability(r,s,n,o),l=this.next_forget_stability(r,s,n),u=this.next_short_term_stability(s,o),h=i;if(o===1){let[k,g]=[0,0];this.param.enable_short_term&&(k=this.param.w[17],g=this.param.w[18]);let C=s/Math.exp(k*g);h=S(+C.toFixed(8),T,l)}return a===0&&this.param.enable_short_term&&(h=u),{difficulty:this.next_difficulty(r,o),stability:h}}},Ie=class extends Ce{learningStepsStrategy;constructor(e,a,o,r){super(e,a,o,r);let s=Ja;if(this.strategies){let n=this.strategies.get(Me.LEARNING_STEPS);n&&(s=n)}this.learningStepsStrategy=s}getLearningInfo(e,a){let o=this.algorithm.parameters;e.learning_steps=e.learning_steps||0;let r=this.learningStepsStrategy(o,e.state,this.current.state===c.Learning&&a!==d.Again&&a!==d.Hard?e.learning_steps+1:e.learning_steps),s=Math.max(0,r[a]?.scheduled_minutes??0),n=Math.max(0,r[a]?.next_step??0);return{scheduled_minutes:s,next_steps:n}}applyLearningSteps(e,a,o){let{scheduled_minutes:r,next_steps:s}=this.getLearningInfo(this.current,a);if(r>0&&r<1440)e.learning_steps=s,e.scheduled_days=0,e.state=o,e.due=P(this.review_time,Math.round(r),!1);else if(e.state=c.Review,r>=1440)e.learning_steps=s,e.due=P(this.review_time,Math.round(r),!1),e.scheduled_days=Math.floor(r/1440);else{e.learning_steps=0;let n=this.algorithm.next_interval(e.stability,this.elapsed_days);e.scheduled_days=n,e.due=P(this.review_time,n,!0)}}newState(e){let a=this.next.get(e);if(a)return a;let o=m.card(this.current);o.difficulty=S(this.algorithm.init_difficulty(e),1,10),o.stability=this.algorithm.init_stability(e),this.applyLearningSteps(o,e,c.Learning);let r={card:o,log:this.buildLog(e)};return this.next.set(e,r),r}learningState(e){let a=this.next.get(e);if(a)return a;let{state:o,difficulty:r,stability:s}=this.last,n=m.card(this.current);n.difficulty=this.algorithm.next_difficulty(r,e),n.stability=this.algorithm.next_short_term_stability(s,e),this.applyLearningSteps(n,e,o);let i={card:n,log:this.buildLog(e)};return this.next.set(e,i),i}reviewState(e){let a=this.next.get(e);if(a)return a;let o=this.elapsed_days,{difficulty:r,stability:s}=this.last,n=this.algorithm.forgetting_curve(o,s),i=m.card(this.current),l=m.card(this.current),u=m.card(this.current),h=m.card(this.current);this.next_ds(i,l,u,h,r,s,n),this.next_interval(l,u,h,o),this.next_state(l,u,h),this.applyLearningSteps(i,d.Again,c.Relearning),i.lapses+=1;let b={card:i,log:this.buildLog(d.Again)},k={card:l,log:super.buildLog(d.Hard)},g={card:u,log:super.buildLog(d.Good)},C={card:h,log:super.buildLog(d.Easy)};return this.next.set(d.Again,b),this.next.set(d.Hard,k),this.next.set(d.Good,g),this.next.set(d.Easy,C),this.next.get(e)}next_ds(e,a,o,r,s,n,i){e.difficulty=this.algorithm.next_difficulty(s,d.Again);let l=n/Math.exp(this.algorithm.parameters.w[17]*this.algorithm.parameters.w[18]),u=this.algorithm.next_forget_stability(s,n,i);e.stability=S(+l.toFixed(8),T,u),a.difficulty=this.algorithm.next_difficulty(s,d.Hard),a.stability=this.algorithm.next_recall_stability(s,n,i,d.Hard),o.difficulty=this.algorithm.next_difficulty(s,d.Good),o.stability=this.algorithm.next_recall_stability(s,n,i,d.Good),r.difficulty=this.algorithm.next_difficulty(s,d.Easy),r.stability=this.algorithm.next_recall_stability(s,n,i,d.Easy)}next_interval(e,a,o,r){let s,n;s=this.algorithm.next_interval(e.stability,r),n=this.algorithm.next_interval(a.stability,r),s=Math.min(s,n),n=Math.max(n,s+1);let i=Math.max(this.algorithm.next_interval(o.stability,r),n+1);e.scheduled_days=s,e.due=P(this.review_time,s,!0),a.scheduled_days=n,a.due=P(this.review_time,n,!0),o.scheduled_days=i,o.due=P(this.review_time,i,!0)}next_state(e,a,o){e.state=c.Review,e.learning_steps=0,a.state=c.Review,a.learning_steps=0,o.state=c.Review,o.learning_steps=0}},Ae=class extends Ce{newState(e){let a=this.next.get(e);if(a)return a;this.current.scheduled_days=0,this.current.elapsed_days=0;let o=m.card(this.current),r=m.card(this.current),s=m.card(this.current),n=m.card(this.current);return this.init_ds(o,r,s,n),this.next_interval(o,r,s,n,0),this.next_state(o,r,s,n),this.update_next(o,r,s,n),this.next.get(e)}init_ds(e,a,o,r){e.difficulty=S(this.algorithm.init_difficulty(d.Again),1,10),e.stability=this.algorithm.init_stability(d.Again),a.difficulty=S(this.algorithm.init_difficulty(d.Hard),1,10),a.stability=this.algorithm.init_stability(d.Hard),o.difficulty=S(this.algorithm.init_difficulty(d.Good),1,10),o.stability=this.algorithm.init_stability(d.Good),r.difficulty=S(this.algorithm.init_difficulty(d.Easy),1,10),r.stability=this.algorithm.init_stability(d.Easy)}learningState(e){return this.reviewState(e)}reviewState(e){let a=this.next.get(e);if(a)return a;let o=this.elapsed_days,{difficulty:r,stability:s}=this.last,n=this.algorithm.forgetting_curve(o,s),i=m.card(this.current),l=m.card(this.current),u=m.card(this.current),h=m.card(this.current);return this.next_ds(i,l,u,h,r,s,n),this.next_interval(i,l,u,h,o),this.next_state(i,l,u,h),i.lapses+=1,this.update_next(i,l,u,h),this.next.get(e)}next_ds(e,a,o,r,s,n,i){e.difficulty=this.algorithm.next_difficulty(s,d.Again);let l=this.algorithm.next_forget_stability(s,n,i);e.stability=S(n,T,l),a.difficulty=this.algorithm.next_difficulty(s,d.Hard),a.stability=this.algorithm.next_recall_stability(s,n,i,d.Hard),o.difficulty=this.algorithm.next_difficulty(s,d.Good),o.stability=this.algorithm.next_recall_stability(s,n,i,d.Good),r.difficulty=this.algorithm.next_difficulty(s,d.Easy),r.stability=this.algorithm.next_recall_stability(s,n,i,d.Easy)}next_interval(e,a,o,r,s){let n,i,l,u;n=this.algorithm.next_interval(e.stability,s),i=this.algorithm.next_interval(a.stability,s),l=this.algorithm.next_interval(o.stability,s),u=this.algorithm.next_interval(r.stability,s),n=Math.min(n,i),i=Math.max(i,n+1),l=Math.max(l,i+1),u=Math.max(u,l+1),e.scheduled_days=n,e.due=P(this.review_time,n,!0),a.scheduled_days=i,a.due=P(this.review_time,i,!0),o.scheduled_days=l,o.due=P(this.review_time,l,!0),r.scheduled_days=u,r.due=P(this.review_time,u,!0)}next_state(e,a,o,r){e.state=c.Review,e.learning_steps=0,a.state=c.Review,a.learning_steps=0,o.state=c.Review,o.learning_steps=0,r.state=c.Review,r.learning_steps=0}update_next(e,a,o,r){let s={card:e,log:this.buildLog(d.Again)},n={card:a,log:super.buildLog(d.Hard)},i={card:o,log:super.buildLog(d.Good)},l={card:r,log:super.buildLog(d.Easy)};this.next.set(d.Again,s),this.next.set(d.Hard,n),this.next.set(d.Good,i),this.next.set(d.Easy,l)}},ft=class{fsrs;constructor(e){this.fsrs=e}replay(e,a,o){return this.fsrs.next(e,a,o)}handleManualRating(e,a,o,r,s,n,i){if(typeof a>"u")throw new Error("reschedule: state is required for manual rating");let l,u;if(a===c.New)l={rating:d.Manual,state:a,due:i??o,stability:e.stability,difficulty:e.difficulty,elapsed_days:r,last_elapsed_days:e.elapsed_days,scheduled_days:e.scheduled_days,learning_steps:e.learning_steps,review:o},u=fe(o),u.last_review=o;else{if(typeof i>"u")throw new Error("reschedule: due is required for manual rating");let h=X(i,o,"days");l={rating:d.Manual,state:e.state,due:e.last_review||e.due,stability:e.stability,difficulty:e.difficulty,elapsed_days:r,last_elapsed_days:e.elapsed_days,scheduled_days:e.scheduled_days,learning_steps:e.learning_steps,review:o},u={...e,state:a,due:i,last_review:o,stability:s||e.stability,difficulty:n||e.difficulty,elapsed_days:r,scheduled_days:h,reps:e.reps+1}}return{card:u,log:l}}reschedule(e,a){let o=[],r=fe(e.due);for(let s of a){let n;if(s.review=m.time(s.review),s.rating===d.Manual){let i=0;r.state!==c.New&&r.last_review&&(i=X(s.review,r.last_review,"days")),n=this.handleManualRating(r,s.state,s.review,i,s.stability,s.difficulty,s.due?m.time(s.due):void 0)}else n=this.replay(r,s.review,s.rating);o.push(n),r=n.card}return o}calculateManualRecord(e,a,o,r){if(!o)return null;let{card:s,log:n}=o,i=m.card(e);return i.due.getTime()===s.due.getTime()?null:(i.scheduled_days=X(s.due,i.due,"days"),this.handleManualRating(i,s.state,m.time(a),n.elapsed_days,r?s.stability:void 0,r?s.difficulty:void 0,s.due))}},ut=class extends lt{strategyHandler=new Map;Scheduler;constructor(e){super(e);let{enable_short_term:a}=this.parameters;this.Scheduler=a?Ie:Ae}params_handler_proxy(){let e=this;return{set:function(a,o,r){return o==="request_retention"&&Number.isFinite(r)?e.intervalModifier=e.calculate_interval_modifier(Number(r)):o==="enable_short_term"?e.Scheduler=r===!0?Ie:Ae:o==="w"&&(r=dt(r,a.relearning_steps.length,a.enable_short_term),e.forgetting_curve=it.bind(this,r),e.intervalModifier=e.calculate_interval_modifier(Number(a.request_retention))),Reflect.set(a,o,r),!0}}}useStrategy(e,a){return this.strategyHandler.set(e,a),this}clearStrategy(e){return e?this.strategyHandler.delete(e):this.strategyHandler.clear(),this}getScheduler(e,a){let r=this.strategyHandler.get(Me.SCHEDULER)||this.Scheduler;return new r(e,a,this,this.strategyHandler)}repeat(e,a,o){let s=this.getScheduler(e,a).preview();return o&&typeof o=="function"?o(s):s}next(e,a,o,r){let s=this.getScheduler(e,a),n=m.rating(o);if(n===d.Manual)throw new Error("Cannot review a manual rating");let i=s.review(n);return r&&typeof r=="function"?r(i):i}get_retrievability(e,a,o=!0){let r=m.card(e);a=a?m.time(a):new Date;let s=r.state!==c.New?Math.max(X(a,r.last_review,"days"),0):0,n=r.state!==c.New?this.forgetting_curve(s,+r.stability.toFixed(8)):0;return o?`${(n*100).toFixed(2)}%`:n}rollback(e,a,o){let r=m.card(e),s=m.review_log(a);if(s.rating===d.Manual)throw new Error("Cannot rollback a manual rating");let n,i,l;switch(s.state){case c.New:n=s.due,i=void 0,l=0;break;case c.Learning:case c.Relearning:case c.Review:n=s.review,i=s.due,l=r.lapses-(s.rating===d.Again&&s.state===c.Review?1:0);break}let u={...r,due:n,stability:s.stability,difficulty:s.difficulty,elapsed_days:s.last_elapsed_days,scheduled_days:s.scheduled_days,reps:Math.max(0,r.reps-1),lapses:Math.max(0,l),learning_steps:s.learning_steps,state:s.state,last_review:i};return o&&typeof o=="function"?o(u):u}forget(e,a,o=!1,r){let s=m.card(e);a=m.time(a);let n=s.state===c.New?0:X(a,s.due,"days"),i={rating:d.Manual,state:s.state,due:s.due,stability:s.stability,difficulty:s.difficulty,elapsed_days:0,last_elapsed_days:s.elapsed_days,scheduled_days:n,learning_steps:s.learning_steps,review:a},u={card:{...s,due:a,stability:0,difficulty:0,elapsed_days:0,scheduled_days:0,reps:o?0:s.reps,lapses:o?0:s.lapses,learning_steps:0,state:c.New,last_review:s.last_review},log:i};return r&&typeof r=="function"?r(u):u}reschedule(e,a=[],o={}){let{recordLogHandler:r,reviewsOrderBy:s,skipManual:n=!0,now:i=new Date,update_memory_state:l=!1}=o;s&&typeof s=="function"&&a.sort(s),n&&(a=a.filter(C=>C.rating!==d.Manual));let u=new ft(this),h=u.reschedule(o.first_card||fe(),a),b=h.length,k=m.card(e),g=u.calculateManualRecord(k,i,b?h[b-1]:void 0,l);return r&&typeof r=="function"?{collections:h.map(r),reschedule_item:g?r(g):null}:{collections:h,reschedule_item:g}}},ua=t=>new ut(t||{});var po=ua({enable_fuzz:!1}),$=(t=new Date)=>[t.getFullYear(),String(t.getMonth()+1).padStart(2,"0"),String(t.getDate()).padStart(2,"0")].join("-");function pt(t,e=new Date){let a=new Date(e);t[$(a)]||a.setDate(a.getDate()-1);let o=0;for(;t[$(a)];)o++,a.setDate(a.getDate()-1);return o}var B=(t,e)=>e+"/"+t.id;function da(t,e,a=new Date){let o=[],r=[],s=e.days[$(a)],n=1/0;for(let l of t){let u=e.history[B(l,e.mode)];u?+new Date(u.due)<=a?o.push(l):n=Math.min(n,+new Date(u.due)):r.push(l)}o.sort((l,u)=>Date.parse(e.history[B(l,e.mode)].due)-Date.parse(e.history[B(u,e.mode)].due));let i=e.goal+(s?.extra||0)-(s?.new||0);return{due:o.length,fresh:r.length,next:n,card:o[0]||(i>0?r[0]:void 0)}}function mt(t,e=new Date){let a=t?{...t,due:new Date(t.due),last_review:new Date(t.last_review)}:fe(e);return po.repeat(a,e)}function pa(t,e,a,o=new Date){let r=B(e,t.mode),s=$(o),n=t.history[r],i={...t.days[s]},l=mt(n,o)[a].card;t.history[r]={...l,due:l.due.toISOString(),last_review:l.last_review.toISOString()};let u=t.days[s]||={};return u.total=(u.total||0)+1,n||(u.new=(u.new||0)+1),()=>{n?t.history[r]=n:delete t.history[r],Object.keys(i).length?t.days[s]=i:delete t.days[s]}}function ht(t){let e=Math.round(t/6e4);return e<60?Math.max(1,e)+"m":e<1440?Math.round(e/60)+"h":Math.round(e/1440)+"d"}var O=()=>({mode:"speak",deck:"starter",topic:"",saved:!1,goal:10,history:{},days:{},stars:{},speed:1,autoplay:!0}),Le=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’'?!.,]/g,"").replace(/\s/g,"");var K=t=>t&&typeof t=="object"&&!Array.isArray(t),W=t=>{if(!t)throw Error("Invalid progress file")},ma=t=>Number.isSafeInteger(t)&&t>=0&&t<1e8,ha=/^(?:[pcs]\d{1,3}-\d{1,3}|d[a-f0-9]{20}\.-?\d{1,21})$/;function A(t){W(K(t)&&K(t.history)&&K(t.stars)&&K(t.days));let e=O();W(["speak","listen"].includes(t.mode)&&[5,10,15,20,30,50].includes(t.goal)&&[.65,.8,1,1.15].includes(t.speed));for(let a of["mode","goal","speed"])e[a]=t[a];/^d[0-9a-f]{20}$/.test(t.deck)&&(e.deck=t.deck),typeof t.topic=="string"&&/^[A-Za-z &]{1,30}$/.test(t.topic)&&(e.topic=t.topic),e.saved=t.saved===!0,e.autoplay=t.autoplay!==!1;for(let[a,o]of Object.entries(t.history)){let[r,s,...n]=a.split("/");W(["speak","listen"].includes(r)&&ha.test(s)&&n.length===0&&K(o));let i={};for(let l of["due","last_review"])W(typeof o[l]=="string"&&Number.isFinite(Date.parse(o[l]))),i[l]=new Date(o[l]).toISOString();for(let l of["state","reps","lapses","elapsed_days","scheduled_days","learning_steps"]){let u=o[l]??0;W(ma(u)),i[l]=u}W(i.state<=3);for(let l of["stability","difficulty"])W(Number.isFinite(o[l])&&o[l]>=0&&o[l]<1e7),i[l]=o[l];e.history[a]=i}for(let[a,o]of Object.entries(t.days)){W(/^\d{4}-\d\d-\d\d$/.test(a)&&K(o));let r=e.days[a]={};for(let s of["total","new","extra"])o[s]!=null&&(W(ma(o[s])),r[s]=o[s])}for(let[a,o]of Object.entries(t.stars))W(ha.test(a)&&o===!0),e.stars[a]=!0;return e}var ze=t=>Object.keys(t.history).length+Object.keys(t.stars).length+Object.keys(t.days).length>0,De=t=>Object.values(t.days).reduce((e,a)=>e+(a.total||0),0);function Pe(t,e){if(!t)return A(e);if(!e)return A(t);let a=A(e);if(!ze(e))return A(t);for(let[o,r]of Object.entries(t.history))(!a.history[o]||r.last_review>a.history[o].last_review)&&(a.history[o]=r);for(let[o,r]of Object.entries(t.days)){let s=a.days[o]||={};for(let n of["total","new","extra"])r[n]!=null&&(s[n]=Math.max(s[n]||0,r[n]))}return Object.assign(a.stars,t.stars),A(a)}async function ct(t){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Array.from(new Uint8Array(e),a=>a.toString(16).padStart(2,"0")).join("")}var de="shuo.study.v1",Fe="shuo.active.v1",ga="shuo.copied.v1",xt=t=>"shuo.user.v1."+t,yt=location.hostname.endsWith(".chatgpt.site"),wt=yt||location.hostname==="notsamuelwang.github.io",Ne=(t,e)=>{if(localStorage.setItem(t,e),localStorage.getItem(t)!==e)throw Error("Local readback failed")},gt=t=>String(t||"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),x=null,J=null,z=!1,bt="Loading Google sign-in\u2026",xa="",Q=!1,pe,qe=!1,H=0,U=!1,Te=0,M=!1,ue=null,Re=0,F,ya=()=>x&&(!navigator.onLine||!M)?z?"Queued":"Offline":x?xa?"Synced":"Sync":M?"Sign in":"Account",We=()=>window.shuoCloud;function wa(){return wt?`<button data-act="account" id="syncBadge" class="syncBadge">${ya()}</button>`:""}function kt(){if(!wt)return"";let t=ze(F.state())?"Sign in & copy progress":"Sign in with Google";return`<section class="cloud"><h3>${x?gt(x.email||"Offline study"):"Save with Google"}</h3>
    <p class="muted">${gt(bt)}</p>
    ${x?`<button class="soft wide" data-act="sync" ${U?"disabled":""}>Sync now</button><button class="soft wide" data-act="logout" ${U||!M?"disabled":""}>Sign out</button>`:`<button data-act="login" class="soft wide" ${!M&&Q?"disabled":""}>${Q||M?t:"Retry Google connection"}</button>`}
    ${yt?'<p class="muted">Open this version where you studied. After a verified save, sign in with the same account on GitHub Pages.</p><a href="https://notsamuelwang.github.io/shuo/" target="_blank" rel="noopener noreferrer">Open the new Shu\u014D</a>':""}
  </section>`}function vt(){return yt?`<button class="migration" data-act="account">${x?gt(bt):"Move your progress to GitHub Pages"} \xB7 ${De(F.state())} local reviews</button>`:""}function D(t,e=""){bt=t,xa=e;let a=document.getElementById("syncBadge");a&&(a.textContent=ya());let o=document.querySelector("#modal[open] .cloud");o&&(o.outerHTML=kt());let r=document.querySelector(".migration");r&&(r.outerHTML=vt())}function je(t){Ne(xt(x.uid),JSON.stringify({rev:J,dirty:z,state:t}))}function ba(t){if(!x){Ne(de,JSON.stringify(t));return}z=!0,Re++,je(t),D("Saved on this device. Sync pending."),ka()}function ka(){clearTimeout(pe),pe=setTimeout(ee,650)}async function ee(){if(!x||U)return;if(!navigator.onLine||!M){D(z?"Saved on this device. Sync will resume online.":"Study offline. Reconnect to sync.");return}clearTimeout(pe);let t=H,e=x.uid;U=!0,D("Checking your Google backup\u2026");let a=Re;try{let o=await We().read(e);if(H!==t)return;let r=A(F.state()),s;z?s=J===o.rev?r:Pe(r,o.state):s=o.state||r;let n=JSON.stringify(s),i=n!==JSON.stringify(o.state),l=o.rev;if(i&&(l=await We().write(e,o.rev,s)),H!==t)return;J=l;let u=(await ct(n)).slice(0,10);if(H!==t)return;if(a!==Re){z=!0,JSON.stringify(r)!==n&&F.replace(Pe(F.state(),s)),je(F.state()),ka();return}z=!1,je(s),JSON.stringify(r)!==n&&F.replace(s),ue&&(Ne(ga,JSON.stringify(ue)),ue=null),Te=0,U=!1,D(`Verified \xB7 ${De(s)} reviews \xB7 ${Object.keys(s.stars).length} saved \xB7 ${u}`,u)}catch(o){if(H!==t)return;U=!1,D(o.message?.startsWith("Backup is too large")?o.message:"Cloud save unverified. Your local copy is intact. Try Sync now when online."),++Te<3&&(pe=setTimeout(ee,Te*5e3))}finally{H===t&&(U=!1)}}async function ca(t){let e=++H;clearTimeout(pe),U=!1,ue=null,Re=0,Te=0;let a=qe;if(qe=!1,M=!0,Q=!0,!t){localStorage.removeItem(Fe);let o=!!x;x=null,J=null,z=!1,o&&F.replace(A(JSON.parse(localStorage.getItem(de)||"null")||O())),D("Sync reviews, bookmarks and settings. Imported cards and recordings stay on this device.");return}try{let o=JSON.parse(localStorage.getItem(xt(t.uid))||"null"),r=A(JSON.parse(localStorage.getItem(de)||"null")||O()),s=JSON.parse(localStorage.getItem(ga)||"null"),n=o?A(o.state):O(),i=!1;if(a&&ze(r)&&(!s||s.uid===t.uid)){let l=await ct(JSON.stringify(r));if(e!==H)return;s?.checksum!==l&&window.confirm(`Copy this device\u2019s ${De(r)} reviews and ${Object.keys(r.stars).length} saved phrases to ${t.email}? Your original will stay here.`)&&(n=o?Pe(r,n):r,ue={uid:t.uid,checksum:l},i=!0)}x=t,J=o?.rev||null,z=i||!!o?.dirty,je(n),Ne(Fe,t.uid),F.replace(n),await ee()}catch{e===H&&(x=null,D("Unable to read device storage. Keep your original app installed."))}}function Be(){Q=!0,M=!1,D("Loading Google sign-in\u2026"),setTimeout(()=>{!M&&Q&&He()},16e3);let t=document.createElement("script");t.src="google.js",t.onerror=He,document.head.append(t)}function He(){if(Q=!1,M=!1,!x)try{let t=localStorage.getItem(Fe),e=t&&JSON.parse(localStorage.getItem(xt(t)));if(e){let a=A(e.state);x={uid:t},J=e.rev,z=e.dirty,F.replace(a)}}catch{}D(x?"Offline study. Reviews will sync when reconnected.":"Progress stays on this device. Connect to sign in.")}function va(t){F=t,wt&&(window.addEventListener("shuo-user",e=>ca(e.detail)),window.addEventListener("shuo-offline",He),window.addEventListener("online",()=>{M?x&&ee():Be()}),window.addEventListener("offline",()=>{x&&D("Offline study. Reviews will sync when reconnected.")}),window.addEventListener("storage",e=>{e.key===Fe&&!e.newValue&&x&&ca(null)}),document.addEventListener("visibilitychange",()=>{x&&(!document.hidden||z)&&ee()}),navigator.onLine?Be():He())}async function Sa(t){if(t==="login"){if(!M){Be();return}qe=!0,D("Choose your Google account\u2026");try{await We().login()}catch(e){qe=!1,D(e.code==="auth/popup-blocked"?"Allow pop-ups for sign-in or open this page in Safari.":"Sign-in did not finish. Try again in Safari.")}}if(t==="logout"){if(z&&!confirm("Changes have not synced. Keep them on this device and sign out?"))return;await We().logout()}t==="sync"&&(!M&&navigator.onLine?Be():await ee())}var mo=`Making plans
I\u2019m in!|\u7B97\u6211\u4E00\u4E2A\uFF01|Su\xE0n=count/w\u01D2=me/y\xED ge=one|Join in when friends suggest a plan.
I\u2019ll pass this time.|\u8FD9\u6B21\u6211\u5C31\u4E0D\u53BB\u4E86\u3002|Zh\xE8 c\xEC=this time/w\u01D2=I/ji\xF9=just/b\xFA q\xF9 le=will sit it out|A soft way to decline without making excuses.
Something came up at the last minute.|\u6211\u4E34\u65F6\u6709\u70B9\u4E8B\u3002|W\u01D2=I/l\xEDnsh\xED=at short notice/y\u01D2u di\u01CEn sh\xEC=have something to deal with|Useful when you have to cancel and want to keep the reason private.
Let\u2019s play it by ear.|\u5230\u65F6\u5019\u518D\u770B\u5427\u3002|D\xE0o sh\xEDhou=when the time comes/z\xE0i k\xE0n=decide then/ba=suggestion|You want to leave the decision open.
It\u2019s a deal, then.|\u90A3\u5C31\u8FD9\u4E48\u5B9A\u4E86\u3002|N\xE0=then/ji\xF9=just/zh\xE8me=like that/d\xECng le=settled|Wrap up a plan after everyone agrees.
Bring a friend if you want.|\u4F60\u53EF\u4EE5\u5E26\u4E2A\u670B\u53CB\u6765\u3002|N\u01D0 k\u011By\u01D0=you can/d\xE0i=bring/ge p\xE9ngyou=a friend/l\xE1i=along|L\xE1i puts the invitation at the speaker\u2019s end.
I\u2019m easy either way.|\u6211\u6CA1\u5565\u610F\u89C1\u3002|W\u01D2=I/m\xE9i sh\xE1=don\u2019t have any/y\xECji\xE0n=objections|Sh\xE1 is a casual version of sh\xE9nme.
Is that still on for tomorrow?|\u660E\u5929\u8FD8\u53BB\u5417\uFF1F|M\xEDngti\u0101n=tomorrow/h\xE1i=still/q\xF9 ma=going?|Check in about an outing you already discussed.
Don\u2019t bail on me!|\u522B\u653E\u6211\u9E3D\u5B50\u554A\uFF01|Bi\xE9=don\u2019t/f\xE0ng w\u01D2 g\u0113zi=stand me up/a=emphasis|Teasing among friends. It can sound accusatory if you\u2019re annoyed.
Can we push it back a bit?|\u80FD\u5F80\u540E\u63A8\u4E00\u70B9\u5417\uFF1F|N\xE9ng=can/w\u01CEng h\xF2u=back/tu\u012B=push/y\xECdi\u01CEn ma=a little?|Ask to move a meeting to a later time.
I\u2019ll see if I can make it.|\u6211\u770B\u770B\u80FD\u4E0D\u80FD\u8D76\u4E0A\u3002|W\u01D2 k\xE0nkan=let me see/n\xE9ng bu n\xE9ng=whether I can/g\u01CEnsh\xE0ng=make it in time|You\u2019re unsure you\u2019ll arrive in time.
Do you have somewhere in mind?|\u4F60\u6709\u60F3\u53BB\u7684\u5730\u65B9\u5417\uFF1F|N\u01D0 y\u01D2u=do you have/xi\u01CEng q\xF9 de=you want to go to/d\xECfang ma=a place?|A way to invite suggestions.
Let\u2019s skip the line and go somewhere else.|\u522B\u6392\u4E86\uFF0C\u6362\u4E00\u5BB6\u5427\u3002|Bi\xE9 p\xE1i le,=let\u2019s stop waiting/hu\xE0n=change/y\xEC ji\u0101 ba=to another place|Say this outside a packed restaurant.
I\u2019ll make a reservation first.|\u6211\u5148\u8BA2\u4E2A\u4F4D\u5B50\u3002|W\u01D2 xi\u0101n=I\u2019ll first/d\xECng=reserve/ge w\xE8izi=a spot|A natural offer when choosing a restaurant.
Count me out of that one.|\u8FD9\u4E2A\u6211\u5C31\u4E0D\u53C2\u52A0\u4E86\u3002|Zh\xE8ge=this one/w\u01D2 ji\xF9=I\u2019ll just/b\xF9 c\u0101nji\u0101 le=skip participating|Opt out of one activity in a longer plan.
We can figure out the details later.|\u7EC6\u8282\u56DE\u5934\u518D\u8BF4\u3002|X\xECji\xE9=details/hu\xEDt\xF3u=later/z\xE0i shu\u014D=talk about then|Hu\xEDt\xF3u means later in this context.
Is anyone else coming?|\u8FD8\u6709\u8C01\u8981\u6765\uFF1F|H\xE1i y\u01D2u=also coming/sh\xE9i=who/y\xE0o l\xE1i=is coming|Ask who else to expect.
You pick the place, I\u2019ll treat.|\u5730\u65B9\u4F60\u6311\uFF0C\u6211\u8BF7\u5BA2\u3002|D\xECfang=the place/n\u01D0 ti\u0101o,=you choose/w\u01D2 q\u01D0ngk\xE8=it\u2019s my treat|Moving d\xECfang up front emphasizes the division of tasks.
I\u2019ve already got plans.|\u6211\u5DF2\u7ECF\u7EA6\u4E86\u4EBA\u4E86\u3002|W\u01D2=I/y\u01D0j\u012Bng=already/yu\u0113 le r\xE9n le=made plans with someone|A polite explanation when declining an invitation.
Just give me a heads-up.|\u63D0\u524D\u8DDF\u6211\u8BF4\u4E00\u58F0\u5C31\u884C\u3002|T\xEDqi\xE1n=in advance/g\u0113n w\u01D2 shu\u014D y\xEC sh\u0113ng=let me know/ji\xF9 x\xEDng=that\u2019s enough|Ji\xF9 x\xEDng signals a small, manageable request.

Banter
Give me a break!|\u5F97\u4E86\u5427\u4F60\uFF01|D\xE9 le ba=oh please/n\u01D0=you|Playfully call out an exaggeration. Save it for friends.
Look who\u2019s talking!|\u4F60\u8FD8\u597D\u610F\u601D\u8BF4\uFF01|N\u01D0=you/h\xE1i=even now/h\u01CEoy\xECsi shu\u014D=have the nerve to say it|A sharp comeback. Smile if you mean it as a joke.
How did you know?|\u4F60\u600E\u4E48\u77E5\u9053\u7684\uFF1F|N\u01D0=you/z\u011Bnme=how/zh\u012Bd\xE0o de=found out|The final de focuses on how they found out.
I\u2019m just messing with you.|\u9017\u4F60\u73A9\u7684\u3002|D\xF2u n\u01D0=tease you/w\xE1n de=just for fun|Use this right after a harmless prank.
Don\u2019t take it seriously.|\u522B\u5F53\u771F\u3002|Bi\xE9=don\u2019t/d\xE0ngzh\u0113n=take seriously|Reassure someone who missed the joke.
You\u2019re such a good sport.|\u4F60\u771F\u5F00\u5F97\u8D77\u73A9\u7B11\u3002|N\u01D0 zh\u0113n=you really/k\u0101i de q\u01D0=can take/w\xE1nxi\xE0o=a joke|Acknowledge that someone took teasing well.
You\u2019ve got some nerve.|\u4F60\u80C6\u5B50\u771F\u5927\u3002|N\u01D0=you/d\u01CEnzi=nerve/zh\u0113n d\xE0=really big|Can sound admiring or critical depending on tone.
I knew you\u2019d say that.|\u6211\u5C31\u77E5\u9053\u4F60\u4F1A\u8FD9\u4E48\u8BF4\u3002|W\u01D2 ji\xF9 zh\u012Bd\xE0o=I just knew/n\u01D0 hu\xEC=you would/zh\xE8me shu\u014D=say that|A playful response to a predictable answer.
Quit showing off.|\u522B\u561A\u745F\u4E86\u3002|Bi\xE9=don\u2019t/d\xE8se le=show off anymore|Very informal. Use with close friends.
You got me there.|\u8FD9\u8FD8\u771F\u628A\u6211\u95EE\u4F4F\u4E86\u3002|Zh\xE8=this/h\xE1i zh\u0113n=really did/b\u01CE w\u01D2=me/w\xE8nzh\xF9 le=stump with a question|Admit someone asked a question you can\u2019t answer.
Nice try!|\u60F3\u5F97\u7F8E\uFF01|Xi\u01CEng=imagine/de m\u011Bi=beautifully|Means \u201Cin your dreams\u201D when someone wants too much.
I\u2019ll let you off this time.|\u8FD9\u6B21\u5C31\u653E\u4F60\u4E00\u9A6C\u3002|Zh\xE8 c\xEC=this time/ji\xF9=just/f\xE0ng n\u01D0 y\xEC m\u01CE=let you off|Dramatic and teasing among equals.
Are you doing that on purpose?|\u4F60\u6545\u610F\u7684\u5427\uFF1F|N\u01D0=you/g\xF9y\xEC de=on purpose/ba=right?|A mock accusation when a friend keeps beating you.
There you go again.|\u4F60\u53C8\u6765\u4E86\u3002|N\u01D0=you/y\xF2u=again/l\xE1i le=here you go|React to a familiar joke or habit.
You really went all out.|\u4F60\u4E5F\u592A\u62FC\u4E86\u5427\u3002|N\u01D0=you/y\u011B t\xE0i=really/p\u012Bn le ba=went all out|For someone trying surprisingly hard.
I\u2019ve got no comeback for that.|\u8FD9\u6211\u8FD8\u771F\u6CA1\u6CD5\u53CD\u9A73\u3002|Zh\xE8=this/w\u01D2 h\xE1i zh\u0113n=I really/m\xE9i f\u01CE=have no way to/f\u01CEnb\xF3=argue back|Concede a point with a laugh.
Don\u2019t get me started.|\u5FEB\u522B\u63D0\u4E86\u3002|Ku\xE0i=please/bi\xE9 t\xED le=don\u2019t bring it up|Often followed by a story about an annoying experience.
You win.|\u7B97\u4F60\u8D62\u3002|Su\xE0n=let\u2019s call it/n\u01D0 y\xEDng=you win|Concede a friendly argument, sometimes reluctantly.
Just my luck!|\u6211\u600E\u4E48\u8FD9\u4E48\u5012\u9709\uFF01|W\u01D2=I/z\u011Bnme=how come/zh\xE8me d\u01CEom\xE9i=so unlucky|Gripe about a run of bad luck.
I almost fell for that.|\u5DEE\u70B9\u5C31\u4FE1\u4E86\u3002|Ch\xE0di\u01CEn=almost/ji\xF9=just/x\xECn le=believed it|After spotting someone\u2019s trick.

Clearing things up
That\u2019s not what I meant.|\u6211\u4E0D\u662F\u90A3\u4E2A\u610F\u601D\u3002|W\u01D2=I/b\xFA sh\xEC=didn\u2019t mean/n\xE0ge y\xECsi=that meaning|Correct a misunderstanding gently.
I got the wrong idea.|\u6211\u4F1A\u9519\u610F\u4E86\u3002|W\u01D2=I/hu\xEC cu\xF2 y\xEC le=misread the intention|Own a mistaken interpretation.
Hang on, let me finish.|\u7B49\u4E00\u4E0B\uFF0C\u542C\u6211\u8BF4\u5B8C\u3002|D\u011Bng y\xEDxi\xE0,=hang on/t\u012Bng w\u01D2=hear me/shu\u014D w\xE1n=finish speaking|Useful during an interruption.
I mixed the two of them up.|\u6211\u628A\u4ED6\u4FE9\u641E\u6DF7\u4E86\u3002|W\u01D2=I/b\u01CE t\u0101 li\u01CE=the two of them/g\u01CEoh\xF9n le=mixed up|Li\u01CE already means two people.
I\u2019m just saying.|\u6211\u5C31\u968F\u53E3\u4E00\u8BF4\u3002|W\u01D2 ji\xF9=I just/su\xEDk\u01D2u=casually/y\xEC shu\u014D=made a remark|Downplay an offhand comment.
Did I hear you right?|\u6211\u6CA1\u542C\u9519\u5427\uFF1F|W\u01D2=I/m\xE9i t\u012Bng cu\xF2=didn\u2019t mishear/ba=right?|React to surprising news.
I meant the other one.|\u6211\u8BF4\u7684\u662F\u53E6\u4E00\u4E2A\u3002|W\u01D2 shu\u014D de=the one I meant/sh\xEC=is/l\xECng y\xED ge=the other one|Clarify which item you were talking about.
We\u2019re talking about different things.|\u54B1\u4FE9\u8BF4\u7684\u4E0D\u662F\u4E00\u56DE\u4E8B\u3002|Z\xE1n li\u01CE=the two of us/shu\u014D de=what we mean/b\xFA sh\xEC=isn\u2019t/y\xED hu\xED sh\xEC=the same thing|Z\xE1n li\u01CE includes you and the listener.
It\u2019s a long story.|\u8BF4\u6765\u8BDD\u957F\u3002|Shu\u014D l\xE1i=to tell it/hu\xE0 ch\xE1ng=it\u2019s a long story|A common four-syllable reply.
Let me put it another way.|\u6211\u6362\u4E2A\u8BF4\u6CD5\u3002|W\u01D2=I/hu\xE0n=change/ge shu\u014Df\u01CE=the wording|Try a different explanation.
I\u2019m not blaming you.|\u6211\u6CA1\u602A\u4F60\u3002|W\u01D2=I/m\xE9i=didn\u2019t/gu\xE0i n\u01D0=blame you|Reassure someone who feels responsible.
Now I get it.|\u8FD9\u4E0B\u6211\u660E\u767D\u4E86\u3002|Zh\xE8 xi\xE0=now/w\u01D2=I/m\xEDngbai le=understand|Zh\xE8 xi\xE0 signals that something just clicked.
Did I get the time wrong?|\u6211\u662F\u4E0D\u662F\u8BB0\u9519\u65F6\u95F4\u4E86\uFF1F|W\u01D2=I/sh\xEC bu sh\xEC=did I/j\xEC cu\xF2=remember wrong/sh\xEDji\u0101n le=the time|A gentle check if you arrive before everyone else.
What does that have to do with me?|\u8FD9\u8DDF\u6211\u6709\u4EC0\u4E48\u5173\u7CFB\uFF1F|Zh\xE8=this/g\u0113n w\u01D2=with me/y\u01D2u sh\xE9nme gu\u0101nxi=has what connection|This can sound defensive.
You\u2019ve got it backwards.|\u4F60\u641E\u53CD\u4E86\u3002|N\u01D0=you/g\u01CEo f\u01CEn le=got it reversed|For switched names, roles, or directions.
I didn\u2019t do it on purpose.|\u6211\u4E0D\u662F\u6545\u610F\u7684\u3002|W\u01D2=I/b\xFA sh\xEC=wasn\u2019t/g\xF9y\xEC de=deliberate|Usually follows a quick apology.
I missed the first part.|\u524D\u9762\u90A3\u6BB5\u6211\u6CA1\u542C\u5230\u3002|Qi\xE1nmian n\xE0 du\xE0n=that first part/w\u01D2=I/m\xE9i t\u012Bngd\xE0o=didn\u2019t hear|Say which part you\u2019d like repeated.
It\u2019s hard to explain in a sentence or two.|\u4E00\u4E24\u53E5\u8BDD\u8BF4\u4E0D\u6E05\u695A\u3002|Y\xEC li\u01CEng j\xF9 hu\xE0=a sentence or two/shu\u014D bu q\u012Bngchu=can\u2019t explain clearly|Explain why you need more time.
Let\u2019s start over.|\u54B1\u4EEC\u4ECE\u5934\u6765\u5427\u3002|Z\xE1nmen=let\u2019s/c\xF3ng t\xF3u=from the beginning/l\xE1i ba=start|Reset a conversation or a shared task.
Forget I said anything.|\u5F53\u6211\u6CA1\u8BF4\u3002|D\xE0ng=pretend/w\u01D2=I/m\xE9i shu\u014D=didn\u2019t say it|Retract a suggestion. Can sound hurt if said abruptly.

Texting
My phone was on silent.|\u6211\u624B\u673A\u8C03\u9759\u97F3\u4E86\u3002|W\u01D2 sh\u01D2uj\u012B=my phone/ti\xE1o j\xECngy\u012Bn le=was set to silent|Explain why you missed a call.
I sent it to the wrong person.|\u6211\u53D1\u9519\u4EBA\u4E86\u3002|W\u01D2=I/f\u0101 cu\xF2=sent to the wrong/r\xE9n le=person|After an accidental message.
Send me your location.|\u7ED9\u6211\u53D1\u4E2A\u5B9A\u4F4D\u3002|G\u011Bi w\u01D2=to me/f\u0101 ge=send a/d\xECngw\xE8i=location pin|Ask for a map pin in a chat.
My signal keeps cutting out.|\u6211\u8FD9\u513F\u4FE1\u53F7\u65AD\u65AD\u7EED\u7EED\u7684\u3002|W\u01D2 zh\xE8r=where I am/x\xECnh\xE0o=signal/du\xE0ndu\xE0nx\xF9x\xF9 de=intermittent|Describe patchy reception.
You\u2019re breaking up.|\u4F60\u8BF4\u8BDD\u4E00\u5361\u4E00\u5361\u7684\u3002|N\u01D0 shu\u014Dhu\xE0=your speech/y\xEC k\u01CE y\xEC k\u01CE de=keeps freezing|Say this on a laggy call.
I can\u2019t hear you on my end.|\u6211\u8FD9\u8FB9\u542C\u4E0D\u5230\u4F60\u8BF4\u8BDD\u3002|W\u01D2 zh\xE8bi\u0101n=on my end/t\u012Bng bu d\xE0o=can\u2019t hear/n\u01D0 shu\u014Dhu\xE0=you speaking|Useful when a microphone is muted.
I\u2019ll call you right back.|\u6211\u9A6C\u4E0A\u7ED9\u4F60\u56DE\u7535\u8BDD\u3002|W\u01D2 m\u01CEsh\xE0ng=I\u2019ll immediately/g\u011Bi n\u01D0=to you/hu\xED di\xE0nhu\xE0=return the call|Promises a prompt callback.
Let\u2019s text instead.|\u54B1\u4EEC\u6253\u5B57\u804A\u5427\u3002|Z\xE1nmen=let\u2019s/d\u01CE z\xEC=type/li\xE1o ba=chat|Switch from voice to messages.
Did my message go through?|\u6211\u53D1\u7684\u6D88\u606F\u4F60\u6536\u5230\u4E86\u5417\uFF1F|W\u01D2 f\u0101 de xi\u0101oxi=the message I sent/n\u01D0=you/sh\u014Dud\xE0o le ma=received it?|Put the message first to make it the topic.
I\u2019ll send you a screenshot.|\u6211\u622A\u4E2A\u56FE\u53D1\u7ED9\u4F60\u3002|W\u01D2=I/ji\xE9 ge t\xFA=take a screenshot/f\u0101 g\u011Bi n\u01D0=send it to you|Two consecutive actions without a linking word.
Add me on WeChat.|\u52A0\u6211\u5FAE\u4FE1\u5427\u3002|Ji\u0101=add/w\u01D2 W\u0113ix\xECn=my WeChat/ba=invitation|For exchanging contact details.
I\u2019ll pull you into the group chat.|\u6211\u62C9\u4F60\u8FDB\u7FA4\u3002|W\u01D2=I/l\u0101 n\u01D0=pull you/j\xECn q\xFAn=into the group|L\u0101 is commonly used for adding people to group chats.
Who\u2019s this?|\u8BF7\u95EE\u4F60\u662F\u54EA\u4F4D\uFF1F|Q\u01D0ngw\xE8n=may I ask/n\u01D0 sh\xEC=you are/n\u01CE w\xE8i=who|Polite when answering an unfamiliar number.
I\u2019m about to lose signal.|\u6211\u8FD9\u513F\u5FEB\u6CA1\u4FE1\u53F7\u4E86\u3002|W\u01D2 zh\xE8r=where I am/ku\xE0i=about to/m\xE9i x\xECnh\xE0o le=lose signal|Warn someone before the call drops.
No rush to reply.|\u4E0D\u7740\u6025\u56DE\u3002|B\xF9 zh\xE1oj\xED=no rush/hu\xED=reply|Take pressure off someone who\u2019s busy.
I\u2019m going to hang up now.|\u90A3\u6211\u5148\u6302\u4E86\u3002|N\xE0=well then/w\u01D2 xi\u0101n=I\u2019ll go ahead and/gu\xE0 le=hang up|A friendly way to end a call.
Did you mute yourself?|\u4F60\u662F\u4E0D\u662F\u9759\u97F3\u4E86\uFF1F|N\u01D0=you/sh\xEC bu sh\xEC=did you/j\xECngy\u012Bn le=mute|Check a silent participant\u2019s microphone.
Can you send a voice message?|\u80FD\u53D1\u6761\u8BED\u97F3\u5417\uFF1F|N\xE9ng=can you/f\u0101 ti\xE1o=send a/y\u01D4y\u012Bn ma=voice message|Ti\xE1o counts messages.
I\u2019ll tag you in the group.|\u6211\u5728\u7FA4\u91CC\u827E\u7279\u4F60\u3002|W\u01D2=I/z\xE0i q\xFAn l\u01D0=in the group/\xE0it\xE8 n\u01D0=tag you|\xC0it\xE8 is a spoken borrowing for the @ symbol.
I missed your message.|\u6211\u6F0F\u770B\u4E86\u4F60\u7684\u6D88\u606F\u3002|W\u01D2=I/l\xF2uk\xE0n le=overlooked/n\u01D0 de xi\u0101oxi=your message|An acknowledgment after a late reply.

Eating out
What\u2019s good here?|\u8FD9\u513F\u4EC0\u4E48\u597D\u5403\uFF1F|Zh\xE8r=here/sh\xE9nme=what/h\u01CEoch\u012B=tastes good|Ask a regular for their pick.
Let\u2019s split the bill.|\u54B1\u4EEC\u5E73\u644A\u5427\u3002|Z\xE1nmen=we/p\xEDngt\u0101n=split evenly/ba=suggestion|Use when everyone is paying the same share.
Leave some room for dessert.|\u7559\u70B9\u809A\u5B50\u5403\u751C\u70B9\u3002|Li\xFA di\u01CEn=save a bit of/d\xF9zi=stomach/ch\u012B ti\xE1ndi\u01CEn=eat dessert|A playful way to say don\u2019t fill up yet.
I\u2019m stuffed.|\u6211\u5403\u6491\u4E86\u3002|W\u01D2=I/ch\u012B=eat/ch\u0113ng le=too full|Stronger than simply saying you\u2019re full.
This one\u2019s on me.|\u8FD9\u987F\u7B97\u6211\u7684\u3002|Zh\xE8 d\xF9n=this meal/su\xE0n w\u01D2 de=count it as mine|Offer to pay for the meal.
Could we have the check?|\u9EBB\u70E6\u7ED3\u4E00\u4E0B\u8D26\u3002|M\xE1fan=please/ji\xE9 y\xEDxi\xE0 zh\xE0ng=settle the bill|Catch the server\u2019s attention first.
I\u2019m saving this seat for someone.|\u8FD9\u513F\u6709\u4EBA\u4E86\u3002|Zh\xE8r=here/y\u01D2u r\xE9n le=someone has it|The seat is taken even if it looks empty.
Can I get this to go?|\u8FD9\u4E2A\u80FD\u6253\u5305\u5417\uFF1F|Zh\xE8ge=this/n\xE9ng=can/d\u01CEb\u0101o ma=pack up?|For leftovers or a takeaway order.
I can\u2019t handle spicy food.|\u6211\u5403\u4E0D\u4E86\u8FA3\u3002|W\u01D2=I/ch\u012B bu li\u01CEo=can\u2019t handle eating/l\xE0=spicy food|Li\u01CEo here refers to ability.
It smells amazing!|\u597D\u9999\u554A\uFF01|H\u01CEo=so/xi\u0101ng=fragrant/a=emphasis|A quick compliment when food arrives.
I\u2019ll have whatever you\u2019re having.|\u6211\u8DDF\u4F60\u5403\u4E00\u6837\u7684\u3002|W\u01D2 g\u0113n n\u01D0=I, like you/ch\u012B=eat/y\xEDy\xE0ng de=the same thing|Let someone else pick.
We\u2019re still waiting on one dish.|\u8FD8\u6709\u4E2A\u83DC\u6CA1\u4E0A\u3002|H\xE1i y\u01D2u=there\u2019s still/ge c\xE0i=a dish/m\xE9i sh\xE0ng=hasn\u2019t been served|Flag a missing item.
Could we sit by the window?|\u6211\u4EEC\u80FD\u5750\u7A97\u8FB9\u5417\uFF1F|W\u01D2men n\xE9ng=can we/zu\xF2=sit/chu\u0101ngbi\u0101n ma=by the window?|Ask before being seated.
Here, try a bite.|\u6765\uFF0C\u5C1D\u4E00\u53E3\u3002|L\xE1i,=here/ch\xE1ng=try/y\xEC k\u01D2u=one bite|Offer someone a taste.
I\u2019m just craving a snack.|\u6211\u5C31\u662F\u5634\u998B\u3002|W\u01D2 ji\xF9sh\xEC=I\u2019m just/zu\u01D0ch\xE1n=craving food|You want a treat even though you aren\u2019t hungry.
That really hits the spot.|\u5403\u5F97\u771F\u8FC7\u763E\u3002|Ch\u012B de=eating this/zh\u0113n=really/gu\xF2y\u01D0n=satisfying|For a meal that satisfies a craving.
I\u2019m cutting back on sugar.|\u6211\u6700\u8FD1\u5728\u63A7\u7CD6\u3002|W\u01D2 zu\xECj\xECn=lately I/z\xE0i=am/k\xF2ng t\xE1ng=limiting sugar|Explain a food preference.
Go ahead and start without me.|\u4F60\u4EEC\u5148\u5403\uFF0C\u4E0D\u7528\u7B49\u6211\u3002|N\u01D0men xi\u0101n ch\u012B,=you all eat first/b\xFA y\xF2ng=don\u2019t need to/d\u011Bng w\u01D2=wait for me|Reassure friends when you\u2019re running late.
I\u2019ll grab a table.|\u6211\u53BB\u5360\u4E2A\u5EA7\u3002|W\u01D2 q\xF9=I\u2019ll go/zh\xE0n ge zu\xF2=save a seat|Useful in a crowded food court.
There\u2019s no way we can finish all this.|\u8FD9\u4E48\u591A\u54B1\u4EEC\u80AF\u5B9A\u5403\u4E0D\u5B8C\u3002|Zh\xE8me du\u014D=this much/z\xE1nmen k\u011Bnd\xECng=we definitely/ch\u012B bu w\xE1n=can\u2019t finish|W\xE1n marks completing the action.

On the move
I\u2019m on my way.|\u6211\u5DF2\u7ECF\u5728\u8DEF\u4E0A\u4E86\u3002|W\u01D2 y\u01D0j\u012Bng=I\u2019m already/z\xE0i l\xF9shang le=on the way|Reassure someone waiting.
I missed my stop.|\u6211\u5750\u8FC7\u7AD9\u4E86\u3002|W\u01D2=I/zu\xF2 gu\xF2 zh\xE0n le=rode past my stop|Use after missing your stop.
Just drop me off here.|\u5728\u8FD9\u513F\u505C\u5C31\u884C\u3002|Z\xE0i zh\xE8r=here/t\xEDng=stop/ji\xF9 x\xEDng=is fine|Tell a driver where to stop.
I\u2019ll walk you out.|\u6211\u9001\u9001\u4F60\u3002|W\u01D2=I/s\xF2ngsong n\u01D0=see you out|Offer to accompany someone leaving.
Which exit should I take?|\u6211\u4ECE\u54EA\u4E2A\u53E3\u51FA\u53BB\uFF1F|W\u01D2 c\xF3ng=I go through/n\u01CEge k\u01D2u=which exit/ch\u016Bq\xF9=go out|For a station with several exits.
I think we\u2019re going the wrong way.|\u54B1\u4EEC\u597D\u50CF\u8D70\u53CD\u4E86\u3002|Z\xE1nmen=we/h\u01CEoxi\xE0ng=seem to/z\u01D2u f\u01CEn le=be going the opposite way|H\u01CEoxi\xE0ng makes the correction less blunt.
Can you give me a lift on your way?|\u80FD\u987A\u8DEF\u634E\u6211\u4E00\u6BB5\u5417\uFF1F|N\xE9ng=can you/sh\xF9nl\xF9=on the way/sh\u0101o w\u01D2=give me a ride/y\xED du\xE0n ma=part of the way?|A casual favor.
Traffic\u2019s barely moving.|\u5835\u5F97\u4E00\u52A8\u4E0D\u52A8\u3002|D\u01D4 de=so jammed/y\xED d\xF2ng b\xFA d\xF2ng=motionless|For gridlock.
Get off at the next stop.|\u4E0B\u4E00\u7AD9\u4E0B\u8F66\u3002|Xi\xE0 y\xED zh\xE0n=next stop/xi\xE0 ch\u0113=get off|Two different uses of xi\xE0.
I\u2019ll be there in ten minutes.|\u6211\u518D\u8FC7\u5341\u5206\u949F\u5C31\u5230\u3002|W\u01D2=I/z\xE0i gu\xF2 sh\xED f\u0113nzh\u014Dng=in another ten minutes/ji\xF9 d\xE0o=will arrive|Give someone an ETA.
I can see you now!|\u6211\u770B\u89C1\u4F60\u4E86\uFF01|W\u01D2=I/k\xE0nji\xE0n=saw/n\u01D0 le=you now|When you spot a friend in a crowd.
You just walked right past me.|\u4F60\u521A\u4ECE\u6211\u65C1\u8FB9\u8D70\u8FC7\u53BB\u3002|N\u01D0 g\u0101ng=you just/c\xF3ng w\u01D2 p\xE1ngbi\u0101n=by my side/z\u01D2u gu\xF2q\xF9=walked past|Tell someone to turn around.
Let\u2019s take a shortcut.|\u54B1\u4EEC\u6284\u8FD1\u8DEF\u5427\u3002|Z\xE1nmen=let\u2019s/ch\u0101o j\xECnl\xF9=take a shortcut/ba=suggestion|For a faster route.
I can\u2019t get a cab.|\u6211\u6253\u4E0D\u5230\u8F66\u3002|W\u01D2=I/d\u01CE bu d\xE0o=can\u2019t get/ch\u0113=a ride|You\u2019ve tried and no ride is available.
I\u2019m lost.|\u6211\u8FF7\u8DEF\u4E86\u3002|W\u01D2=I/m\xEDl\xF9 le=got lost|A simple way to ask for help.
I\u2019ll meet you halfway.|\u6211\u8D70\u8FC7\u53BB\u8FCE\u4F60\u4E00\u4E0B\u3002|W\u01D2 z\u01D2u gu\xF2q\xF9=I\u2019ll walk over/y\xEDng n\u01D0 y\xEDxi\xE0=come meet you|Literally go meet someone on their way.
Keep going straight.|\u4E00\u76F4\u5F80\u524D\u8D70\u3002|Y\xECzh\xED=keep/w\u01CEng qi\xE1n=forward/z\u01D2u=walking|Basic directions.
We\u2019re right across the street.|\u6211\u4EEC\u5C31\u5728\u9A6C\u8DEF\u5BF9\u9762\u3002|W\u01D2men ji\xF9 z\xE0i=we\u2019re right at/m\u01CEl\xF9=the road/du\xECmi\xE0n=opposite side|Ji\xF9 emphasizes how close you are.
Looks like the last train\u2019s gone.|\u672B\u73ED\u8F66\u597D\u50CF\u5F00\u8D70\u4E86\u3002|M\xF2b\u0101nch\u0113=last service/h\u01CEoxi\xE0ng=looks like/k\u0101iz\u01D2u le=left|For the last bus or train of the night.
Walk a little slower, I can\u2019t keep up.|\u8D70\u6162\u70B9\uFF0C\u6211\u8DDF\u4E0D\u4E0A\u3002|Z\u01D2u m\xE0n di\u01CEn,=walk slower/w\u01D2=I/g\u0113n bu sh\xE0ng=can\u2019t keep up|Sh\xE0ng here means catching up.

Friends
Tell me everything!|\u5FEB\u8DDF\u6211\u8BF4\u8BF4\uFF01|Ku\xE0i=come on/g\u0113n w\u01D2=to me/shu\u014Dshuo=tell me about it|An eager invitation to share news.
How do you two know each other?|\u4F60\u4FE9\u600E\u4E48\u8BA4\u8BC6\u7684\uFF1F|N\u01D0 li\u01CE=you two/z\u011Bnme=how/r\xE8nshi de=met|Ask how people first met.
I haven\u2019t seen you around lately.|\u6700\u8FD1\u600E\u4E48\u6CA1\u89C1\u7740\u4F60\uFF1F|Zu\xECj\xECn=lately/z\u011Bnme=how come/m\xE9i ji\xE0nzh\xE1o n\u01D0=haven\u2019t seen you|A friendly opener with a familiar face.
You look familiar.|\u6211\u770B\u4F60\u633A\u773C\u719F\u7684\u3002|W\u01D2 k\xE0n=I think/n\u01D0=you/t\u01D0ng y\u01CEnsh\xFA de=look familiar|You recognize a face but can\u2019t place it.
You haven\u2019t changed a bit.|\u4F60\u4E00\u70B9\u90FD\u6CA1\u53D8\u3002|N\u01D0=you/y\xECdi\u01CEn d\u014Du=even a little/m\xE9i bi\xE0n=haven\u2019t changed|Often said at a reunion.
Tell your mom I said hi.|\u66FF\u6211\u8DDF\u4F60\u5988\u95EE\u4E2A\u597D\u3002|T\xEC w\u01D2=for me/g\u0113n n\u01D0 m\u0101=to your mom/w\xE8n ge h\u01CEo=say hello|T\xEC w\u01D2 means on my behalf.
We really hit it off.|\u6211\u4FE9\u7279\u522B\u804A\u5F97\u6765\u3002|W\u01D2 li\u01CE=the two of us/t\xE8bi\xE9=especially/li\xE1o de l\xE1i=get along in conversation|You find it easy to talk to each other.
It\u2019s really good to see you.|\u89C1\u5230\u4F60\u771F\u597D\u3002|Ji\xE0n d\xE0o n\u01D0=seeing you/zh\u0113n h\u01CEo=really nice|Warm and direct.
I\u2019ve been meaning to ask you something.|\u6211\u4E00\u76F4\u60F3\u95EE\u4F60\u4E2A\u4E8B\u3002|W\u01D2 y\xECzh\xED=I\u2019ve been/xi\u01CEng w\xE8n n\u01D0=wanting to ask you/ge sh\xEC=something|Lead into a new topic.
Come by whenever you\u2019re free.|\u6709\u7A7A\u6765\u5750\u5750\u3002|Y\u01D2u k\xF2ng=when free/l\xE1i=come/zu\xF2zuo=sit awhile|A casual invitation to visit.
Make yourself at home.|\u522B\u89C1\u5916\u3002|Bi\xE9=don\u2019t/ji\xE0nw\xE0i=act like an outsider|To a guest who is being very formal.
I owe you one.|\u6211\u6B20\u4F60\u4E2A\u4EBA\u60C5\u3002|W\u01D2=I/qi\xE0n n\u01D0=owe you/ge r\xE9nq\xEDng=a favor|Acknowledge someone going out of their way.
You didn\u2019t have to bring anything.|\u6765\u5C31\u6765\u561B\uFF0C\u8FD8\u5E26\u4EC0\u4E48\u4E1C\u897F\u5440\u3002|L\xE1i ji\xF9 l\xE1i ma,=just come as you are/h\xE1i d\xE0i=why bring/sh\xE9nme d\u014Dngxi ya=anything|Warm modesty when receiving a gift.
She\u2019s easy to get along with.|\u5979\u633A\u597D\u76F8\u5904\u7684\u3002|T\u0101=she/t\u01D0ng=quite/h\u01CEo xi\u0101ngch\u01D4 de=easy to get along with|Describe someone\u2019s personality.
Keep in touch.|\u5E38\u8054\u7CFB\u554A\u3002|Ch\xE1ng=often/li\xE1nx\xEC=keep in touch/a=friendly tone|A common goodbye.
Let me introduce you two.|\u6211\u7ED9\u4F60\u4EEC\u4ECB\u7ECD\u4E00\u4E0B\u3002|W\u01D2=I/g\u011Bi n\u01D0men=for you both/ji\xE8sh\xE0o y\xEDxi\xE0=make introductions|When two friends haven\u2019t met.
I\u2019ve heard a lot about you.|\u8001\u542C\u4ED6\u63D0\u8D77\u4F60\u3002|L\u01CEo=often/t\u012Bng t\u0101=hear him/t\xEDq\u01D0 n\u01D0=mention you|When a mutual friend talks about someone.
I\u2019m happy for you.|\u771F\u66FF\u4F60\u9AD8\u5174\u3002|Zh\u0113n=really/t\xEC n\u01D0=for you/g\u0101ox\xECng=happy|Respond to someone\u2019s good news.
I can keep a secret.|\u6211\u5634\u5F88\u4E25\u7684\u3002|W\u01D2=I/zu\u01D0=mouth/h\u011Bn y\xE1n de=very tight|A conversational promise of discretion.
You two could be twins.|\u4F60\u4FE9\u957F\u5F97\u4E5F\u592A\u50CF\u4E86\u3002|N\u01D0 li\u01CE=you two/zh\u01CEng de=look/y\u011B t\xE0i xi\xE0ng le=so much alike|Comment on an uncanny resemblance.

Opinions
I\u2019m on your side.|\u6211\u7AD9\u4F60\u8FD9\u8FB9\u3002|W\u01D2=I/zh\xE0n=stand/n\u01D0 zh\xE8bi\u0101n=on your side|Show support in a disagreement.
That depends.|\u90A3\u5F97\u770B\u60C5\u51B5\u3002|N\xE0=that/d\u011Bi=has to/k\xE0n q\xEDngku\xE0ng=depend on circumstances|D\u011Bi here means must.
I\u2019m not so sure about that.|\u90A3\u53EF\u4E0D\u4E00\u5B9A\u3002|N\xE0=that/k\u011B=emphasis/b\xF9 y\xEDd\xECng=not necessarily|Question a confident prediction.
I see your point.|\u4F60\u8BF4\u7684\u6709\u9053\u7406\u3002|N\u01D0 shu\u014D de=what you said/y\u01D2u d\xE0ol\u01D0=makes sense|Acknowledge their reasoning.
I\u2019d look at it differently.|\u6211\u5012\u4E0D\u8FD9\u4E48\u770B\u3002|W\u01D2 d\xE0o=I for one/b\xF9 zh\xE8me k\xE0n=don\u2019t see it that way|D\xE0o helps introduce a contrasting view.
It\u2019s up to you.|\u4F60\u62FF\u4E3B\u610F\u5427\u3002|N\u01D0=you/n\xE1 zh\u01D4yi=decide/ba=suggestion|Hand the decision to someone else.
I\u2019ll go with the majority.|\u6211\u542C\u5927\u5BB6\u7684\u3002|W\u01D2=I/t\u012Bng=go along with/d\xE0ji\u0101 de=everyone\u2019s choice|When choosing as a group.
Either way, it won\u2019t hurt to try.|\u53CD\u6B63\u8BD5\u8BD5\u4E5F\u6CA1\u574F\u5904\u3002|F\u01CEnzh\xE8ng=anyway/sh\xECshi=try/y\u011B m\xE9i hu\xE0ichu=there\u2019s no harm|Encourage a low-stakes attempt.
That\u2019s beside the point.|\u8FD9\u4E0D\u662F\u91CD\u70B9\u3002|Zh\xE8=this/b\xFA sh\xEC=isn\u2019t/zh\xF2ngdi\u01CEn=the main point|Steer a discussion back on track.
I can\u2019t make up my mind.|\u6211\u62FF\u4E0D\u5B9A\u4E3B\u610F\u3002|W\u01D2=I/n\xE1 bu d\xECng=can\u2019t settle on/zh\u01D4yi=a decision|For indecision between options.
Let\u2019s hear what she thinks.|\u542C\u542C\u5979\u600E\u4E48\u8BF4\u5427\u3002|T\u012Bngting=let\u2019s hear/t\u0101=she/z\u011Bnme shu\u014D ba=what she says|Invite another opinion.
You have the final say.|\u4F60\u8BF4\u4E86\u7B97\u3002|N\u01D0=you/shu\u014D le su\xE0n=have the final say|The listener gets to decide.
If you ask me, it\u2019s worth it.|\u8981\u6211\u8BF4\uFF0C\u633A\u503C\u7684\u3002|Y\xE0o w\u01D2 shu\u014D,=if you ask me/t\u01D0ng zh\xED de=quite worthwhile|Y\xE0o w\u01D2 shu\u014D introduces your take.
It\u2019s really a matter of taste.|\u8FD9\u5C31\u770B\u4E2A\u4EBA\u559C\u597D\u4E86\u3002|Zh\xE8 ji\xF9 k\xE0n=this depends on/g\xE8r\xE9n x\u01D0h\xE0o le=personal preference|A neutral way to accept differences.
I\u2019d have to think about it.|\u8FD9\u4E2A\u6211\u5F97\u60F3\u60F3\u3002|Zh\xE8ge=this/w\u01D2 d\u011Bi=I need to/xi\u01CEngxiang=think it over|Buy time before answering.
I wouldn\u2019t go that far.|\u5012\u4E5F\u6CA1\u90A3\u4E48\u5938\u5F20\u3002|D\xE0o y\u011B=actually/m\xE9i n\xE0me=not that/ku\u0101zh\u0101ng=extreme|Tone down an exaggeration.
That sounds a bit risky.|\u542C\u7740\u6709\u70B9\u60AC\u3002|T\u012Bngzhe=it sounds/y\u01D2udi\u01CEn=a little/xu\xE1n=uncertain|Casual concern about a shaky plan.
It\u2019s easier said than done.|\u8BF4\u8D77\u6765\u5BB9\u6613\uFF0C\u505A\u8D77\u6765\u96BE\u3002|Shu\u014D q\u01D0l\xE1i=to say it/r\xF3ngy\xEC,=easy/zu\xF2 q\u01D0l\xE1i=to do it/n\xE1n=hard|Compare talking with actually doing.
I\u2019m fine with that arrangement.|\u8FD9\u4E48\u5B89\u6392\u6211\u6CA1\u95EE\u9898\u3002|Zh\xE8me \u0101np\xE1i=arranging it this way/w\u01D2=I/m\xE9i w\xE8nt\xED=have no problem|Accept the proposed plan.
You\u2019ve convinced me.|\u4F60\u8BF4\u670D\u6211\u4E86\u3002|N\u01D0=you/shu\u014Df\xFA=convinced/w\u01D2 le=me|Let someone know you changed your mind.

Apologies & support
That was my bad.|\u662F\u6211\u6CA1\u8003\u8651\u5468\u5230\u3002|Sh\xEC w\u01D2=it was me/m\xE9i k\u01CEol\u01DC zh\u014Dud\xE0o=didn\u2019t think it through|Take responsibility for overlooking something.
Sorry to keep you waiting.|\u4E0D\u597D\u610F\u601D\uFF0C\u8BA9\u4F60\u4E45\u7B49\u4E86\u3002|B\xF9 h\u01CEoy\xECsi,=sorry/r\xE0ng n\u01D0=made you/ji\u01D4 d\u011Bng le=wait a long time|For arriving late.
I\u2019ll make it up to you.|\u6211\u4F1A\u8865\u507F\u4F60\u7684\u3002|W\u01D2 hu\xEC=I will/b\u01D4ch\xE1ng n\u01D0 de=make it up to you|A sincere promise after letting someone down.
Don\u2019t beat yourself up.|\u522B\u592A\u81EA\u8D23\u4E86\u3002|Bi\xE9 t\xE0i=don\u2019t be too/z\xECz\xE9 le=hard on yourself|Comfort a friend who feels guilty.
It\u2019s no big deal.|\u591A\u5927\u70B9\u4E8B\u513F\u554A\u3002|Du\u014D d\xE0=how big/di\u01CEn sh\xECr a=a little thing|Casual reassurance. Avoid using it to dismiss real hurt.
You\u2019ve done your best.|\u4F60\u5DF2\u7ECF\u5C3D\u529B\u4E86\u3002|N\u01D0 y\u01D0j\u012Bng=you\u2019ve already/j\xECn l\xEC le=done your best|Reassure someone after a disappointment.
I shouldn\u2019t have said that.|\u6211\u4E0D\u8BE5\u90A3\u4E48\u8BF4\u3002|W\u01D2 b\xF9 g\u0101i=I shouldn\u2019t/n\xE0me shu\u014D=say that|Own a hurtful remark.
I didn\u2019t mean to interrupt.|\u4E0D\u597D\u610F\u601D\uFF0C\u6253\u65AD\u4F60\u4E86\u3002|B\xF9 h\u01CEoy\xECsi,=sorry/d\u01CEdu\xE0n n\u01D0 le=interrupted you|Hand the conversation back.
Let me know if you need anything.|\u6709\u4E8B\u968F\u65F6\u627E\u6211\u3002|Y\u01D2u sh\xEC=if something comes up/su\xEDsh\xED=anytime/zh\u01CEo w\u01D2=reach out to me|Make an open offer of help.
I\u2019m here for you.|\u6709\u6211\u5728\u5462\u3002|Y\u01D2u w\u01D2=you\u2019ve got me/z\xE0i ne=right here|A short, warm reassurance.
Take your time.|\u6162\u6162\u6765\u3002|M\xE0nman=slowly/l\xE1i=go about it|Encourage someone to go at their own pace.
Thanks for sticking up for me.|\u8C22\u8C22\u4F60\u66FF\u6211\u8BF4\u8BDD\u3002|Xi\xE8xie n\u01D0=thank you/t\xEC w\u01D2=on my behalf/shu\u014Dhu\xE0=speaking up|Thank someone who defended you.
That must\u2019ve been tough.|\u633A\u4E0D\u5BB9\u6613\u7684\u5427\u3002|T\u01D0ng=quite/b\xF9 r\xF3ngy\xEC de=hard/ba=I imagine|Acknowledge effort or hardship.
I\u2019ll leave you to it.|\u90A3\u6211\u4E0D\u6253\u6270\u4F60\u4E86\u3002|N\xE0 w\u01D2=then I/b\xF9 d\u01CEr\u01CEo n\u01D0 le=won\u2019t disturb you anymore|End a call with a busy friend.
You\u2019ve been a huge help.|\u4F60\u53EF\u5E2E\u4E86\u6211\u5927\u5FD9\u4E86\u3002|N\u01D0 k\u011B=you really/b\u0101ng le w\u01D2=helped me/d\xE0 m\xE1ng le=a lot|K\u011B here strengthens your thanks.
I take back what I said.|\u6211\u6536\u56DE\u521A\u624D\u7684\u8BDD\u3002|W\u01D2 sh\u014Duhu\xED=I take back/g\u0101ngc\xE1i de hu\xE0=what I just said|Retract something clearly.
I\u2019m listening. Go on.|\u4F60\u63A5\u7740\u8BF4\uFF0C\u6211\u542C\u7740\u5462\u3002|N\u01D0 ji\u0113zhe shu\u014D,=keep going/w\u01D2 t\u012Bngzhe ne=I\u2019m listening|Encourage someone to continue.
It\u2019s all in the past.|\u90FD\u8FC7\u53BB\u4E86\u3002|D\u014Du=all/gu\xF2qu le=has passed|Put a past disagreement behind you.
You don\u2019t have to explain.|\u4F60\u4E0D\u7528\u89E3\u91CA\u3002|N\u01D0 b\xFA y\xF2ng=you don\u2019t need to/ji\u011Bsh\xEC=explain|Tone matters. Say it gently to reassure.
I\u2019m rooting for you!|\u6211\u7ED9\u4F60\u52A0\u6CB9\uFF01|W\u01D2 g\u011Bi n\u01D0=I\u2019m cheering for you/ji\u0101y\xF3u=go for it|Offer encouragement before a challenge.

Work & study
I\u2019m running behind.|\u6211\u8FDB\u5EA6\u6709\u70B9\u6162\u3002|W\u01D2 j\xECnd\xF9=my progress/y\u01D2udi\u01CEn m\xE0n=a little slow|Give an honest update.
It slipped my mind.|\u6211\u7ED9\u5FD8\u4E86\u3002|W\u01D2=I/g\u011Bi w\xE0ng le=totally forgot|G\u011Bi adds an informal sense of something happening accidentally.
I\u2019m swamped right now.|\u6211\u8FD9\u4F1A\u513F\u5FD9\u4E0D\u8FC7\u6765\u3002|W\u01D2 zh\xE8 hu\xECr=right now I/m\xE1ng bu gu\xF2l\xE1i=can\u2019t keep up with the work|For more work than you can handle.
I\u2019ll take care of it.|\u8FD9\u4E8B\u4EA4\u7ED9\u6211\u5427\u3002|Zh\xE8 sh\xEC=this matter/ji\u0101o g\u011Bi w\u01D2 ba=leave it to me|Volunteer for a task.
How\u2019s it coming along?|\u5F04\u5F97\u600E\u4E48\u6837\u4E86\uFF1F|N\xF2ng de=working on it/z\u011Bnmey\xE0ng le=how\u2019s it going now|Ask about a task you both know about.
I\u2019m stuck here.|\u6211\u5361\u5728\u8FD9\u513F\u4E86\u3002|W\u01D2 k\u01CE=I\u2019m stuck/z\xE0i zh\xE8r le=at this part|Point at a problem or a line of text.
Can you walk me through it?|\u4F60\u80FD\u7ED9\u6211\u6F14\u793A\u4E00\u904D\u5417\uFF1F|N\u01D0 n\xE9ng=can you/g\u011Bi w\u01D2=for me/y\u01CEnsh\xEC y\xED bi\xE0n ma=demonstrate once|Ask for a demonstration.
When\u2019s it due?|\u4EC0\u4E48\u65F6\u5019\u4EA4\uFF1F|Sh\xE9nme sh\xEDhou=when/ji\u0101o=turn in|For an assignment or document.
I\u2019ve got the hang of it.|\u6211\u627E\u5230\u7A8D\u95E8\u4E86\u3002|W\u01D2 zh\u01CEod\xE0o=I found/qi\xE0om\xE9n le=the trick|You figured out a technique.
Let\u2019s call it a day.|\u4ECA\u5929\u5C31\u5230\u8FD9\u513F\u5427\u3002|J\u012Bnti\u0101n=today/ji\xF9 d\xE0o zh\xE8r ba=let\u2019s stop here|End a study or work session.
I\u2019m still getting used to it.|\u6211\u8FD8\u5728\u9002\u5E94\u3002|W\u01D2 h\xE1i z\xE0i=I\u2019m still/sh\xECy\xECng=adjusting|For a new job, city or routine.
I zoned out for a second.|\u6211\u521A\u8D70\u795E\u4E86\u3002|W\u01D2 g\u0101ng=I just/z\u01D2ush\xE9n le=lost focus|Admit you missed what was said.
Could you take a look for me?|\u5E2E\u6211\u770B\u4E00\u773C\u884C\u5417\uFF1F|B\u0101ng w\u01D2=for me/k\xE0n y\xEC y\u01CEn=take a quick look/x\xEDng ma=okay?|Y\xEC y\u01CEn suggests a brief glance.
I\u2019ll give it another shot.|\u6211\u518D\u8BD5\u4E00\u6B21\u3002|W\u01D2 z\xE0i=I\u2019ll again/sh\xEC y\xED c\xEC=try once|After a failed attempt.
I can\u2019t concentrate.|\u6211\u96C6\u4E2D\u4E0D\u4E86\u6CE8\u610F\u529B\u3002|W\u01D2=I/j\xEDzh\u014Dng bu li\u01CEo=can\u2019t focus/zh\xF9y\xECl\xEC=attention|Describe trouble focusing.
We\u2019re short on time.|\u65F6\u95F4\u6709\u70B9\u7D27\u3002|Sh\xEDji\u0101n=time/y\u01D2udi\u01CEn j\u01D0n=a little tight|Gently signal that you need to hurry.
My mind went blank.|\u6211\u8111\u5B50\u4E00\u7247\u7A7A\u767D\u3002|W\u01D2 n\u01CEozi=my mind/y\xED pi\xE0n k\xF2ngb\xE1i=completely blank|For freezing during a test or presentation.
Let\u2019s split up the work.|\u54B1\u4EEC\u5206\u4E00\u4E0B\u5DE5\u5427\u3002|Z\xE1nmen=let\u2019s/f\u0113n y\xEDxi\xE0 g\u014Dng ba=divide the work|Assign tasks within a group.
I\u2019m almost done.|\u6211\u5FEB\u5F04\u5B8C\u4E86\u3002|W\u01D2 ku\xE0i=I\u2019m almost/n\xF2ng w\xE1n le=done with it|N\xF2ng stands in for a task both people know.
You\u2019re picking it up fast!|\u4F60\u4E0A\u624B\u771F\u5FEB\uFF01|N\u01D0 sh\xE0ngsh\u01D2u=you get the hang of it/zh\u0113n ku\xE0i=really fast|Compliment someone learning a new skill.

At home
Did you leave the door open?|\u4F60\u662F\u4E0D\u662F\u6CA1\u5173\u95E8\uFF1F|N\u01D0 sh\xEC bu sh\xEC=did you/m\xE9i gu\u0101n m\xE9n=leave the door unclosed|Check a hunch without asserting it.
I\u2019m going to crash.|\u6211\u5148\u7761\u4E86\u3002|W\u01D2 xi\u0101n=I\u2019ll go ahead/shu\xEC le=go to sleep|A casual goodnight when others are still awake.
I overslept.|\u6211\u7761\u8FC7\u5934\u4E86\u3002|W\u01D2 shu\xEC=I slept/gu\xF2t\xF3u le=too long|Explain why you\u2019re late.
I tossed and turned all night.|\u6211\u4E00\u665A\u4E0A\u7FFB\u6765\u8986\u53BB\u7761\u4E0D\u7740\u3002|W\u01D2 y\xEC w\u01CEnshang=all night I/f\u0101nl\xE1if\xF9q\xF9=tossed and turned/shu\xEC bu zh\xE1o=couldn\u2019t fall asleep|Describe a restless night.
Keep it down a little.|\u5C0F\u70B9\u58F0\u3002|Xi\u01CEo di\u01CEn=a little lower/sh\u0113ng=volume|A quick request in a quiet place.
I\u2019ll do the dishes.|\u7897\u6211\u6765\u6D17\u3002|W\u01CEn=dishes/w\u01D2 l\xE1i=I\u2019ll take care of/x\u01D0=washing|Move w\u01CEn up front to claim that chore.
Can you move over a bit?|\u80FD\u5F80\u65C1\u8FB9\u632A\u632A\u5417\uFF1F|N\xE9ng=can you/w\u01CEng p\xE1ngbi\u0101n=to the side/nu\xF3nuo ma=move a bit|Ask for room on a couch.
We\u2019re out of paper towels.|\u53A8\u623F\u7EB8\u7528\u5B8C\u4E86\u3002|Ch\xFAf\xE1ngzh\u01D0=paper towels/y\xF2ng w\xE1n le=used up|Y\xF2ng w\xE1n works for household supplies.
The power\u2019s out.|\u505C\u7535\u4E86\u3002|T\xEDng=stopped/di\xE0n le=power|A quick announcement when the lights go off.
I\u2019ll be right out.|\u6211\u9A6C\u4E0A\u51FA\u6765\u3002|W\u01D2 m\u01CEsh\xE0ng=I\u2019ll right away/ch\u016Bl\xE1i=come out|When someone is waiting outside.
Make sure you lock up.|\u8BB0\u5F97\u628A\u95E8\u9501\u597D\u3002|J\xECde=remember/b\u01CE m\xE9n=the door/su\u01D2 h\u01CEo=lock properly|H\u01CEo emphasizes doing it thoroughly.
I can\u2019t find my keys anywhere.|\u6211\u94A5\u5319\u600E\u4E48\u90FD\u627E\u4E0D\u5230\u3002|W\u01D2 y\xE0oshi=my keys/z\u011Bnme d\u014Du=no matter what/zh\u01CEo bu d\xE0o=can\u2019t find|When you\u2019ve looked everywhere.
The delivery\u2019s here.|\u5916\u5356\u5230\u4E86\u3002|W\xE0im\xE0i=takeout/d\xE0o le=has arrived|For a food delivery.
Do you mind if I open the window?|\u6211\u5F00\u7A97\u4F60\u4ECB\u610F\u5417\uFF1F|W\u01D2 k\u0101i chu\u0101ng=I open the window/n\u01D0 ji\xE8y\xEC ma=do you mind?|State the action before asking about it.
The Wi-Fi\u2019s down again.|\u7F51\u53C8\u65AD\u4E86\u3002|W\u01CEng=internet/y\xF2u=again/du\xE0n le=disconnected|Y\xF2u conveys a repeated annoyance.
I\u2019d better get going.|\u6211\u8BE5\u8D70\u4E86\u3002|W\u01D2 g\u0101i=I should/z\u01D2u le=get going now|Start saying goodbye after a visit.
I\u2019m too tired to move.|\u6211\u7D2F\u5F97\u4E0D\u60F3\u52A8\u3002|W\u01D2 l\xE8i de=I\u2019m so tired/b\xF9 xi\u01CEng d\xF2ng=don\u2019t want to move|De links the feeling to its effect.
It\u2019s your turn to take out the trash.|\u8F6E\u5230\u4F60\u5012\u5783\u573E\u4E86\u3002|L\xFAn d\xE0o n\u01D0=your turn/d\xE0o l\u0101j\u012B le=take out the trash|L\xFAn d\xE0o marks whose turn it is.
I\u2019ll pick it up on the way home.|\u6211\u56DE\u5BB6\u8DEF\u4E0A\u987A\u4FBF\u62FF\u3002|W\u01D2 hu\xED ji\u0101 l\xF9shang=on my way home/sh\xF9nbi\xE0n=while I\u2019m at it/n\xE1=pick it up|Sh\xF9nbi\xE0n adds an errand to an existing trip.
I just want some peace and quiet.|\u6211\u5C31\u60F3\u5B89\u9759\u4E00\u4F1A\u513F\u3002|W\u01D2 ji\xF9 xi\u01CEng=I just want/\u0101nj\xECng=quiet/y\xEDhu\xECr=for a while|Ask for a little space.

Everyday reactions
That scared me!|\u5413\u6211\u4E00\u8DF3\uFF01|Xi\xE0 w\u01D2=scared me/y\xED ti\xE0o=into jumping|An immediate reaction to a surprise.
What a waste!|\u592A\u53EF\u60DC\u4E86\uFF01|T\xE0i=so/k\u011Bx\u012B le=regrettable|For a missed opportunity or something going to waste.
That\u2019s a relief.|\u8FD9\u6211\u5C31\u653E\u5FC3\u4E86\u3002|Zh\xE8=that/w\u01D2 ji\xF9=now I/f\xE0ngx\u012Bn le=feel relieved|After hearing reassuring news.
You read my mind.|\u4F60\u8BF4\u5230\u6211\u5FC3\u574E\u513F\u91CC\u4E86\u3002|N\u01D0 shu\u014D d\xE0o=you spoke right to/w\u01D2 x\u012Bnk\u01CEnr l\u01D0 le=what\u2019s in my heart|Someone put your feelings into words.
I can\u2019t stand it anymore.|\u6211\u53D7\u4E0D\u4E86\u4E86\u3002|W\u01D2=I/sh\xF2u bu li\u01CEo le=can\u2019t take it anymore|Express frustration or discomfort.
That cracked me up.|\u7B11\u6B7B\u6211\u4E86\u3002|Xi\xE0os\u01D0=dying of laughter/w\u01D2 le=me|Very casual. Common in chats.
I\u2019m so jealous!|\u6211\u597D\u7FA1\u6155\u554A\uFF01|W\u01D2 h\u01CEo=I\u2019m so/xi\xE0nm\xF9 a=envious|Usually friendly admiration.
I\u2019ve never seen anything like it.|\u6211\u5934\u4E00\u56DE\u89C1\u3002|W\u01D2=I/t\xF3u y\xEC hu\xED=first time/ji\xE0n=see|A casual alternative to d\xEC y\u012B c\xEC.
You\u2019re telling me!|\u53EF\u4E0D\u662F\u561B\uFF01|K\u011B b\xFA sh\xEC=exactly/ma=emphasis|Strong agreement despite the negative wording.
That brings back memories.|\u4E00\u4E0B\u5B50\u60F3\u8D77\u4EE5\u524D\u7684\u4E8B\u4E86\u3002|Y\xEDxi\xE0zi=suddenly/xi\u01CEngq\u01D0=remember/y\u01D0qi\xE1n de sh\xEC le=things from before|When a song or place reminds you of the past.
That doesn\u2019t sound right.|\u542C\u8D77\u6765\u4E0D\u592A\u5BF9\u3002|T\u012Bng q\u01D0l\xE1i=it sounds/b\xFA t\xE0i du\xEC=not quite right|Express doubt without flatly disagreeing.
I\u2019m speechless.|\u6211\u90FD\u4E0D\u77E5\u9053\u8BF4\u4EC0\u4E48\u597D\u4E86\u3002|W\u01D2 d\u014Du=I even/b\xF9 zh\u012Bd\xE0o=don\u2019t know/shu\u014D sh\xE9nme h\u01CEo le=what to say|Can signal gratitude, shock or exasperation.
What are the odds?|\u54EA\u6709\u8FD9\u4E48\u5DE7\u7684\u4E8B\uFF1F|N\u01CE y\u01D2u=how could there be/zh\xE8me qi\u01CEo de sh\xEC=such a coincidence|May express disbelief or suspicion.
You\u2019re a lifesaver!|\u4F60\u53EF\u6551\u4E86\u6211\u4E86\uFF01|N\u01D0 k\u011B=you really/ji\xF9 le w\u01D2 le=saved me|Thank someone for timely help.
I can\u2019t wait!|\u6211\u90FD\u7B49\u4E0D\u53CA\u4E86\uFF01|W\u01D2 d\u014Du=I already/d\u011Bng bu j\xED le=can\u2019t wait|Excitement about something coming up.
At least we made it.|\u597D\u6B79\u8D76\u4E0A\u4E86\u3002|H\u01CEod\u01CEi=at least/g\u01CEnsh\xE0ng le=made it in time|Relief after rushing.
That figures.|\u6211\u5C31\u731C\u5230\u4E86\u3002|W\u01D2 ji\xF9=I already/c\u0101i d\xE0o le=guessed it|A result matched your expectations.
This is getting out of hand.|\u8FD9\u4E5F\u592A\u4E0D\u50CF\u8BDD\u4E86\u3002|Zh\xE8 y\u011B t\xE0i=this is really/b\xFA xi\xE0nghu\xE0 le=unacceptable|A strong criticism of behavior.
I\u2019m torn.|\u6211\u597D\u7EA0\u7ED3\u554A\u3002|W\u01D2 h\u01CEo=I\u2019m really/ji\u016Bji\xE9 a=conflicted|Very common when both choices appeal to you.
What a small world!|\u4E16\u754C\u771F\u5C0F\uFF01|Sh\xECji\xE8=the world/zh\u0113n xi\u01CEo=really small|For running into someone unexpectedly.`,Ca=mo.split(`

`).map((t,e)=>{let[a,...o]=t.split(`
`);return o.map((r,s)=>{let[n,i,l,u]=r.split("|"),h=l.split("/").map(k=>k.split("=")),b=h.map(([k])=>k).join(" ")+({"\uFF01":"!","\uFF1F":"?"}[i.at(-1)]||".");return{id:"s"+e+"-"+s,en:n,py:b,zh:i,parts:h,topic:a,tip:u,pattern:"When to say it",scene:!0}})});var ho=`Making plans|Are you free *?|N\u01D0=you/*/y\u01D2u k\xF2ng ma=have time?|\u4F60*\u6709\u7A7A\u5417\uFF1F|Place the time before y\u01D2u k\xF2ng. Ask this before suggesting a plan.
tonight|j\u012Bnw\u01CEn|\u4ECA\u665A
tomorrow|m\xEDngti\u0101n|\u660E\u5929
this weekend|zh\xE8 zh\u014Dum\xF2|\u8FD9\u5468\u672B
later|d\u011Bng hu\xECr|\u7B49\u4F1A\u513F
after work|xi\xE0 b\u0101n y\u01D0h\xF2u|\u4E0B\u73ED\u4EE5\u540E
on Friday|x\u012Bngq\u012Bw\u01D4|\u661F\u671F\u4E94
at noon|zh\u014Dngw\u01D4|\u4E2D\u5348

Everyday life|I\u2019m too lazy to *.|W\u01D2=I/l\u01CEnde=can\u2019t be bothered to/*|\u6211\u61D2\u5F97*\u3002|L\u01CEnde goes right before the thing you don\u2019t feel like doing. It\u2019s casual and a little self-deprecating.
cook|zu\xF2 f\xE0n|\u505A\u996D
get up|q\u01D0chu\xE1ng|\u8D77\u5E8A
go out|ch\u016Bm\xE9n|\u51FA\u95E8
wash the dishes|x\u01D0 w\u01CEn|\u6D17\u7897
explain|ji\u011Bsh\xEC|\u89E3\u91CA
change clothes|hu\xE0n y\u012Bfu|\u6362\u8863\u670D
type|d\u01CE z\xEC|\u6253\u5B57

Reactions|That\u2019s actually pretty *.|H\xE1i=actually/t\u01D0ng=quite/*/de=emphasis|\u8FD8\u633A*\u7684\u3002|H\xE1i t\u01D0ng \u2026 de often signals a pleasant surprise. You can say it on its own as a reaction.
good|b\xFAcu\xF2|\u4E0D\u9519
fun|h\u01CEow\xE1n|\u597D\u73A9
interesting|y\u01D2u y\xECsi|\u6709\u610F\u601D
hard|n\xE1n|\u96BE
useful|y\u01D2uy\xF2ng|\u6709\u7528
cheap|pi\xE1nyi|\u4FBF\u5B9C
cute|k\u011B\u2019\xE0i|\u53EF\u7231

Getting help|Can I borrow * for a second?|N\xE9ng=could/ji\xE8 w\u01D2=lend me/*/ma=question|\u80FD\u501F\u6211*\u5417\uFF1F|Ji\xE8 w\u01D2 means \u201Clend me.\u201D In casual conversation, leave out the subject when it\u2019s clear whom you\u2019re asking.
a pen|y\xEC zh\u012B b\u01D0|\u4E00\u652F\u7B14
your phone|n\u01D0 de sh\u01D2uj\u012B|\u4F60\u7684\u624B\u673A
a charger|ch\u014Dngdi\xE0nq\xEC|\u5145\u7535\u5668
your umbrella|n\u01D0 de s\u01CEn|\u4F60\u7684\u4F1E
a pair of scissors|y\xEC b\u01CE ji\u01CEnd\u0101o|\u4E00\u628A\u526A\u5200
a power bank|ch\u014Dngdi\xE0nb\u01CEo|\u5145\u7535\u5B9D
your headphones|n\u01D0 de \u011Brj\u012B|\u4F60\u7684\u8033\u673A

Food & drinks|Please leave out the *.|M\xE1fan n\u01D0=please/bi\xE9 f\xE0ng=don\u2019t add/*|\u9EBB\u70E6\u4F60\u522B\u653E*\u3002|Bi\xE9 before a verb tells someone to avoid doing it. M\xE1fan n\u01D0 softens the request.
cilantro|xi\u0101ngc\xE0i|\u9999\u83DC
green onions|c\u014Dng|\u8471
sugar|t\xE1ng|\u7CD6
garlic|su\xE0n|\u849C
chili|l\xE0ji\u0101o|\u8FA3\u6912
ice|b\u012Bng|\u51B0
peanuts|hu\u0101sh\u0113ng|\u82B1\u751F

Catching up|I\u2019ve been really into * lately.|W\u01D2=I/zu\xECj\xECn=lately/m\xED sh\xE0ng le=got really into/*|\u6211\u6700\u8FD1\u8FF7\u4E0A\u4E86*\u3002|M\xED sh\xE0ng le describes getting hooked on something new. It works for activities and things.
climbing|p\u0101ny\xE1n|\u6500\u5CA9
playing basketball|d\u01CE l\xE1nqi\xFA|\u6253\u7BEE\u7403
cooking|zu\xF2 f\xE0n|\u505A\u996D
running|p\u01CEob\xF9|\u8DD1\u6B65
watching TV series|zhu\u012B j\xF9|\u8FFD\u5267
photography|sh\xE8y\u01D0ng|\u6444\u5F71
playing guitar|t\xE1n j\xEDt\u0101|\u5F39\u5409\u4ED6

Getting around|I\u2019m waiting for you *.|W\u01D2=I/z\xE0i=at/*/d\u011Bng n\u01D0=waiting for you|\u6211\u5728*\u7B49\u4F60\u3002|Give the location before the action. The person you\u2019re waiting for goes after d\u011Bng.
at the entrance|m\xE9nk\u01D2u|\u95E8\u53E3
downstairs|l\xF3uxi\xE0|\u697C\u4E0B
outside|w\xE0imian|\u5916\u9762
at the station|ch\u0113zh\xE0n|\u8F66\u7AD9
at the intersection|l\xF9k\u01D2u|\u8DEF\u53E3
in the lobby|d\xE0t\u012Bng|\u5927\u5385
at the usual spot|l\u01CEo d\xECfang|\u8001\u5730\u65B9

Making plans|Let\u2019s * if we get a chance.|Y\u01D2u k\xF2ng,=when free/w\u01D2men=we/y\xECq\u01D0=together/*/ba=suggestion|\u6709\u7A7A\u6211\u4EEC\u4E00\u8D77*\u5427\u3002|Starting with y\u01D2u k\xF2ng keeps the invitation open-ended. Use y\xECq\u01D0 to include the other person.
get a meal|ch\u012B g\xE8 f\xE0n|\u5403\u4E2A\u996D
get coffee|h\u0113 k\u0101f\u0113i|\u559D\u5496\u5561
hang out|ch\u016Bq\xF9 w\xE1n|\u51FA\u53BB\u73A9
see a movie|k\xE0n di\xE0ny\u01D0ng|\u770B\u7535\u5F71
go hiking|p\xE1 sh\u0101n|\u722C\u5C71
play some games|d\u01CE y\xF3ux\xEC|\u6253\u6E38\u620F
go shopping|gu\xE0ng ji\u0113|\u901B\u8857

Everyday life|I forgot to *.|W\u01D2=I/w\xE0ng le=forgot to/*|\u6211\u5FD8\u4E86*\u3002|Put the action after w\xE0ng le. For forgetting to bring something, use d\xE0i before the object.
bring my keys|d\xE0i y\xE0oshi|\u5E26\u94A5\u5319
reply to your message|hu\xED n\u01D0 xi\u0101oxi|\u56DE\u4F60\u6D88\u606F
turn off the light|gu\u0101n d\u0113ng|\u5173\u706F
set an alarm|d\xECng n\xE0ozh\u014Dng|\u5B9A\u95F9\u949F
charge my phone|g\u011Bi sh\u01D2uj\u012B ch\u014Dngdi\xE0n|\u7ED9\u624B\u673A\u5145\u7535
tell you|g\xE0osu n\u01D0|\u544A\u8BC9\u4F60
lock the door|su\u01D2 m\xE9n|\u9501\u95E8

Reactions|That\u2019s a little too *, don\u2019t you think?|Zh\xE8=this/y\u011B t\xE0i=really too/*/le ba=don\u2019t you think?|\u8FD9\u4E5F\u592A*\u4E86\u5427\uFF1F|Y\u011B t\xE0i \u2026 le ba adds disbelief. With a positive word, the same pattern can sound impressed.
expensive|gu\xEC|\u8D35
fast|ku\xE0i|\u5FEB
sudden|t\u016Br\xE1n|\u7A81\u7136
awkward|g\u0101ng\xE0|\u5C34\u5C2C
complicated|f\xF9z\xE1|\u590D\u6742
far|yu\u01CEn|\u8FDC
ridiculous|l\xEDp\u01D4|\u79BB\u8C31

Getting help|I don\u2019t know how to * yet.|W\u01D2=I/h\xE1i b\xFA hu\xEC=don\u2019t know how yet/*|\u6211\u8FD8\u4E0D\u4F1A*\u3002|Hu\xEC is about learned ability. H\xE1i b\xFA hu\xEC leaves room for learning later.
say this|shu\u014D zh\xE8ge|\u8BF4\u8FD9\u4E2A
use this|y\xF2ng zh\xE8ge|\u7528\u8FD9\u4E2A
drive|k\u0101i ch\u0113|\u5F00\u8F66
swim|y\xF3uy\u01D2ng|\u6E38\u6CF3
order food in Mandarin|y\xF2ng Zh\u014Dngw\xE9n di\u01CEn c\xE0i|\u7528\u4E2D\u6587\u70B9\u83DC
pronounce this sound|f\u0101 zh\xE8ge y\u012Bn|\u53D1\u8FD9\u4E2A\u97F3
use chopsticks|y\xF2ng ku\xE0izi|\u7528\u7B77\u5B50

Food & drinks|Could we get another *?|N\xE9ng=could/z\xE0i l\xE1i=bring another/*/ma=question|\u80FD\u518D\u6765*\u5417\uFF1F|Z\xE0i asks for a repeat. The measure word changes with the type of item you order.
glass of water|y\xEC b\u0113i shu\u01D0|\u4E00\u676F\u6C34
bowl of noodles|y\xEC w\u01CEn mi\xE0n|\u4E00\u7897\u9762
plate of dumplings|y\xEC p\xE1n ji\u01CEozi|\u4E00\u76D8\u997A\u5B50
pot of tea|y\xEC h\xFA ch\xE1|\u4E00\u58F6\u8336
pair of chopsticks|y\xEC shu\u0101ng ku\xE0izi|\u4E00\u53CC\u7B77\u5B50
bottle of soda|y\xEC p\xEDng q\xECshu\u01D0|\u4E00\u74F6\u6C7D\u6C34
spoon|y\xED b\u01CE sh\xE1ozi|\u4E00\u628A\u52FA\u5B50

Catching up|Have you been * lately?|N\u01D0=you/zu\xECj\xECn=lately/y\u01D2u m\xE9iy\u01D2u=have you?/*|\u4F60\u6700\u8FD1\u6709\u6CA1\u6709*\uFF1F|Y\u01D2u m\xE9iy\u01D2u asks whether something has happened. It already makes this a question, so skip ma.
working out|ji\xE0nsh\u0113n|\u5065\u8EAB
working overtime|ji\u0101 b\u0101n|\u52A0\u73ED
seeing him|ji\xE0n d\xE0o t\u0101|\u89C1\u5230\u4ED6
staying up late|\xE1oy\xE8|\u71AC\u591C
traveling|ch\u016Bq\xF9 l\u01DAy\xF3u|\u51FA\u53BB\u65C5\u6E38
practicing Mandarin|li\xE0n Zh\u014Dngw\xE9n|\u7EC3\u4E2D\u6587
going home|hu\xED ji\u0101|\u56DE\u5BB6

Getting around|Is there * nearby?|Zh\xE8 f\xF9j\xECn=around here/y\u01D2u=is there/*/ma=question|\u8FD9\u9644\u8FD1\u6709*\u5417\uFF1F|Mention the area first and use y\u01D2u to ask what\u2019s there.
a restroom|c\xE8su\u01D2|\u5395\u6240
a convenience store|bi\xE0nl\xECdi\xE0n|\u4FBF\u5229\u5E97
a pharmacy|y\xE0odi\xE0n|\u836F\u5E97
a place to park|t\xEDngch\u0113 de d\xECfang|\u505C\u8F66\u7684\u5730\u65B9
a caf\xE9|k\u0101f\u0113igu\u01CEn|\u5496\u5561\u9986
a bus stop|g\u014Dngji\u0101ozh\xE0n|\u516C\u4EA4\u7AD9
a bank|y\xEDnh\xE1ng|\u94F6\u884C

Making plans|Let me * first.|W\u01D2=I/xi\u0101n=first/*|\u6211\u5148*\u3002|Xi\u0101n before the verb signals the first step. It can also be a gentle way to pause the conversation.
check|k\xE0n y\xEDxi\xE0|\u770B\u4E00\u4E0B
ask around|w\xE8nwen|\u95EE\u95EE
think it over|xi\u01CEngxiang|\u60F3\u60F3
change clothes|hu\xE0n ji\xE0n y\u012Bfu|\u6362\u4EF6\u8863\u670D
make a call|d\u01CE g\xE8 di\xE0nhu\xE0|\u6253\u4E2A\u7535\u8BDD
finish this|b\u01CE zh\xE8ge zu\xF2 w\xE1n|\u628A\u8FD9\u4E2A\u505A\u5B8C
wash my hands|x\u01D0 g\xE8 sh\u01D2u|\u6D17\u4E2A\u624B

Everyday life|I didn\u2019t have time to *.|W\u01D2=I/m\xE9i l\xE1idej\xED=didn\u2019t get a chance to/*|\u6211\u6CA1\u6765\u5F97\u53CA*\u3002|M\xE9i l\xE1idej\xED suggests that time ran out before you could act.
eat breakfast|ch\u012B z\u01CEof\xE0n|\u5403\u65E9\u996D
say goodbye|d\xE0o bi\xE9|\u9053\u522B
buy tickets|m\u01CEi pi\xE0o|\u4E70\u7968
take a picture|p\u0101i zh\xE0o|\u62CD\u7167
reply|hu\xED xi\u0101oxi|\u56DE\u6D88\u606F
ask him|w\xE8n t\u0101|\u95EE\u4ED6
finish watching|k\xE0n w\xE1n|\u770B\u5B8C

Reactions|I really didn\u2019t expect *.|Zh\u0113n=really/m\xE9i xi\u01CEngd\xE0o=didn\u2019t expect/*|\u771F\u6CA1\u60F3\u5230*\u3002|M\xE9i xi\u01CEngd\xE0o introduces an unexpected outcome. Follow it with a full statement.
you to come|n\u01D0 hu\xEC l\xE1i|\u4F60\u4F1A\u6765
it to be so easy|zh\xE8me r\xF3ngy\xEC|\u8FD9\u4E48\u5BB9\u6613
so many people to show up|l\xE1i le zh\xE8me du\u014D r\xE9n|\u6765\u4E86\u8FD9\u4E48\u591A\u4EBA
him to remember|t\u0101 h\xE1i j\xECde|\u4ED6\u8FD8\u8BB0\u5F97
it to rain|hu\xEC xi\xE0 y\u01D4|\u4F1A\u4E0B\u96E8
us to win|w\u01D2men n\xE9ng y\xEDng|\u6211\u4EEC\u80FD\u8D62
to run into you here|n\xE9ng z\xE0i zh\xE8r p\xE8ngd\xE0o n\u01D0|\u80FD\u5728\u8FD9\u513F\u78B0\u5230\u4F60

Getting help|Would it be convenient for you to *?|N\u01D0=you/f\u0101ngbi\xE0n=convenient/*/ma=question|\u4F60\u65B9\u4FBF*\u5417\uFF1F|F\u0101ngbi\xE0n checks whether a request fits someone\u2019s schedule. It gives them an easy way to decline.
talk now|xi\xE0nz\xE0i shu\u014Dhu\xE0|\u73B0\u5728\u8BF4\u8BDD
pick me up|l\xE1i ji\u0113 w\u01D2|\u6765\u63A5\u6211
send me the address|b\u01CE d\xECzh\u01D0 f\u0101 g\u011Bi w\u01D2|\u628A\u5730\u5740\u53D1\u7ED9\u6211
take a call|ji\u0113 di\xE0nhu\xE0|\u63A5\u7535\u8BDD
come over|gu\xF2l\xE1i y\xEDxi\xE0|\u8FC7\u6765\u4E00\u4E0B
give me a hand|b\u0101ng g\xE8 m\xE1ng|\u5E2E\u4E2A\u5FD9
meet tomorrow|m\xEDngti\u0101n ji\xE0nmi\xE0n|\u660E\u5929\u89C1\u9762

Food & drinks|Do you want to try *?|N\u01D0=you/xi\u01CEng bu xi\u01CEng=want to?/ch\xE1ngchang=try a taste/*|\u4F60\u60F3\u4E0D\u60F3\u5C1D\u5C1D*\uFF1F|Repeating ch\xE1ng makes this sound like an invitation to try just a little.
this dish|zh\xE8 d\xE0o c\xE0i|\u8FD9\u9053\u83DC
my cooking|w\u01D2 de sh\u01D2uy\xEC|\u6211\u7684\u624B\u827A
this soup|zh\xE8ge t\u0101ng|\u8FD9\u4E2A\u6C64
the local snacks|d\u0101ngd\xEC de xi\u01CEoch\u012B|\u5F53\u5730\u7684\u5C0F\u5403
this tea|zh\xE8 zh\u01D2ng ch\xE1|\u8FD9\u79CD\u8336
the cake|d\xE0ng\u0101o|\u86CB\u7CD5
a bite of mine|w\u01D2 de|\u6211\u7684

Catching up|How did * go?|*/z\u011Bnmey\xE0ng=how was it?|*\u600E\u4E48\u6837\uFF1F|Name an event or experience, then say z\u011Bnmey\xE0ng to ask for the other person\u2019s take.
your interview|n\u01D0 de mi\xE0nsh\xEC|\u4F60\u7684\u9762\u8BD5
the exam|k\u01CEosh\xEC|\u8003\u8BD5
the date|yu\u0113hu\xEC|\u7EA6\u4F1A
yesterday\u2019s game|zu\xF3ti\u0101n de b\u01D0s\xE0i|\u6628\u5929\u7684\u6BD4\u8D5B
the meeting|hu\xECy\xEC|\u4F1A\u8BAE
your trip|zh\xE8 c\xEC l\u01DAx\xEDng|\u8FD9\u6B21\u65C5\u884C
your first day at work|d\xEC y\u012B ti\u0101n sh\xE0ng b\u0101n|\u7B2C\u4E00\u5929\u4E0A\u73ED

Getting around|How do I get to *?|Q\xF9=go to/*/z\u011Bnme z\u01D2u=which way?|\u53BB*\u600E\u4E48\u8D70\uFF1F|Put the destination between q\xF9 and z\u011Bnme z\u01D2u to ask for directions.
the airport|j\u012Bch\u01CEng|\u673A\u573A
the city center|sh\xEC zh\u014Dngx\u012Bn|\u5E02\u4E2D\u5FC3
the train station|hu\u01D2ch\u0113zh\xE0n|\u706B\u8F66\u7AD9
the exit|ch\u016Bk\u01D2u|\u51FA\u53E3
the hotel|ji\u01D4di\xE0n|\u9152\u5E97
the shopping mall|sh\u0101ngch\u01CEng|\u5546\u573A
the beach|h\u01CEibi\u0101n|\u6D77\u8FB9

Making plans|We could always *.|Sh\xEDz\xE0i b\xF9 x\xEDng,=if all else fails/w\u01D2men ji\xF9=we can just/*/ba=suggestion|\u5B9E\u5728\u4E0D\u884C\uFF0C\u6211\u4EEC\u5C31*\u5427\u3002|Offer a fallback with sh\xEDz\xE0i b\xF9 x\xEDng. The backup plan follows ji\xF9.
order takeout|di\u01CEn w\xE0im\xE0i|\u70B9\u5916\u5356
walk there|z\u01D2u gu\xF2q\xF9|\u8D70\u8FC7\u53BB
wait a bit longer|z\xE0i d\u011Bng y\xEDhu\xECr|\u518D\u7B49\u4E00\u4F1A\u513F
go somewhere else|hu\xE0n g\xE8 d\xECfang|\u6362\u4E2A\u5730\u65B9
go next time|xi\xE0 c\xEC z\xE0i q\xF9|\u4E0B\u6B21\u518D\u53BB
eat at home|z\xE0i ji\u0101 ch\u012B|\u5728\u5BB6\u5403
ask someone|zh\u01CEo r\xE9n w\xE8nwen|\u627E\u4EBA\u95EE\u95EE

Everyday life|I\u2019m getting more and more *.|W\u01D2=I/yu\xE8l\xE1iyu\xE8=more and more/*/le=change|\u6211\u8D8A\u6765\u8D8A*\u4E86\u3002|Yu\xE8l\xE1iyu\xE8 goes before the quality that\u2019s changing. Le makes the change feel current.
tired|l\xE8i|\u7D2F
busy|m\xE1ng|\u5FD9
nervous|j\u01D0nzh\u0101ng|\u7D27\u5F20
curious|h\xE0oq\xED|\u597D\u5947
confident|y\u01D2u z\xECx\xECn|\u6709\u81EA\u4FE1
hungry|\xE8|\u997F
sleepy|k\xF9n|\u56F0

Reactions|That makes me want to *.|T\u012Bng n\u01D0 zh\xE8me y\xEC shu\u014D,=hearing you say that/w\u01D2 d\u014Du xi\u01CEng=even I want to/*/le=now|\u542C\u4F60\u8FD9\u4E48\u4E00\u8BF4\uFF0C\u6211\u90FD\u60F3*\u4E86\u3002|This conversational lead-in connects what the other person just said to a change of heart.
go too|q\xF9|\u53BB
try it|sh\xECshi|\u8BD5\u8BD5
see it|k\xE0nkan|\u770B\u770B
buy one|m\u01CEi y\xED ge|\u4E70\u4E00\u4E2A
learn it|xu\xE9|\u5B66
go home|hu\xED ji\u0101|\u56DE\u5BB6
meet him|ji\xE0njian t\u0101|\u89C1\u89C1\u4ED6

Getting help|Don\u2019t forget to *.|Bi\xE9=don\u2019t/w\xE0ng le=forget/*|\u522B\u5FD8\u4E86*\u3002|Bi\xE9 w\xE0ng le is an everyday reminder. Use it with friends and family.
bring your ID|d\xE0i sh\u0113nf\xE8nzh\xE8ng|\u5E26\u8EAB\u4EFD\u8BC1
text me|g\u011Bi w\u01D2 f\u0101 xi\u0101oxi|\u7ED9\u6211\u53D1\u6D88\u606F
take your umbrella|d\xE0i s\u01CEn|\u5E26\u4F1E
close the window|gu\u0101n chu\u0101nghu|\u5173\u7A97\u6237
save it|b\u01CEoc\xFAn|\u4FDD\u5B58
call me back|g\u011Bi w\u01D2 hu\xED di\xE0nhu\xE0|\u7ED9\u6211\u56DE\u7535\u8BDD
bring a jacket|d\xE0i ji\xE0n w\xE0it\xE0o|\u5E26\u4EF6\u5916\u5957

Food & drinks|I\u2019m not really used to *.|W\u01D2=I/b\xFA t\xE0i=not very/x\xEDgu\xE0n=used to/*|\u6211\u4E0D\u592A\u4E60\u60EF*\u3002|B\xFA t\xE0i is a softer way to express discomfort or a mild dislike.
eating spicy food|ch\u012B l\xE0|\u5403\u8FA3
drinking coffee|h\u0113 k\u0101f\u0113i|\u559D\u5496\u5561
eating so late|zh\xE8me w\u01CEn ch\u012B f\xE0n|\u8FD9\u4E48\u665A\u5403\u996D
eating alone|y\xED ge r\xE9n ch\u012B f\xE0n|\u4E00\u4E2A\u4EBA\u5403\u996D
using chopsticks|y\xF2ng ku\xE0izi|\u7528\u7B77\u5B50
drinking ice water|h\u0113 b\u012Bngshu\u01D0|\u559D\u51B0\u6C34
this flavor|zh\xE8ge w\xE8idao|\u8FD9\u4E2A\u5473\u9053

Catching up|Do you still remember *?|N\u01D0=you/h\xE1i j\xECde=still remember/*/ma=question|\u4F60\u8FD8\u8BB0\u5F97*\u5417\uFF1F|Use h\xE1i to ask whether a memory is still there. The part after j\xECde can be a person, place or event.
me|w\u01D2|\u6211
that place|n\xE0ge d\xECfang|\u90A3\u4E2A\u5730\u65B9
the first time we met|w\u01D2men d\xEC y\u012B c\xEC ji\xE0nmi\xE0n|\u6211\u4EEC\u7B2C\u4E00\u6B21\u89C1\u9762
his name|t\u0101 de m\xEDngzi|\u4ED6\u7684\u540D\u5B57
our teacher|w\u01D2men de l\u01CEosh\u012B|\u6211\u4EEC\u7684\u8001\u5E08
that song|n\xE0 sh\u01D2u g\u0113|\u90A3\u9996\u6B4C
what I said|w\u01D2 shu\u014D de hu\xE0|\u6211\u8BF4\u7684\u8BDD

Getting around|Let me know when you get to *.|D\xE0o=arrive at/*/le=once/g\u0113n w\u01D2 shu\u014D y\xEC sh\u0113ng=let me know|\u5230*\u4E86\u8DDF\u6211\u8BF4\u4E00\u58F0\u3002|The arrival comes first. Shu\u014D y\xEC sh\u0113ng means giving someone a quick heads-up.
the airport|j\u012Bch\u01CEng|\u673A\u573A
the station|ch\u0113zh\xE0n|\u8F66\u7AD9
the hotel|ji\u01D4di\xE0n|\u9152\u5E97
the entrance|m\xE9nk\u01D2u|\u95E8\u53E3
the office|b\xE0ng\u014Dngsh\xEC|\u529E\u516C\u5BA4
the restaurant|c\u0101nt\u012Bng|\u9910\u5385
school|xu\xE9xi\xE0o|\u5B66\u6821

Making plans|How about we meet *?|W\u01D2men=we/*/ji\xE0n,=meet/z\u011Bnmey\xE0ng=how about?|\u6211\u4EEC*\u89C1\uFF0C\u600E\u4E48\u6837\uFF1F|Make a concrete suggestion and add z\u011Bnmey\xE0ng at the end to ask what they think.
at seven|q\u012B di\u01CEn|\u4E03\u70B9
tomorrow morning|m\xEDngti\u0101n z\u01CEoshang|\u660E\u5929\u65E9\u4E0A
at the usual spot|z\xE0i l\u01CEo d\xECfang|\u5728\u8001\u5730\u65B9
after class|xi\xE0 k\xE8 y\u01D0h\xF2u|\u4E0B\u8BFE\u4EE5\u540E
at the subway entrance|z\xE0i d\xECti\u011Bk\u01D2u|\u5728\u5730\u94C1\u53E3
in half an hour|b\xE0n g\xE8 xi\u01CEosh\xED h\xF2u|\u534A\u4E2A\u5C0F\u65F6\u540E
next week|xi\xE0 zh\u014Du|\u4E0B\u5468

Everyday life|I\u2019d rather *.|W\u01D2=I/h\xE1ishi=on second thought/g\xE8ng xi\u01CEng=would prefer to/*|\u6211\u8FD8\u662F\u66F4\u60F3*\u3002|Use h\xE1ishi g\xE8ng xi\u01CEng to express a preference after considering another option.
stay home|d\u0101i z\xE0i ji\u0101|\u5F85\u5728\u5BB6
go by myself|z\xECj\u01D0 q\xF9|\u81EA\u5DF1\u53BB
sleep in|shu\xEC g\xE8 l\u01CEnji\xE0o|\u7761\u4E2A\u61D2\u89C9
take the subway|zu\xF2 d\xECti\u011B|\u5750\u5730\u94C1
wait and see|z\xE0i d\u011Bngd\u011Bng k\xE0n|\u518D\u7B49\u7B49\u770B
go for a walk|ch\u016Bq\xF9 s\xE0nb\xF9|\u51FA\u53BB\u6563\u6B65
talk in person|d\u0101ngmi\xE0n li\xE1o|\u5F53\u9762\u804A`,St=t=>t[0].toUpperCase()+t.slice(1),Ct=ho.split(`

`).map((t,e)=>{let[a,...o]=t.split(`
`),[r,s,n,i,l]=a.split("|"),u=St(n.split("/").map(h=>h==="*"?"\u2026":h.split("=")[0]).join(" "));return o.map((h,b)=>{let[k,g,C]=h.split("|"),we=n.split("/").map(be=>be==="*"?[g,k]:be.split("="));we[0][0]=St(we[0][0]);let oa=St(s.replace("*",k));return{id:"p"+e+"-"+b,group:30+e,topic:r,pattern:u,tip:l,en:oa,parts:we,zh:i.replace("*",C),py:we.map(be=>be[0]).join(" ")+oa.slice(-1)}})});var co=`Making plans|Y\xE0o bu y\xE0o + action?|Say the verb in its positive and negative forms to ask a yes-or-no question. This one makes a casual invitation.
Want to grab a bite?|N\u01D0=you/y\xE0o bu y\xE0o=want to?/ch\u012B di\u01CEnr=eat a little/d\u014Dngxi=food|\u4F60\u8981\u4E0D\u8981\u5403\u70B9\u513F\u4E1C\u897F\uFF1F
Want to get some coffee?|N\u01D0=you/y\xE0o bu y\xE0o=want to?/q\xF9=go/h\u0113 k\u0101f\u0113i=drink coffee|\u4F60\u8981\u4E0D\u8981\u53BB\u559D\u5496\u5561\uFF1F
Want to come along?|N\u01D0=you/y\xE0o bu y\xE0o=want to?/y\xECq\u01D0=together/l\xE1i=come|\u4F60\u8981\u4E0D\u8981\u4E00\u8D77\u6765\uFF1F

Catching up|I thought \u2026 \xB7 W\u01D2 y\u01D0w\xE9i \u2026|Use y\u01D0w\xE9i when you\u2019ve just realized your assumption was wrong. Put the whole thing you believed after it.
I thought you weren\u2019t coming.|W\u01D2=I/y\u01D0w\xE9i=thought/n\u01D0=you/b\xF9 l\xE1i le=weren\u2019t coming|\u6211\u4EE5\u4E3A\u4F60\u4E0D\u6765\u4E86\u3002
I thought you knew.|W\u01D2=I/y\u01D0w\xE9i=thought/n\u01D0=you/zh\u012Bd\xE0o=knew|\u6211\u4EE5\u4E3A\u4F60\u77E5\u9053\u3002
I thought you were joking.|W\u01D2=I/y\u01D0w\xE9i=thought/n\u01D0=you/z\xE0i=in the middle of/k\u0101i w\xE1nxi\xE0o=joking|\u6211\u4EE5\u4E3A\u4F60\u5728\u5F00\u73A9\u7B11\u3002

Reactions|T\xE0i + description + le!|Wrap a description in t\xE0i \u2026 le to show a strong reaction. Your tone can make it a compliment or a complaint.
That\u2019s hilarious!|T\xE0i=so/h\u01CEoxi\xE0o=funny/le=emphasis|\u592A\u597D\u7B11\u4E86\uFF01
That\u2019s way too expensive!|T\xE0i=too/gu\xEC=expensive/le=emphasis|\u592A\u8D35\u4E86\uFF01
What a coincidence!|T\xE0i=so/qi\u01CEo=coincidental/le=emphasis|\u592A\u5DE7\u4E86\uFF01

Making plans|How about \u2026? \xB7 Y\xE0ob\xF9 \u2026|Put y\xE0ob\xF9 before a suggestion. It sounds like you\u2019re offering an option for the other person to consider.
How about we go tomorrow?|Y\xE0ob\xF9=how about/w\u01D2men=we/m\xEDngti\u0101n=tomorrow/q\xF9=go|\u8981\u4E0D\u6211\u4EEC\u660E\u5929\u53BB\uFF1F
How about we take a cab?|Y\xE0ob\xF9=how about/w\u01D2men=we/d\u01CE ch\u0113=take a cab/ba=suggestion|\u8981\u4E0D\u6211\u4EEC\u6253\u8F66\u5427\uFF1F
How about another day?|Y\xE0ob\xF9=how about/g\u01CEiti\u0101n=another day/ba=suggestion|\u8981\u4E0D\u6539\u5929\u5427\uFF1F

Everyday life|I\u2019m about to \u2026 \xB7 W\u01D2 zh\xE8ng y\xE0o \u2026|Zh\xE8ng y\xE0o puts you right on the verge of doing something. It\u2019s handy when someone catches you at just the right moment.
I\u2019m just about to head out.|W\u01D2=I/zh\xE8ng y\xE0o=am just about to/ch\u016Bm\xE9n=head out|\u6211\u6B63\u8981\u51FA\u95E8\u3002
I was just about to call you.|W\u01D2=I/zh\xE8ng y\xE0o=was about to/g\u011Bi n\u01D0=to you/d\u01CE di\xE0nhu\xE0=make a call|\u6211\u6B63\u8981\u7ED9\u4F60\u6253\u7535\u8BDD\u3002
I was just about to say that.|W\u01D2=I/zh\xE8ng y\xE0o=was about to/shu\u014D=say/zh\xE8ge=this|\u6211\u6B63\u8981\u8BF4\u8FD9\u4E2A\u3002

Food & drinks|A little less \xB7 Sh\u01CEo + verb + di\u01CEnr|Put sh\u01CEo before the action and di\u01CEnr before the ingredient to ask for a little less.
Go easy on the sugar, please.|M\xE1fan n\u01D0=please/sh\u01CEo f\xE0ng=put less/di\u01CEnr t\xE1ng=a bit of sugar|\u9EBB\u70E6\u4F60\u5C11\u653E\u70B9\u513F\u7CD6\u3002
A little less ice, please.|M\xE1fan n\u01D0=please/sh\u01CEo ji\u0101=add less/di\u01CEnr b\u012Bng=a bit of ice|\u9EBB\u70E6\u4F60\u5C11\u52A0\u70B9\u513F\u51B0\u3002
Go easy on the chili, please.|M\xE1fan n\u01D0=please/sh\u01CEo f\xE0ng=put less/di\u01CEnr l\xE0ji\u0101o=a bit of chili|\u9EBB\u70E6\u4F60\u5C11\u653E\u70B9\u513F\u8FA3\u6912\u3002

Catching up|Lately \xB7 Zu\xECj\xECn \u2026|Put the time near the beginning. After a greeting you can skip the subject if it\u2019s clear you mean the person you\u2019re talking to.
How\u2019ve you been lately?|Zu\xECj\xECn=lately/z\u011Bnmey\xE0ng=how\u2019s it going|\u6700\u8FD1\u600E\u4E48\u6837\uFF1F
What have you been up to lately?|Zu\xECj\xECn=lately/z\xE0i=currently/m\xE1ng=busy with/sh\xE9nme=what|\u6700\u8FD1\u5728\u5FD9\u4EC0\u4E48\uFF1F
Have you been sleeping well lately?|Zu\xECj\xECn=lately/shu\xEC de=sleeping/h\u01CEo=well/ma=question|\u6700\u8FD1\u7761\u5F97\u597D\u5417\uFF1F

Getting around|Almost there \xB7 Ku\xE0i \u2026 le|Ku\xE0i \u2026 le means a change is about to happen. The final le tells the listener the situation is changing.
I\u2019m almost there.|W\u01D2=I/ku\xE0i=almost/d\xE0o=arrive/le=change|\u6211\u5FEB\u5230\u4E86\u3002
We\u2019re about to be late.|W\u01D2men=we/ku\xE0i=almost/ch\xEDd\xE0o=be late/le=change|\u6211\u4EEC\u5FEB\u8FDF\u5230\u4E86\u3002
My phone\u2019s about to die.|W\u01D2 de=my/sh\u01D2uj\u012B=phone/ku\xE0i=almost/m\xE9i di\xE0n=out of battery/le=change|\u6211\u7684\u624B\u673A\u5FEB\u6CA1\u7535\u4E86\u3002

Reactions|How come? \xB7 Z\u011Bnme \u2026?|Ask with z\u011Bnme when something surprises you. Depending on your tone this can sound curious or a little annoyed.
How come you\u2019re still up?|N\u01D0=you/z\u011Bnme=how come/h\xE1i=still/m\xE9i shu\xEC=haven\u2019t slept|\u4F60\u600E\u4E48\u8FD8\u6CA1\u7761\uFF1F
How come you\u2019re here too?|N\u01D0=you/z\u011Bnme=how come/y\u011B=also/z\xE0i zh\xE8r=are here|\u4F60\u600E\u4E48\u4E5F\u5728\u8FD9\u513F\uFF1F
How did it get so late?|Z\u011Bnme=how come/zh\xE8me=so/w\u01CEn=late/le=now|\u600E\u4E48\u8FD9\u4E48\u665A\u4E86\uFF1F

Getting help|Could you \u2026? \xB7 N\xE9ng \u2026 ma?|Put the favor between n\xE9ng and ma. Adding b\u0101ng w\u01D2 makes it clear you\u2019re asking for help.
Could you say that again?|N\u01D0=you/n\xE9ng=could/z\xE0i=again/shu\u014D=say/y\xED bi\xE0n=one time/ma=question|\u4F60\u80FD\u518D\u8BF4\u4E00\u904D\u5417\uFF1F
Could you speak a bit slower?|N\u01D0=you/n\xE9ng=could/shu\u014D=speak/m\xE0n di\u01CEnr=a bit slower/ma=question|\u4F60\u80FD\u8BF4\u6162\u70B9\u513F\u5417\uFF1F
Could you take a picture for me?|N\u01D0=you/n\xE9ng=could/b\u0101ng w\u01D2=for me/p\u0101i zh\u0101ng zh\xE0o=take a picture/ma=question|\u4F60\u80FD\u5E2E\u6211\u62CD\u5F20\u7167\u5417\uFF1F

Making plans|Whatever works \xB7 D\u014Du x\xEDng|Put the options or a question word before d\u014Du x\xEDng. In a reply it means all the choices work for you.
I\u2019m good with anything.|W\u01D2=I/d\u014Du=all/x\xEDng=okay|\u6211\u90FD\u884C\u3002
Any time works.|Sh\xE9nme sh\xEDhou=what time/d\u014Du=any/x\xEDng=works|\u4EC0\u4E48\u65F6\u5019\u90FD\u884C\u3002
Either day is fine.|Li\u01CEng ti\u0101n=two days/d\u014Du=both/x\xEDng=work|\u4E24\u5929\u90FD\u884C\u3002

Everyday life|A little \xB7 Y\u01D2udi\u01CEnr \u2026|Use y\u01D2udi\u01CEnr before a feeling or quality, especially to soften something slightly negative.
I\u2019m kinda tired.|W\u01D2=I/y\u01D2udi\u01CEnr=a bit/l\xE8i=tired|\u6211\u6709\u70B9\u513F\u7D2F\u3002
It\u2019s a bit loud here.|Zh\xE8r=here/y\u01D2udi\u01CEnr=a bit/ch\u01CEo=noisy|\u8FD9\u513F\u6709\u70B9\u513F\u5435\u3002
I\u2019m a little nervous.|W\u01D2=I/y\u01D2udi\u01CEnr=a bit/j\u01D0nzh\u0101ng=nervous|\u6211\u6709\u70B9\u513F\u7D27\u5F20\u3002

Food & drinks|Let\u2019s get \u2026 \xB7 L\xE1i + quantity|When ordering casually, l\xE1i can mean \u201Cbring us.\u201D Follow it with the number, a measure word, and the item.
Two coffees, please.|L\xE1i=bring/li\u01CEng b\u0113i=two cups/k\u0101f\u0113i=coffee|\u6765\u4E24\u676F\u5496\u5561\u3002
Another bowl of rice, please.|Z\xE0i=another/l\xE1i=bring/y\xEC w\u01CEn=one bowl/m\u01D0f\xE0n=rice|\u518D\u6765\u4E00\u7897\u7C73\u996D\u3002
I\u2019ll have a serving of this.|L\xE1i=bring/y\xED f\xE8n=one serving/zh\xE8ge=this|\u6765\u4E00\u4EFD\u8FD9\u4E2A\u3002

Reactions|No wonder \xB7 Gu\xE0ibude \u2026|Say gu\xE0ibude when something you just learned explains an earlier observation.
No wonder you\u2019re so tired.|Gu\xE0ibude=no wonder/n\u01D0=you/zh\xE8me=so/l\xE8i=tired|\u602A\u4E0D\u5F97\u4F60\u8FD9\u4E48\u7D2F\u3002
No wonder it\u2019s so crowded.|Gu\xE0ibude=no wonder/zh\xE8me du\u014D=so many/r\xE9n=people|\u602A\u4E0D\u5F97\u8FD9\u4E48\u591A\u4EBA\u3002
No wonder he didn\u2019t reply.|Gu\xE0ibude=no wonder/t\u0101=he/m\xE9i=didn\u2019t/hu\xED=reply/w\u01D2=to me|\u602A\u4E0D\u5F97\u4ED6\u6CA1\u56DE\u6211\u3002

Catching up|Have you ever \u2026? \xB7 Verb + guo|Put guo after the verb to ask about past experience. The question is whether it\u2019s ever happened.
Have you been here before?|N\u01D0=you/l\xE1i guo=have come/zh\xE8r=here/ma=question|\u4F60\u6765\u8FC7\u8FD9\u513F\u5417\uFF1F
Have you seen this movie?|N\u01D0=you/k\xE0n guo=have watched/zh\xE8 b\xF9=this/di\xE0ny\u01D0ng=movie/ma=question|\u4F60\u770B\u8FC7\u8FD9\u90E8\u7535\u5F71\u5417\uFF1F
Have you tried this?|N\u01D0=you/ch\u012B guo=have eaten/zh\xE8ge=this/ma=question|\u4F60\u5403\u8FC7\u8FD9\u4E2A\u5417\uFF1F

Getting around|How long until \u2026? \xB7 H\xE1i y\xE0o du\u014D ji\u01D4 \u2026?|H\xE1i y\xE0o asks how much more time is needed. You can leave the destination out if it\u2019s obvious.
How much longer till we get there?|H\xE1i y\xE0o=still need/du\u014D ji\u01D4=how long/c\xE1i=until/d\xE0o=arrive|\u8FD8\u8981\u591A\u4E45\u624D\u5230\uFF1F
How much longer do we have to wait?|H\xE1i y\xE0o=still need/d\u011Bng=wait/du\u014D ji\u01D4=how long|\u8FD8\u8981\u7B49\u591A\u4E45\uFF1F
How much farther do we have to walk?|H\xE1i y\xE0o=still need/z\u01D2u=walk/du\u014D yu\u01CEn=how far|\u8FD8\u8981\u8D70\u591A\u8FDC\uFF1F

Everyday life|As soon as \u2026 \xB7 Y\u012B \u2026 ji\xF9 \u2026|Put the trigger after y\u012B and the immediate result after ji\xF9. Listen for how the tone of y\u012B changes with the next syllable.
I\u2019ll text you as soon as I get home.|W\u01D2=I/y\xED d\xE0o ji\u0101=as soon as I get home/ji\xF9=right then/g\u011Bi n\u01D0=to you/f\u0101 xi\u0101oxi=send a message|\u6211\u4E00\u5230\u5BB6\u5C31\u7ED9\u4F60\u53D1\u6D88\u606F\u3002
I fall asleep as soon as I lie down.|W\u01D2=I/y\xEC t\u01CEng xi\xE0=as soon as I lie down/ji\xF9=right away/shu\xECzh\xE1o=fall asleep|\u6211\u4E00\u8EBA\u4E0B\u5C31\u7761\u7740\u3002
I knew as soon as I saw it.|W\u01D2=I/y\xED k\xE0n=as soon as I looked/ji\xF9=right away/zh\u012Bd\xE0o le=knew|\u6211\u4E00\u770B\u5C31\u77E5\u9053\u4E86\u3002

Getting help|Didn\u2019t manage to \u2026 \xB7 M\xE9i + verb + result|The part after the verb tells you the intended result. M\xE9i says that result didn\u2019t happen.
I didn\u2019t catch that.|W\u01D2=I/m\xE9i=didn\u2019t/t\u012Bng=hear/q\u012Bngchu=clearly|\u6211\u6CA1\u542C\u6E05\u695A\u3002
I didn\u2019t understand.|W\u01D2=I/m\xE9i=didn\u2019t/t\u012Bng=listen/d\u01D2ng=understand|\u6211\u6CA1\u542C\u61C2\u3002
I couldn\u2019t find it.|W\u01D2=I/m\xE9i=didn\u2019t/zh\u01CEo=look for/d\xE0o=succeed|\u6211\u6CA1\u627E\u5230\u3002

Making plans|Let\u2019s \u2026 first \xB7 Xi\u0101n \u2026 ba|Xi\u0101n puts an action first in the sequence. Ba turns the sentence into a friendly suggestion.
Let\u2019s eat first.|W\u01D2men=we/xi\u0101n=first/ch\u012B f\xE0n=eat/ba=suggestion|\u6211\u4EEC\u5148\u5403\u996D\u5427\u3002
You go ahead.|N\u01D0=you/xi\u0101n=first/z\u01D2u=go/ba=suggestion|\u4F60\u5148\u8D70\u5427\u3002
Let\u2019s take a break first.|W\u01D2men=we/xi\u0101n=first/xi\u016Bxi=rest/y\xEDxi\xE0=a little/ba=suggestion|\u6211\u4EEC\u5148\u4F11\u606F\u4E00\u4E0B\u5427\u3002

Reactions|Seriously? \xB7 \u2026 ba?|With a surprised voice, ba can ask someone to confirm something you can hardly believe.
No way, seriously?|B\xFA hu\xEC=can\u2019t be/ba=really?|\u4E0D\u4F1A\u5427\uFF1F
You\u2019re kidding, right?|N\u01D0=you/z\xE0i=currently/k\u0101i w\xE1nxi\xE0o=joking/ba=right?|\u4F60\u5728\u5F00\u73A9\u7B11\u5427\uFF1F
You didn\u2019t forget, did you?|N\u01D0=you/b\xFA hu\xEC=surely didn\u2019t/w\xE0ng le=forget/ba=right?|\u4F60\u4E0D\u4F1A\u5FD8\u4E86\u5427\uFF1F

Catching up|Still doing something \xB7 H\xE1i z\xE0i \u2026|H\xE1i means \u201Cstill.\u201D Add z\xE0i before an action that\u2019s in progress.
Are you still working?|N\u01D0=you/h\xE1i=still/z\xE0i=currently/g\u014Dngzu\xF2=working/ma=question|\u4F60\u8FD8\u5728\u5DE5\u4F5C\u5417\uFF1F
I\u2019m still thinking about it.|W\u01D2=I/h\xE1i=still/z\xE0i=currently/k\u01CEol\u01DC=considering|\u6211\u8FD8\u5728\u8003\u8651\u3002
Are you guys still waiting?|N\u01D0men=you all/h\xE1i=still/z\xE0i=currently/d\u011Bng=waiting/ma=question|\u4F60\u4EEC\u8FD8\u5728\u7B49\u5417\uFF1F

Food & drinks|Feel like \u2026 \xB7 Xi\u01CEng + verb|Xi\u01CEng before a verb expresses what you feel like doing. Put b\xF9 before xi\u01CEng to turn it down.
What do you feel like eating?|N\u01D0=you/xi\u01CEng=feel like/ch\u012B=eat/sh\xE9nme=what|\u4F60\u60F3\u5403\u4EC0\u4E48\uFF1F
I\u2019m craving something sweet.|W\u01D2=I/xi\u01CEng=feel like/ch\u012B=eating/di\u01CEnr=a little/ti\xE1n de=something sweet|\u6211\u60F3\u5403\u70B9\u513F\u751C\u7684\u3002
I don\u2019t feel like cooking today.|W\u01D2=I/j\u012Bnti\u0101n=today/b\xF9 xi\u01CEng=don\u2019t feel like/zu\xF2 f\xE0n=cooking|\u6211\u4ECA\u5929\u4E0D\u60F3\u505A\u996D\u3002

Everyday life|Just finished \xB7 G\u0101ng + action|G\u0101ng puts the action in the very recent past. Add w\xE1n after a verb to emphasize finishing.
I just got off work.|W\u01D2=I/g\u0101ng=just/xi\xE0 b\u0101n=got off work|\u6211\u521A\u4E0B\u73ED\u3002
I just finished eating.|W\u01D2=I/g\u0101ng=just/ch\u012B=eat/w\xE1n=finished|\u6211\u521A\u5403\u5B8C\u3002
I just saw your message.|W\u01D2=I/g\u0101ng=just/k\xE0nd\xE0o=saw/n\u01D0 de=your/xi\u0101oxi=message|\u6211\u521A\u770B\u5230\u4F60\u7684\u6D88\u606F\u3002

Getting around|Where is \u2026? \xB7 \u2026 z\xE0i n\u01CEr?|Name the place or person first, then ask z\xE0i n\u01CEr. N\u01CEl\u01D0 is another common way to say \u201Cwhere.\u201D
Where are you now?|N\u01D0=you/xi\xE0nz\xE0i=now/z\xE0i=at/n\u01CEr=where|\u4F60\u73B0\u5728\u5728\u54EA\u513F\uFF1F
Where\u2019s the subway station?|D\xECti\u011Bzh\xE0n=subway station/z\xE0i=at/n\u01CEr=where|\u5730\u94C1\u7AD9\u5728\u54EA\u513F\uFF1F
Where should we meet?|W\u01D2men=we/z\xE0i=at/n\u01CEr=where/ji\xE0n=meet|\u6211\u4EEC\u5728\u54EA\u513F\u89C1\uFF1F

Getting help|What does \u2026 mean? \xB7 Sh\xE9nme y\xECsi?|Ask about an unfamiliar expression by putting it before sh\xEC sh\xE9nme y\xECsi. In casual speech you can leave out sh\xEC.
What does this mean?|Zh\xE8ge=this/sh\xEC=is/sh\xE9nme=what/y\xECsi=meaning|\u8FD9\u4E2A\u662F\u4EC0\u4E48\u610F\u601D\uFF1F
What does that sentence mean?|N\xE0 j\xF9 hu\xE0=that sentence/sh\xEC=is/sh\xE9nme=what/y\xECsi=meaning|\u90A3\u53E5\u8BDD\u662F\u4EC0\u4E48\u610F\u601D\uFF1F
What do you mean by that?|N\u01D0=you/zh\xE8=this/sh\xEC=is/sh\xE9nme=what/y\xECsi=meaning|\u4F60\u8FD9\u662F\u4EC0\u4E48\u610F\u601D\uFF1F

Reactions|So it turns out \u2026 \xB7 Yu\xE1nl\xE1i \u2026|Start with yu\xE1nl\xE1i to show you\u2019ve just discovered what was going on.
Oh, so that\u2019s how it is.|Yu\xE1nl\xE1i=turns out/sh\xEC=is/zh\xE8y\xE0ng=like this|\u539F\u6765\u662F\u8FD9\u6837\u3002
Oh, it was you!|Yu\xE1nl\xE1i=turns out/sh\xEC=was/n\u01D0=you|\u539F\u6765\u662F\u4F60\uFF01
Oh, so you two know each other!|Yu\xE1nl\xE1i=turns out/n\u01D0men=you two/r\xE8nshi=know each other|\u539F\u6765\u4F60\u4EEC\u8BA4\u8BC6\uFF01

Making plans|If \u2026 then \u2026 \xB7 R\xFAgu\u01D2 \u2026 ji\xF9 \u2026|Give the condition first with r\xFAgu\u01D2. Place ji\xF9 before the action that follows from it.
If it rains, we\u2019ll stay home.|R\xFAgu\u01D2=if/xi\xE0 y\u01D4,=it rains/w\u01D2men=we/ji\xF9=then/d\u0101i z\xE0i ji\u0101=stay home|\u5982\u679C\u4E0B\u96E8\uFF0C\u6211\u4EEC\u5C31\u5F85\u5728\u5BB6\u3002
If you\u2019re free, come over.|R\xFAgu\u01D2=if/n\u01D0=you/y\u01D2u k\xF2ng,=are free/ji\xF9=then/gu\xF2l\xE1i=come over/ba=invitation|\u5982\u679C\u4F60\u6709\u7A7A\uFF0C\u5C31\u8FC7\u6765\u5427\u3002
If you\u2019re tired, take a break.|R\xFAgu\u01D2=if/n\u01D0=you/l\xE8i le,=feel tired/ji\xF9=then/xi\u016Bxi y\xEDxi\xE0=take a break/ba=suggestion|\u5982\u679C\u4F60\u7D2F\u4E86\uFF0C\u5C31\u4F11\u606F\u4E00\u4E0B\u5427\u3002

Everyday life|Haven\u2019t yet \xB7 H\xE1i m\xE9i \u2026|Use h\xE1i m\xE9i before an action you haven\u2019t done yet. You can also answer a question with just h\xE1i m\xE9i.
I haven\u2019t decided yet.|W\u01D2=I/h\xE1i m\xE9i=haven\u2019t yet/xi\u01CEng h\u01CEo=made up my mind|\u6211\u8FD8\u6CA1\u60F3\u597D\u3002
I haven\u2019t eaten yet.|W\u01D2=I/h\xE1i m\xE9i=haven\u2019t yet/ch\u012B f\xE0n=eaten|\u6211\u8FD8\u6CA1\u5403\u996D\u3002
He hasn\u2019t replied yet.|T\u0101=he/h\xE1i m\xE9i=hasn\u2019t yet/hu\xED=replied/w\u01D2=to me|\u4ED6\u8FD8\u6CA1\u56DE\u6211\u3002

Catching up|It\u2019s been ages \xB7 H\u01CEo ji\u01D4 m\xE9i \u2026 le|Put an activity after h\u01CEo ji\u01D4 m\xE9i when it\u2019s been a long time since you last did it.
We haven\u2019t seen each other in ages.|W\u01D2men=we/h\u01CEo ji\u01D4=a long time/m\xE9i ji\xE0n=haven\u2019t met/le=by now|\u6211\u4EEC\u597D\u4E45\u6CA1\u89C1\u4E86\u3002
I haven\u2019t been here in ages.|W\u01D2=I/h\u01CEo ji\u01D4=a long time/m\xE9i l\xE1i=haven\u2019t come/zh\xE8r=here/le=by now|\u6211\u597D\u4E45\u6CA1\u6765\u8FD9\u513F\u4E86\u3002
We haven\u2019t talked in forever.|W\u01D2men=we/h\u01CEo ji\u01D4=a long time/m\xE9i li\xE1oti\u0101n=haven\u2019t chatted/le=by now|\u6211\u4EEC\u597D\u4E45\u6CA1\u804A\u5929\u4E86\u3002

Getting help|No need to \u2026 \xB7 B\xFA y\xF2ng \u2026|Use b\xFA y\xF2ng to let someone off the hook or politely decline help. Keep it warm with a relaxed tone.
No need to wait for me.|B\xFA y\xF2ng=no need to/d\u011Bng=wait for/w\u01D2=me|\u4E0D\u7528\u7B49\u6211\u3002
No rush.|B\xFA y\xF2ng=no need to/j\xED=hurry|\u4E0D\u7528\u6025\u3002
Don\u2019t go to any trouble.|B\xFA y\xF2ng=no need to/m\xE1fan=go to trouble/le=softens reply|\u4E0D\u7528\u9EBB\u70E6\u4E86\u3002`,Aa=co.split(`

`).map((t,e)=>{let[a,...o]=t.split(`
`),[r,s,n]=a.split("|");return o.map((i,l)=>{let[u,h,b]=i.split("|"),k=h.split("/").map(C=>C.split("=")),g=k.map(C=>C[0]).join(" ")+(u.match(/[?!]$/)?.[0]||".");return{id:"c"+e+"-"+l,group:e,topic:r,pattern:s,tip:n,en:u,py:g,zh:b,parts:k}})}),Ma=[...Aa,...Ct],Ia=Array.from({length:20},(t,e)=>Ca.map(a=>a[e])).flat(),$e=Aa.flatMap(([t],e)=>[t,...Ia.slice(e*8,e*8+4),Ct[e][0],...Ia.slice(e*8+4,e*8+8)]),Oe=Ma.flatMap(t=>t.slice(1)),It=t=>Ma[t.group]?.filter(e=>e.id!==t.id)||[];var p={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var At=["svg",p,[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]];var Mt=["svg",p,[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]];var _t=["svg",p,[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]];var Lt=["svg",p,[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]]];var zt=["svg",p,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];var Dt=["svg",p,[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"}]]];var Ue=["svg",p,[["line",{x1:"18",x2:"18",y1:"20",y2:"10"}],["line",{x1:"12",x2:"12",y1:"20",y2:"4"}],["line",{x1:"6",x2:"6",y1:"20",y2:"14"}]]];var Pt=["svg",p,[["path",{d:"M20 6 9 17l-5-5"}]]];var Tt=["svg",p,[["path",{d:"m6 9 6 6 6-6"}]]];var Ft=["svg",p,[["path",{d:"m9 18 6-6-6-6"}]]];var qt=["svg",p,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]]];var Ee=["svg",p,[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}]]];var Rt=["svg",p,[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]]];var Wt=["svg",p,[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"}]]];var Ge=["svg",p,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];var jt=["svg",p,[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]]];var Bt=["svg",p,[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z"}]]];var Ht=["svg",p,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var Nt=["svg",p,[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]]];var $t=["svg",p,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var Ot=["svg",p,[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]]];var Ut=["svg",p,[["path",{d:"M20 7h-9"}],["path",{d:"M14 17H5"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]]];var Ye=["svg",p,[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]]];var Et=["svg",p,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];var Gt=["svg",p,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"17 8 12 3 7 8"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15"}]]];var Yt=["svg",p,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]]];var Vt=["svg",p,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var go={Sparkles:Ye,BookOpen:zt,ChartNoAxesColumn:Ue,Flame:Rt,Settings2:Ut,ChevronDown:Tt,Bookmark:Dt,ArrowRight:Mt,Headphones:Wt,MessageCircle:Bt,RotateCcw:$t,Check:Pt,Volume2:Yt,X:Vt,Search:Ot,ChevronRight:Ft,Upload:Gt,Download:qt,Plus:Ht,Trash2:Et,ArrowUpRight:_t,AudioLines:Lt,Lightbulb:jt,Layers:Ge,ArrowLeft:At,Ellipsis:Ee,RefreshCw:Nt},w=(t,e=20)=>'<svg aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+go[t][2].map(([a,o])=>"<"+a+" "+Object.entries(o).map(([r,s])=>r+'="'+s+'"').join(" ")+"/>").join("")+"</svg>";var xo="shuo-mandarin-v1",yo;function wo(){return yo||=new Promise((t,e)=>{let a=indexedDB.open(xo,1);a.onupgradeneeded=()=>["decks","clips"].forEach(o=>a.result.createObjectStore(o)),a.onsuccess=()=>t(a.result),a.onerror=()=>e(a.error)})}async function Ve(t,e,a=!1){let o=await wo();return new Promise((r,s)=>{let n=o.transaction(t,a?"readwrite":"readonly"),i=e(n.objectStore(t));n.oncomplete=()=>r(i?.result),n.onabort=()=>s(n.error||Error("Storage interrupted"))})}var _a=()=>Ve("decks",t=>t.getAll()),La=t=>Ve("clips",e=>e.get(t));var bo=t=>Ve("clips",e=>e.delete(IDBKeyRange.bound(t+":",t+":\uFFFF")),!0);async function za(t){await Ve("decks",e=>e.delete(t.id),!0),await bo(t.batch)}var he=window.speechSynthesis,V=new Audio;V.setAttribute("playsinline","");var G=0,Y,me,Zt,Xt=()=>{};function Da(t){Xt=t}function N(){G++,Zt&&(he?.cancel(),Zt=null),V.pause(),document.querySelectorAll(".playing").forEach(t=>t.classList.remove("playing"))}var ko={mp3:"audio/mpeg",ogg:"audio/ogg",wav:"audio/wav",m4a:"audio/mp4",opus:"audio/ogg"};function Ze(t){if(me?.key===t?.clip||(Y&&(URL.revokeObjectURL(Y),Y=null),me=null,!t?.clip))return;let e=me={key:t.clip};e.ready=La(t.clip).then(a=>{if(!(me!==e||!a))return Y=URL.createObjectURL(new Blob([a],{type:ko[t.ext]||"audio/mpeg"})),V.src=Y,Y}).catch(()=>null)}async function Pa(t,e,a){N();let o=G;a?.classList.add("playing");let r=()=>{G===o&&a?.classList.remove("playing")};if(t.clip){Ze(t);let u=Y||await me.ready;if(o!==G)return;if(u)try{V.onended=r,V.currentTime=0,V.playbackRate=e,await V.play();return}catch(h){if(o!==G)return;if(h.name==="NotAllowedError"){r(),Xt("Tap play to hear the recording.");return}}}if(o!==G)return;let s=()=>{r(),o===G&&Xt("No audio available. Check your Mandarin voice in device settings.")};if(!t.zh||!he||!window.SpeechSynthesisUtterance){s();return}let n=he.getVoices().filter(u=>t.pattern||u.localService),i=n.find(u=>/^zh[-_]CN/i.test(u.lang)&&u.localService)||n.find(u=>/^(zh[-_]CN|cmn[-_]Hans)/i.test(u.lang))||n.find(u=>/^zh[-_]TW/i.test(u.lang));if(!t.pattern&&!i){s();return}let l=Zt=new SpeechSynthesisUtterance(t.zh);l.lang=i?.lang||"zh-CN",i&&(l.voice=i),l.rate=e*.92,l.onend=r,l.onerror=s,he.speak(l)}he?.getVoices();var L=t=>document.querySelector(t),vo=L("#app"),v=L("#modal"),y=t=>String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Jt=t=>`<p class="muted">${y(t)}</p>`,ie=(t,e,a,o="",r="")=>`<button class="square ${o}" aria-label="${y(a)}" title="${y(a)}" data-act="${t}" ${r}>${w(e,21)}</button>`,So=de,oe={name:"Everyday Mandarin",id:"starter",cards:$e},I=[oe],f=O(),q="Study",_,j=!1,ge,ye="",re=40,Xe,Ta,ae=!1,Wa,Ke=[],Qt=!0;try{let t=localStorage.getItem(So);t&&(f=A(JSON.parse(t))),Wa=f.deck}catch{Qt=!1}var xe=()=>I.find(t=>t.id===f.deck)||oe,ea=()=>[...I.flatMap(t=>t.cards.filter(e=>f.stars[e.id])),...Oe.filter(t=>f.stars[t.id])],Je=()=>f.saved?ea():f.topic?xe().cards.filter(t=>t.topic===f.topic):xe().cards,Co=()=>f.saved?"Saved phrases":f.topic||xe().name,Z=t=>t.toLocaleString("en-US"),ta=()=>f.days[$()]||{},Fa=()=>f.goal+(ta().extra||0);function se(t){let e=L("#toast");v.open?v.append(e):document.body.append(e),e.textContent=t,e.hidden=!1,clearTimeout(Ta),Ta=setTimeout(()=>e.hidden=!0,3700)}Da(se);function E(){try{if(!Qt)throw Error();ba(f)}catch{se("Unable to save. Check available storage before continuing.")}}function ne(t,e){v.contains(L("#toast"))&&document.body.append(L("#toast")),v.innerHTML=`<div class="sheethead"><h2>${t}</h2>${ie("close","X","Close")}</div><div class="sheet">${e}</div>`,v.open||v.showModal(),v.scrollTop=0}function tt(){v.contains(L("#toast"))&&document.body.append(L("#toast")),v.close(),Xe=null,N()}function Io(){let t=pt(f.days);return`<header><div class="bar"><button data-act="Study" class="brand"><img width="36" height="36" src="logo.svg" alt="">Shu\u014D</button>
    <nav>${[["Study","Layers"],["Library","BookOpen"],["Progress","ChartNoAxesColumn"]].map(([e,a])=>`<button data-act="${e}" class="${q===e?"selected":""}" ${q===e?'aria-current="page"':""}>${w(a,18)}${e}</button>`).join("")}</nav>
    <div class="tools">${wa()}<button class="streak" data-act="Progress" aria-label="${t} day streak">${w("Flame",20)} ${t}<span> day${t===1?"":"s"}</span></button>
    ${ie("settings","Settings2","Settings")}</div></div></header>`}function ja(){return`<button class="pick" data-act="decks"><span>${y(Co())}</span> ${w("ChevronDown",18)}</button>`}function Ba(t){return ie("save","Bookmark",f.stars[t.id]?"Remove bookmark":"Save phrase",f.stars[t.id]?"marked":"")}function Ao(){return`<div class="sounds"><button data-act="play" class="speaker" aria-label="Play Mandarin">${w("Volume2",21)} Play</button>
  <button class="speed" data-act="speed" aria-label="Change playback speed">${f.speed}\xD7</button></div>`}function Mo(t){return t.pattern?`<div class="explain">
    <div class="gloss">${t.parts.map(([e,a])=>`<span><b>${y(e)}</b><small>${y(a)}</small></span>`).join("")}</div>
    <div class="note"><h3>${w("Lightbulb",19)} ${y(t.pattern)}</h3><p>${y(t.tip)}</p></div>
    ${t.scene?"":`<details><summary>More with this pattern ${w("ChevronDown",17)}</summary>
    ${It(t).map((e,a)=>`<div class="example"><div><strong>${y(e.py)}</strong><p>${y(e.en)}</p></div>${ie("variant","Volume2","Play example","",`data-id="${a}"`)}</div>`).join("")}</details>`}
  </div>`:`<div class="caption">${t.clip?"Deck recording":"Device voice"}</div>`}function Ha(t){return`<div class="answer"><p class="translation">${y(t.en)}</p><h1 lang="zh-Latn">${y(t.py)}</h1>
    ${Ao()}${Mo(t)}</div>`}function _o(t){let e=new Date,a=mt(f.history[B(t,f.mode)],e);return`<div class="grades">${["Again","Hard","Good","Easy"].map((o,r)=>`<button data-act="rate" data-id="${r+1}">${o}<small>${ht(a[r+1].card.due-e)}</small></button>`).join("")}</div>`}function Lo(){let t=da(Je(),f);(!_||!j)&&(_=t.card);let e=_,a=!!e&&j,o=ta().new||0,r=f.mode==="listen",s=`<div class="switch">${[["speak","MessageCircle","Speak"],["listen","Headphones","Listen"]].map(([l,u,h])=>`<button data-act="mode" data-id="${l}" aria-pressed="${f.mode===l}">${w(u,16)}${h}</button>`).join("")}</div>`,n=`<div class="top">${ja()}${s}</div>
    <div class="goal"><progress value="${o}" max="${Fa()}"></progress><span>${o} / ${Fa()} new today</span></div>`;if(!e){let l=isFinite(t.next)?`Next review in ${ht(t.next-Date.now())}.`:"";return n+`<section class="paper empty"><img src="panda.svg" alt=""><h1>${t.fresh?"Daily goal reached!":Je().length?"All caught up!":"No saved phrases yet"}</h1>
    <p>${l||"Explore more phrases in your library."}</p>
    <button data-act="${t.fresh?"extra":"Library"}" class="primary">${t.fresh?"Learn 5 more":"Open library"}</button></section>`+qa(t)}let i=r?`<div class="face listening"><button data-act="play" class="listenaudio" aria-label="Play Mandarin"><img src="panda.svg" alt=""><span>${w("AudioLines",27)} Tap to listen</span></button><button class="speed" data-act="speed" aria-label="Change playback speed">${f.speed}\xD7</button><p>What did you hear?</p></div>`:`<div class="face"><img class="mascot" src="panda.svg" alt=""><p>Say it in Mandarin</p><h1>${y(e.en)}</h1></div>`;return n+`<section class="paper ${a?"back":""}">
    <div class="cardtop"><span class="topic">${y(e.topic||Na(e).name)}</span>${Ba(e)}</div>
    ${a?Ha(e):i}
    <div class="actions">${a?_o(e):'<button class="primary" data-act="reveal">Show answer</button>'}</div>
    </section>`+qa(t)}function qa(t){return`<div class="under"><span>${t.due} due \xB7 ${Z(t.fresh)} unseen</span>${at()}<button data-act="undo" ${ge?"":"disabled"}>${w("RotateCcw",15)} Undo</button></div>`}function Na(t){return I.find(e=>t.id.startsWith(e.id+"."))||oe}function aa(){let t=Le(ye),a=(t&&!f.saved&&xe()===oe?[...Je(),...Oe.filter(o=>!f.topic||o.topic===f.topic)]:Je()).filter(o=>!t||Le(o.py).includes(t)||Le(o.en).includes(t));return Ke=a.slice(0,re),`<p class="caption">${Z(a.length)} phrases</p><div class="list">${Ke.map((o,r)=>`<div class="line">
      <button class="phrase" data-act="detail" data-id="${r}"><strong>${y(o.py)}</strong><small>${y(o.en)}</small></button>
      ${ie("sample","Volume2","Play phrase","",`data-id="${r}"`)}</div>`).join("")}</div>
    ${a.length>re?'<button class="soft wide" data-act="more">Show more</button>':""}
    ${a.length?"":Jt("No matches. Try another search or deck.")}`}function zo(){return`<div class="pagehead"><h1>Library</h1><button data-act="import" class="soft">${w("Plus",18)} Import deck</button></div>
    <button class="extraDeck" data-act="import">Add 7,326 recorded sentences with Forkfed ${w("Plus",16)}</button>
    <div class="line filters">${ja()}<button class="saved ${f.saved?"marked":""}" data-act="saved">${w("Bookmark",17)} Saved (${ea().length})</button></div>
    <label class="search">${w("Search")}<input id="search" type="search" autocomplete="off" placeholder="Search English or pinyin" value="${y(ye)}"></label>
    <div id="results">${aa()}</div>`}function Do(){let t=Array.from({length:7},(r,s)=>{let n=new Date;return n.setDate(n.getDate()+s-6),{label:n.toLocaleDateString("en-US",{weekday:"short"}),n:f.days[$(n)]?.total||0}}),e=Math.max(1,...t.map(r=>r.n)),a=[...I.flatMap(r=>r.cards),...Oe],o=a.filter(r=>f.history[B(r,"speak")]||f.history[B(r,"listen")]).length;return`<div class="pagehead"><h1>Progress</h1></div>
  <div class="metrics">${[[pt(f.days),"Day streak"],[ta().total||0,"Reviews today"],[o,"Phrases studied"]].map(([r,s])=>`<div><strong>${Z(r)}</strong><small>${s}</small></div>`).join("")}</div>
  <section class="panel"><h2>Last 7 days</h2>
  <div class="chart">${t.map(r=>`<div><b>${r.n}</b><span style="height:${Math.max(3,r.n/e*100)}px"></span>${r.label}</div>`).join("")}</div>
  </section><section class="panel"><h2>Practice by skill</h2>${["speak","listen"].map(r=>`<div class="line"><span>${r==="speak"?"Speaking":"Listening"}</span><strong>${Z(a.filter(s=>f.history[B(s,r)]).length)} phrases</strong></div>`).join("")}
  ${Jt("Speaking and listening each have their own FSRS review schedule. Your daily new-card limit covers both.")}</section>
  <button class="soft wide" data-act="settings">Account and offline access</button>`}function R(t=!1){vo.innerHTML=Io()+`<main class="${q.toLowerCase()}">${vt()}${q==="Study"?Lo():q==="Library"?zo():Do()}</main>`,q==="Study"&&Ze(_),t&&window.scrollTo(0,0)}function Qe(){_=void 0,j=!1,ge=null,ye="",re=40}function Kt(t){tt(),q=t,ye="",re=40,R(!0)}function ce(t,e="",a=!1){f.deck=t.id,f.topic=e,f.saved=a,E(),Qe(),Kt(q)}function Po(){let t=(e,a,o,r,s="deck")=>`<button data-act="${s}" data-id="${e}" class="choice ${r?"active":""}"><span>${y(a)}<small>${Z(o)} phrases</small></span>${w(r?"Check":"ChevronRight",18)}</button>`;ne("Choose a deck",I.map((e,a)=>t(a,e.name,e.cards.length,f.deck===e.id&&!f.saved&&!f.topic)).join("")+t(0,"Saved phrases",ea().length,f.saved,"saved")+`<button data-act="import" class="soft wide">${w("Upload",18)} Import Anki deck</button>
    <h3 class="sub">Everyday Mandarin by topic</h3>`+et.map((e,a)=>t(a,e,$e.filter(o=>o.topic===e).length,f.topic===e,"topic")).join(""))}var et=[...new Set($e.map(t=>t.topic))];function To(){ne("Settings",`${kt()}<label class="setting">New cards per day<select id="daily">${[5,10,15,20,30,50].map(t=>`<option ${f.goal===t?"selected":""}>${t}</option>`).join("")}</select></label>
  <label class="setting">Playback speed<select id="tempo">${[.65,.8,1,1.15].map(t=>`<option value="${t}" ${f.speed===t?"selected":""}>${t}\xD7</option>`).join("")}</select></label>
  <label class="setting">Play audio on reveal<input id="auto" type="checkbox" ${f.autoplay?"checked":""}></label>
  <p class="muted">Starter cards use your device\u2019s Mandarin voice. Imported cards play the deck\u2019s audio when available.</p>
  <h3 class="sub">Offline study</h3>
  <p class="muted">${at()} \xB7 Open Shu\u014D online once on each device. All built-in cards are included. Download a Mandarin voice in device settings for offline pronunciation. Imported decks and recordings stay on this device.</p>
  ${I.slice(1).map((t,e)=>`<div class="line"><span>${y(t.name)}</span>${ie("remove","Trash2","Remove deck","",`data-id="${e+1}"`)}</div>`).join("")}
  <h3 class="sub">Use on iPhone</h3><p class="muted">In Safari, tap Share and choose Add to Home Screen. Open from that icon before you import a deck or start studying. Safari and installed apps can have separate storage.</p>
  <a href="licenses.txt" target="_blank" rel="noopener">Open source licenses</a>`)}function Fo(){ne("Import a deck",`<p>Choose a Mandarin Anki file with separate English and pinyin fields. Cards and audio stay on this device. Only review data and settings sync.</p>
  <button class="primary" data-act="file">${w("Upload")} Choose .apkg file</button>
  <div class="note"><h3>Try Forkfed Chinese</h3><p>7,326 sentences with recorded audio. Download the file in Safari, then return here and choose it from Downloads.</p>
  <a href="https://github.com/oatlayers/forkfed/releases/download/v0.3.1/Forkfed_Chinese.apkg" target="_blank" rel="noopener noreferrer">Download deck \xB7 116 MB</a>
  <a href="https://github.com/oatlayers/forkfed" target="_blank" rel="noopener noreferrer">Source and known audio issues</a></div>
  <p class="muted">Use decks you trust. Import reads phrase fields and audio only. Your Anki review history and card templates stay in Anki.</p>`)}function qo(t){if(!t||ae)return;ae=!0,ne("Importing deck",'<p>Keep this screen open while your phone saves the audio.</p><progress id="meter" max="100"></progress><p id="percent">Reading phrases\u2026</p>'),v.querySelector("button").hidden=!0;let e,a=(o,r)=>{if(ae=!1,e?.terminate(),o){ne("Couldn\u2019t import",Jt(o)+'<button class="soft wide" data-act="import">Try another file</button>');return}I.some(s=>s.id===r.id)||I.push(r),q="Study",ce(r),se(Z(r.cards.length)+" phrases ready \xB7 "+Z(r.clips)+" audio clips")};try{e=new Worker("import.js"),e.onmessage=({data:o})=>{o.progress!==void 0?(L("#meter").value=o.progress,L("#percent").textContent="Saving audio \xB7 "+o.progress+"%"):a(o.error,o.deck)},e.onerror=()=>a("Could not start the importer. Reload the page and try again."),e.postMessage(t)}catch(o){a(o.message)}}function te(t=_,e=L('[data-act="play"]')){t&&Pa(t,f.speed,e)}function Ra(t){Xe=t,Ze(t),ne(y(t.topic||Na(t).name),`<div class="detail">${Ha(t)}<button class="soft wide" data-act="save">${w("Bookmark",17)} ${f.stars[t.id]?"Remove bookmark":"Save phrase"}</button></div>`)}function $a(){!_||j||(N(),j=!0,R(!0),f.autoplay&&te())}function Oa(t){if(!j||!_)return;N();let e=_,a=pa(f,e,t);ge=()=>{a(),_=e,j=!0,ge=null,E(),R(!0)},E(),j=!1,_=null,R(!0)}document.addEventListener("click",async t=>{let e=t.target.closest("[data-act]");if(!e||ae)return;let a=e.dataset.act,o=Number(e.dataset.id),r=Xe||_;switch(a){case"Study":case"Library":case"Progress":Kt(a);break;case"account":case"settings":To();break;case"login":case"logout":case"sync":await Sa(a);break;case"close":tt();break;case"mode":if(f.mode===e.dataset.id)return;f.mode=e.dataset.id,Qe(),E(),Kt("Study");break;case"reveal":$a();break;case"rate":Oa(o);break;case"undo":N(),ge?.();break;case"extra":{let s=f.days[$()]||={};s.extra=Math.max(s.extra||0,(s.new||0)-f.goal)+5,E(),R(!0);break}case"speed":{let s=[1,.8,.65,1.15];f.speed=s[(s.indexOf(f.speed)+1)%s.length],E(),e.textContent=f.speed+"\xD7",te(r);break}case"play":te(r,e);break;case"variant":te(It(r)[o],e);break;case"save":f.stars[r.id]?delete f.stars[r.id]:f.stars[r.id]=!0,E(),Xe?(R(),Ra(r)):f.saved&&!f.stars[r.id]?(Qe(),R()):e.outerHTML=Ba(r);break;case"more":re+=60,L("#results").innerHTML=aa();break;case"sample":te(Ke[o],e);break;case"detail":N(),Ra(Ke[o]);break;case"decks":Po();break;case"deck":ce(I[o]);break;case"topic":ce(oe,et[o]);break;case"saved":ce(xe(),"",v.open||!f.saved);break;case"import":Fo();break;case"file":L("#file").click();break;case"remove":{let s=I[o];if(!s||!o||!confirm("Remove "+s.name+" and its audio from this device? Progress will be kept."))return;await za(s),I.splice(o,1),ce(oe),se("Deck removed");break}}});document.addEventListener("input",t=>{t.target.id==="search"&&(ye=t.target.value,re=40,L("#results").innerHTML=aa())});document.addEventListener("change",t=>{let e=t.target;if(e.id==="file"){let a=e.files[0];e.value="",qo(a);return}if(e.id==="daily")f.goal=Number(e.value);else if(e.id==="tempo")f.speed=Number(e.value);else if(e.id==="auto")f.autoplay=e.checked;else return;E(),R()});document.addEventListener("keydown",t=>{v.open||q!=="Study"||t.repeat||t.ctrlKey||t.metaKey||t.altKey||(t.code==="Space"&&t.target===document.body&&(t.preventDefault(),$a()),"1234".includes(t.key)&&Oa(Number(t.key)),t.key==="r"&&(j||f.mode==="listen")&&te())});v.addEventListener("cancel",t=>{t.preventDefault(),ae||tt()});v.addEventListener("click",t=>{if(t.target===v&&!ae){let e=v.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&tt()}});function Ua(){q==="Study"&&!j&&!v.open&&!_&&R()}setInterval(Ua,15e3);document.addEventListener("visibilitychange",()=>{document.hidden?N():Ua()});async function Ro(){sa();try{I.push(...await _a())}catch{se("Deck storage unavailable. You can still study starter cards.")}I.some(t=>t.id===Wa)||(f.deck="starter"),f.topic&&!et.includes(f.topic)&&(f.topic=""),va({state:()=>f,replace(t){N(),f=t,et.includes(f.topic)||(f.topic=""),I.some(e=>e.id===f.deck)||(f.deck="starter",f.topic="",f.saved=!1),Qe(),R()}}),R(),Qt||se("Allow site storage to save your progress.")}Ro();})();
/*! Bundled license information:

lucide/dist/esm/defaultAttributes.js:
lucide/dist/esm/icons/arrow-left.js:
lucide/dist/esm/icons/arrow-right.js:
lucide/dist/esm/icons/arrow-up-right.js:
lucide/dist/esm/icons/audio-lines.js:
lucide/dist/esm/icons/book-open.js:
lucide/dist/esm/icons/bookmark.js:
lucide/dist/esm/icons/chart-no-axes-column.js:
lucide/dist/esm/icons/check.js:
lucide/dist/esm/icons/chevron-down.js:
lucide/dist/esm/icons/chevron-right.js:
lucide/dist/esm/icons/download.js:
lucide/dist/esm/icons/ellipsis.js:
lucide/dist/esm/icons/flame.js:
lucide/dist/esm/icons/headphones.js:
lucide/dist/esm/icons/layers.js:
lucide/dist/esm/icons/lightbulb.js:
lucide/dist/esm/icons/message-circle.js:
lucide/dist/esm/icons/plus.js:
lucide/dist/esm/icons/refresh-cw.js:
lucide/dist/esm/icons/rotate-ccw.js:
lucide/dist/esm/icons/search.js:
lucide/dist/esm/icons/settings-2.js:
lucide/dist/esm/icons/sparkles.js:
lucide/dist/esm/icons/trash-2.js:
lucide/dist/esm/icons/upload.js:
lucide/dist/esm/icons/volume-2.js:
lucide/dist/esm/icons/x.js:
lucide/dist/esm/lucide.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
