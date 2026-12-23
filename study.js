(()=>{var h=(t=>(t[t.New=0]="New",t[t.Learning=1]="Learning",t[t.Review=2]="Review",t[t.Relearning=3]="Relearning",t))(h||{}),d=(t=>(t[t.Manual=0]="Manual",t[t.Again=1]="Again",t[t.Hard=2]="Hard",t[t.Good=3]="Good",t[t.Easy=4]="Easy",t))(d||{}),m=class t{static card(e){return{...e,state:t.state(e.state),due:t.time(e.due),last_review:e.last_review?t.time(e.last_review):void 0}}static rating(e){if(typeof e=="string"){let a=e.charAt(0).toUpperCase(),r=e.slice(1).toLowerCase(),o=d[`${a}${r}`];if(o===void 0)throw new Error(`Invalid rating:[${e}]`);return o}else if(typeof e=="number")return e;throw new Error(`Invalid rating:[${e}]`)}static state(e){if(typeof e=="string"){let a=e.charAt(0).toUpperCase(),r=e.slice(1).toLowerCase(),o=h[`${a}${r}`];if(o===void 0)throw new Error(`Invalid state:[${e}]`);return o}else if(typeof e=="number")return e;throw new Error(`Invalid state:[${e}]`)}static time(e){let a=new Date(e);if(typeof e=="object"&&e!==null&&!Number.isNaN(Date.parse(e)||+a))return a;if(typeof e=="string"){let r=Date.parse(e);if(Number.isNaN(r))throw new Error(`Invalid date:[${e}]`);return new Date(r)}else if(typeof e=="number")return new Date(e);throw new Error(`Invalid date:[${e}]`)}static review_log(e){return{...e,due:t.time(e.due),rating:t.rating(e.rating),state:t.state(e.state),review:t.time(e.review)}}};Date.prototype.scheduler=function(t,e){return L(this,t,e)};Date.prototype.diff=function(t,e){return J(this,t,e)};Date.prototype.format=function(){return qa(this)};Date.prototype.dueFormat=function(t,e,a){return za(this,t,e,a)};function L(t,e,a){return new Date(a?m.time(t).getTime()+e*24*60*60*1e3:m.time(t).getTime()+e*60*1e3)}function J(t,e,a){if(!t||!e)throw new Error("Invalid date");let r=m.time(t).getTime()-m.time(e).getTime(),o=0;switch(a){case"days":o=Math.floor(r/(1440*60*1e3));break;case"minutes":o=Math.floor(r/(60*1e3));break}return o}function qa(t){let e=m.time(t),a=e.getFullYear(),r=e.getMonth()+1,o=e.getDate(),s=e.getHours(),l=e.getMinutes(),i=e.getSeconds();return`${a}-${fe(r)}-${fe(o)} ${fe(s)}:${fe(l)}:${fe(i)}`}function fe(t){return t<10?`0${t}`:`${t}`}var Ke=[60,60,24,31,12],Ze=["second","min","hour","day","month","year"];function za(t,e,a,r=Ze){t=m.time(t),e=m.time(e),r.length!==Ze.length&&(r=Ze);let o=t.getTime()-e.getTime(),s=0;for(o/=1e3,s=0;s<Ke.length&&!(o<Ke[s]);s++)o/=Ke[s];return`${Math.floor(o)}${a?r[s]:""}`}var $a=Object.freeze([d.Again,d.Hard,d.Good,d.Easy]),Ha=[{start:2.5,end:7,factor:.15},{start:7,end:20,factor:.1},{start:20,end:1/0,factor:.05}];function Ua(t,e,a){let r=1;for(let l of Ha)r+=l.factor*Math.max(Math.min(t,l.end)-l.start,0);t=Math.min(t,a);let o=Math.max(2,Math.round(t-r)),s=Math.min(Math.round(t+r),a);return t>e&&(o=Math.max(o,e+1)),o=Math.min(o,s),{min_ivl:o,max_ivl:s}}function k(t,e,a){return Math.min(Math.max(t,e),a)}function Oa(t,e){let a=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()),r=Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate());return Math.floor((r-a)/864e5)}var Ea=t=>{let e=t.slice(-1),a=parseInt(t.slice(0,-1),10);if(Number.isNaN(a)||!Number.isFinite(a)||a<0)throw new Error(`Invalid step value: ${t}`);switch(e){case"m":return a;case"h":return a*60;case"d":return a*1440;default:throw new Error(`Invalid step unit: ${t}, expected m/h/d`)}},ja=(t,e,a)=>{let r=e===h.Relearning||e===h.Review?t.relearning_steps:t.learning_steps,o=r.length;if(o===0||a>=o)return{};let s=r[0],l=Ea,i=()=>l(s),f=()=>{if(o===1)return Math.round(l(s)*1.5);let x=r[1];return Math.round((l(s)+l(x))/2)},u=x=>x<0||x>=o?null:r[x],c=x=>l(x),b={},S=u(Math.max(0,a));if(e===h.Review)return b[d.Again]={scheduled_minutes:l(S),next_step:0},b;{b[d.Again]={scheduled_minutes:i(),next_step:0},b[d.Hard]={scheduled_minutes:f(),next_step:a};let x=u(a+1);if(x){let C=c(x);C&&(b[d.Good]={scheduled_minutes:Math.round(C),next_step:a+1})}}return b};function Na(){let t=this.review_time.getTime(),e=this.current.reps,a=this.current.difficulty*this.current.stability;return`${t}_${e}_${a}`}var Le=(t=>(t.SCHEDULER="Scheduler",t.LEARNING_STEPS="LearningSteps",t.SEED="Seed",t))(Le||{}),_e=class{last;current;review_time;next=new Map;algorithm;strategies;elapsed_days=0;constructor(e,a,r,o){this.algorithm=r,this.last=m.card(e),this.current=m.card(e),this.review_time=m.time(a),this.strategies=o,this.init()}checkGrade(e){if(!Number.isFinite(e)||e<0||e>4)throw new Error(`Invalid grade "${e}",expected 1-4`)}init(){let{state:e,last_review:a}=this.current,r=0;e!==h.New&&a&&(r=Oa(a,this.review_time)),this.current.last_review=this.review_time,this.elapsed_days=r,this.current.elapsed_days=r,this.current.reps+=1;let o=Na;if(this.strategies){let s=this.strategies.get(Le.SEED);s&&(o=s)}this.algorithm.seed=o.call(this)}preview(){return{[d.Again]:this.review(d.Again),[d.Hard]:this.review(d.Hard),[d.Good]:this.review(d.Good),[d.Easy]:this.review(d.Easy),[Symbol.iterator]:this.previewIterator.bind(this)}}*previewIterator(){for(let e of $a)yield this.review(e)}review(e){let{state:a}=this.last,r;switch(this.checkGrade(e),a){case h.New:r=this.newState(e);break;case h.Learning:case h.Relearning:r=this.learningState(e);break;case h.Review:r=this.reviewState(e);break}return r}buildLog(e){let{last_review:a,due:r,elapsed_days:o}=this.last;return{rating:e,state:this.current.state,due:a||r,stability:this.current.stability,difficulty:this.current.difficulty,elapsed_days:this.elapsed_days,last_elapsed_days:o,scheduled_days:this.current.scheduled_days,learning_steps:this.current.learning_steps,review:this.review_time}}},Qe=class{c;s0;s1;s2;constructor(e){let a=Wa();this.c=1,this.s0=a(" "),this.s1=a(" "),this.s2=a(" "),e==null&&(e=Date.now()),this.s0-=a(e),this.s0<0&&(this.s0+=1),this.s1-=a(e),this.s1<0&&(this.s1+=1),this.s2-=a(e),this.s2<0&&(this.s2+=1)}next(){let e=2091639*this.s0+this.c*23283064365386963e-26;return this.s0=this.s1,this.s1=this.s2,this.c=e|0,this.s2=e-this.c,this.s2}set state(e){this.c=e.c,this.s0=e.s0,this.s1=e.s1,this.s2=e.s2}get state(){return{c:this.c,s0:this.s0,s1:this.s1,s2:this.s2}}};function Wa(){let t=4022871197;return function(a){a=String(a);for(let r=0;r<a.length;r++){t+=a.charCodeAt(r);let o=.02519603282416938*t;t=o>>>0,o-=t,o*=t,t=o>>>0,o-=t,t+=o*4294967296}return(t>>>0)*23283064365386963e-26}}function Ga(t){let e=new Qe(t),a=()=>e.next();return a.int32=()=>e.next()*4294967296|0,a.double=()=>a()+(a()*2097152|0)*11102230246251565e-32,a.state=()=>e.state,a.importState=r=>(e.state=r,a),a}var Va="5.2.3",Xa=.9,Ya=36500,Ka=!1,De=!0,Za=Object.freeze(["1m","10m"]),Ja=Object.freeze(["10m"]),Dr=`v${Va} using FSRS-6.0`,D=.001;var Me=100,Zt=.5,Qa=.1542,Jt=Object.freeze([.212,1.2931,2.3065,8.2956,6.4133,.8334,3.0194,.001,1.8722,.1666,.796,1.4835,.0614,.2629,1.6483,.6014,1.8729,.5425,.0912,.0658,Qa]),er=2,tr=(t,e=De)=>[[D,Me],[D,Me],[D,Me],[D,Me],[1,10],[.001,4],[.001,4],[.001,.75],[0,4.5],[0,.8],[.001,3.5],[.001,5],[.001,.25],[.001,.9],[0,4],[0,1],[1,6],[0,t],[0,t],[e?.01:0,.8],[.1,.8]],Je=(t,e,a=De)=>{let r=er;if(Math.max(0,e)>1){let s=-(Math.log(t[11])+Math.log(Math.pow(2,t[13])-1)+t[14]*.3)/e;r=k(+s.toFixed(8),.01,2)}return tr(r,a).slice(0,t.length).map(([s,l],i)=>k(t[i]||0,s,l))};var ot=(t,e=0,a=De)=>{if(t===void 0)return[...Jt];switch(t.length){case 21:return Je(Array.from(t),e,a);case 19:return console.debug("[FSRS-6]auto fill w from 19 to 21 length"),Je(Array.from(t),e,a).concat([0,Zt]);case 17:{let r=Je(Array.from(t),e,a);return r[4]=+(r[5]*2+r[4]).toFixed(8),r[5]=+(Math.log(r[5]*3+1)/3).toFixed(8),r[6]=+(r[6]+.5).toFixed(8),console.debug("[FSRS-6]auto fill w from 17 to 21 length"),r.concat([0,0,0,Zt])}default:return console.warn("[FSRS]Invalid parameters length, using default parameters"),[...Jt]}},Qt=t=>{let e=Array.isArray(t?.learning_steps)?t.learning_steps:Za,a=Array.isArray(t?.relearning_steps)?t.relearning_steps:Ja,r=t?.enable_short_term??De,o=ot(t?.w,a.length,r);return{request_retention:t?.request_retention||Xa,maximum_interval:t?.maximum_interval||Ya,w:o,enable_fuzz:t?.enable_fuzz??Ka,enable_short_term:r,learning_steps:e,relearning_steps:a}};function ne(t,e){let a={due:t?m.time(t):new Date,stability:0,difficulty:0,elapsed_days:0,scheduled_days:0,reps:0,lapses:0,learning_steps:0,state:h.New,last_review:void 0};return e&&typeof e=="function"?e(a):a}var ea=t=>{let e=typeof t=="number"?-t:-t[20],a=Math.exp(Math.pow(e,-1)*Math.log(.9))-1;return{decay:e,factor:+a.toFixed(8)}};function et(t,e,a){let{decay:r,factor:o}=ea(t);return+Math.pow(1+o*e/a,r).toFixed(8)}var tt=class{param;intervalModifier;_seed;constructor(e){this.param=new Proxy(Qt(e),this.params_handler_proxy()),this.intervalModifier=this.calculate_interval_modifier(this.param.request_retention),this.forgetting_curve=et.bind(this,this.param.w)}get interval_modifier(){return this.intervalModifier}set seed(e){this._seed=e}calculate_interval_modifier(e){if(e<=0||e>1)throw new Error("Requested retention rate should be in the range (0,1]");let{decay:a,factor:r}=ea(this.param.w);return+((Math.pow(e,1/a)-1)/r).toFixed(8)}get parameters(){return this.param}set parameters(e){this.update_parameters(e)}params_handler_proxy(){let e=this;return{set:function(a,r,o){return r==="request_retention"&&Number.isFinite(o)?e.intervalModifier=e.calculate_interval_modifier(Number(o)):r==="w"&&(o=ot(o,a.relearning_steps.length,a.enable_short_term),e.forgetting_curve=et.bind(this,o),e.intervalModifier=e.calculate_interval_modifier(Number(a.request_retention))),Reflect.set(a,r,o),!0}}}update_parameters(e){let a=Qt(e);for(let r in a){let o=r;this.param[o]=a[o]}}init_stability(e){return Math.max(this.param.w[e-1],.1)}init_difficulty(e){return+(this.param.w[4]-Math.exp((e-1)*this.param.w[5])+1).toFixed(8)}apply_fuzz(e,a){if(!this.param.enable_fuzz||e<2.5)return Math.round(e);let o=Ga(this._seed)(),{min_ivl:s,max_ivl:l}=Ua(e,a,this.param.maximum_interval);return Math.floor(o*(l-s+1)+s)}next_interval(e,a){let r=Math.min(Math.max(1,Math.round(e*this.intervalModifier)),this.param.maximum_interval);return this.apply_fuzz(r,a)}linear_damping(e,a){return+(e*(10-a)/9).toFixed(8)}next_difficulty(e,a){let r=-this.param.w[6]*(a-3),o=e+this.linear_damping(r,e);return k(this.mean_reversion(this.init_difficulty(d.Easy),o),1,10)}mean_reversion(e,a){return+(this.param.w[7]*e+(1-this.param.w[7])*a).toFixed(8)}next_recall_stability(e,a,r,o){let s=d.Hard===o?this.param.w[15]:1,l=d.Easy===o?this.param.w[16]:1;return+k(a*(1+Math.exp(this.param.w[8])*(11-e)*Math.pow(a,-this.param.w[9])*(Math.exp((1-r)*this.param.w[10])-1)*s*l),D,36500).toFixed(8)}next_forget_stability(e,a,r){return+k(this.param.w[11]*Math.pow(e,-this.param.w[12])*(Math.pow(a+1,this.param.w[13])-1)*Math.exp((1-r)*this.param.w[14]),D,36500).toFixed(8)}next_short_term_stability(e,a){let r=Math.pow(e,-this.param.w[19])*Math.exp(this.param.w[17]*(a-3+this.param.w[18])),o=a>=3?Math.max(r,1):r;return+k(e*o,D,36500).toFixed(8)}forgetting_curve;next_state(e,a,r){let{difficulty:o,stability:s}=e??{difficulty:0,stability:0};if(a<0)throw new Error(`Invalid delta_t "${a}"`);if(r<0||r>4)throw new Error(`Invalid grade "${r}"`);if(o===0&&s===0)return{difficulty:k(this.init_difficulty(r),1,10),stability:this.init_stability(r)};if(r===0)return{difficulty:o,stability:s};if(o<1||s<D)throw new Error(`Invalid memory state { difficulty: ${o}, stability: ${s} }`);let l=this.forgetting_curve(a,s),i=this.next_recall_stability(o,s,l,r),f=this.next_forget_stability(o,s,l),u=this.next_short_term_stability(s,r),c=i;if(r===1){let[S,x]=[0,0];this.param.enable_short_term&&(S=this.param.w[17],x=this.param.w[18]);let C=s/Math.exp(S*x);c=k(+C.toFixed(8),D,f)}return a===0&&this.param.enable_short_term&&(c=u),{difficulty:this.next_difficulty(o,r),stability:c}}},Ae=class extends _e{learningStepsStrategy;constructor(e,a,r,o){super(e,a,r,o);let s=ja;if(this.strategies){let l=this.strategies.get(Le.LEARNING_STEPS);l&&(s=l)}this.learningStepsStrategy=s}getLearningInfo(e,a){let r=this.algorithm.parameters;e.learning_steps=e.learning_steps||0;let o=this.learningStepsStrategy(r,e.state,this.current.state===h.Learning&&a!==d.Again&&a!==d.Hard?e.learning_steps+1:e.learning_steps),s=Math.max(0,o[a]?.scheduled_minutes??0),l=Math.max(0,o[a]?.next_step??0);return{scheduled_minutes:s,next_steps:l}}applyLearningSteps(e,a,r){let{scheduled_minutes:o,next_steps:s}=this.getLearningInfo(this.current,a);if(o>0&&o<1440)e.learning_steps=s,e.scheduled_days=0,e.state=r,e.due=L(this.review_time,Math.round(o),!1);else if(e.state=h.Review,o>=1440)e.learning_steps=s,e.due=L(this.review_time,Math.round(o),!1),e.scheduled_days=Math.floor(o/1440);else{e.learning_steps=0;let l=this.algorithm.next_interval(e.stability,this.elapsed_days);e.scheduled_days=l,e.due=L(this.review_time,l,!0)}}newState(e){let a=this.next.get(e);if(a)return a;let r=m.card(this.current);r.difficulty=k(this.algorithm.init_difficulty(e),1,10),r.stability=this.algorithm.init_stability(e),this.applyLearningSteps(r,e,h.Learning);let o={card:r,log:this.buildLog(e)};return this.next.set(e,o),o}learningState(e){let a=this.next.get(e);if(a)return a;let{state:r,difficulty:o,stability:s}=this.last,l=m.card(this.current);l.difficulty=this.algorithm.next_difficulty(o,e),l.stability=this.algorithm.next_short_term_stability(s,e),this.applyLearningSteps(l,e,r);let i={card:l,log:this.buildLog(e)};return this.next.set(e,i),i}reviewState(e){let a=this.next.get(e);if(a)return a;let r=this.elapsed_days,{difficulty:o,stability:s}=this.last,l=this.algorithm.forgetting_curve(r,s),i=m.card(this.current),f=m.card(this.current),u=m.card(this.current),c=m.card(this.current);this.next_ds(i,f,u,c,o,s,l),this.next_interval(f,u,c,r),this.next_state(f,u,c),this.applyLearningSteps(i,d.Again,h.Relearning),i.lapses+=1;let b={card:i,log:this.buildLog(d.Again)},S={card:f,log:super.buildLog(d.Hard)},x={card:u,log:super.buildLog(d.Good)},C={card:c,log:super.buildLog(d.Easy)};return this.next.set(d.Again,b),this.next.set(d.Hard,S),this.next.set(d.Good,x),this.next.set(d.Easy,C),this.next.get(e)}next_ds(e,a,r,o,s,l,i){e.difficulty=this.algorithm.next_difficulty(s,d.Again);let f=l/Math.exp(this.algorithm.parameters.w[17]*this.algorithm.parameters.w[18]),u=this.algorithm.next_forget_stability(s,l,i);e.stability=k(+f.toFixed(8),D,u),a.difficulty=this.algorithm.next_difficulty(s,d.Hard),a.stability=this.algorithm.next_recall_stability(s,l,i,d.Hard),r.difficulty=this.algorithm.next_difficulty(s,d.Good),r.stability=this.algorithm.next_recall_stability(s,l,i,d.Good),o.difficulty=this.algorithm.next_difficulty(s,d.Easy),o.stability=this.algorithm.next_recall_stability(s,l,i,d.Easy)}next_interval(e,a,r,o){let s,l;s=this.algorithm.next_interval(e.stability,o),l=this.algorithm.next_interval(a.stability,o),s=Math.min(s,l),l=Math.max(l,s+1);let i=Math.max(this.algorithm.next_interval(r.stability,o),l+1);e.scheduled_days=s,e.due=L(this.review_time,s,!0),a.scheduled_days=l,a.due=L(this.review_time,l,!0),r.scheduled_days=i,r.due=L(this.review_time,i,!0)}next_state(e,a,r){e.state=h.Review,e.learning_steps=0,a.state=h.Review,a.learning_steps=0,r.state=h.Review,r.learning_steps=0}},Pe=class extends _e{newState(e){let a=this.next.get(e);if(a)return a;this.current.scheduled_days=0,this.current.elapsed_days=0;let r=m.card(this.current),o=m.card(this.current),s=m.card(this.current),l=m.card(this.current);return this.init_ds(r,o,s,l),this.next_interval(r,o,s,l,0),this.next_state(r,o,s,l),this.update_next(r,o,s,l),this.next.get(e)}init_ds(e,a,r,o){e.difficulty=k(this.algorithm.init_difficulty(d.Again),1,10),e.stability=this.algorithm.init_stability(d.Again),a.difficulty=k(this.algorithm.init_difficulty(d.Hard),1,10),a.stability=this.algorithm.init_stability(d.Hard),r.difficulty=k(this.algorithm.init_difficulty(d.Good),1,10),r.stability=this.algorithm.init_stability(d.Good),o.difficulty=k(this.algorithm.init_difficulty(d.Easy),1,10),o.stability=this.algorithm.init_stability(d.Easy)}learningState(e){return this.reviewState(e)}reviewState(e){let a=this.next.get(e);if(a)return a;let r=this.elapsed_days,{difficulty:o,stability:s}=this.last,l=this.algorithm.forgetting_curve(r,s),i=m.card(this.current),f=m.card(this.current),u=m.card(this.current),c=m.card(this.current);return this.next_ds(i,f,u,c,o,s,l),this.next_interval(i,f,u,c,r),this.next_state(i,f,u,c),i.lapses+=1,this.update_next(i,f,u,c),this.next.get(e)}next_ds(e,a,r,o,s,l,i){e.difficulty=this.algorithm.next_difficulty(s,d.Again);let f=this.algorithm.next_forget_stability(s,l,i);e.stability=k(l,D,f),a.difficulty=this.algorithm.next_difficulty(s,d.Hard),a.stability=this.algorithm.next_recall_stability(s,l,i,d.Hard),r.difficulty=this.algorithm.next_difficulty(s,d.Good),r.stability=this.algorithm.next_recall_stability(s,l,i,d.Good),o.difficulty=this.algorithm.next_difficulty(s,d.Easy),o.stability=this.algorithm.next_recall_stability(s,l,i,d.Easy)}next_interval(e,a,r,o,s){let l,i,f,u;l=this.algorithm.next_interval(e.stability,s),i=this.algorithm.next_interval(a.stability,s),f=this.algorithm.next_interval(r.stability,s),u=this.algorithm.next_interval(o.stability,s),l=Math.min(l,i),i=Math.max(i,l+1),f=Math.max(f,i+1),u=Math.max(u,f+1),e.scheduled_days=l,e.due=L(this.review_time,l,!0),a.scheduled_days=i,a.due=L(this.review_time,i,!0),r.scheduled_days=f,r.due=L(this.review_time,f,!0),o.scheduled_days=u,o.due=L(this.review_time,u,!0)}next_state(e,a,r,o){e.state=h.Review,e.learning_steps=0,a.state=h.Review,a.learning_steps=0,r.state=h.Review,r.learning_steps=0,o.state=h.Review,o.learning_steps=0}update_next(e,a,r,o){let s={card:e,log:this.buildLog(d.Again)},l={card:a,log:super.buildLog(d.Hard)},i={card:r,log:super.buildLog(d.Good)},f={card:o,log:super.buildLog(d.Easy)};this.next.set(d.Again,s),this.next.set(d.Hard,l),this.next.set(d.Good,i),this.next.set(d.Easy,f)}},at=class{fsrs;constructor(e){this.fsrs=e}replay(e,a,r){return this.fsrs.next(e,a,r)}handleManualRating(e,a,r,o,s,l,i){if(typeof a>"u")throw new Error("reschedule: state is required for manual rating");let f,u;if(a===h.New)f={rating:d.Manual,state:a,due:i??r,stability:e.stability,difficulty:e.difficulty,elapsed_days:o,last_elapsed_days:e.elapsed_days,scheduled_days:e.scheduled_days,learning_steps:e.learning_steps,review:r},u=ne(r),u.last_review=r;else{if(typeof i>"u")throw new Error("reschedule: due is required for manual rating");let c=J(i,r,"days");f={rating:d.Manual,state:e.state,due:e.last_review||e.due,stability:e.stability,difficulty:e.difficulty,elapsed_days:o,last_elapsed_days:e.elapsed_days,scheduled_days:e.scheduled_days,learning_steps:e.learning_steps,review:r},u={...e,state:a,due:i,last_review:r,stability:s||e.stability,difficulty:l||e.difficulty,elapsed_days:o,scheduled_days:c,reps:e.reps+1}}return{card:u,log:f}}reschedule(e,a){let r=[],o=ne(e.due);for(let s of a){let l;if(s.review=m.time(s.review),s.rating===d.Manual){let i=0;o.state!==h.New&&o.last_review&&(i=J(s.review,o.last_review,"days")),l=this.handleManualRating(o,s.state,s.review,i,s.stability,s.difficulty,s.due?m.time(s.due):void 0)}else l=this.replay(o,s.review,s.rating);r.push(l),o=l.card}return r}calculateManualRecord(e,a,r,o){if(!r)return null;let{card:s,log:l}=r,i=m.card(e);return i.due.getTime()===s.due.getTime()?null:(i.scheduled_days=J(s.due,i.due,"days"),this.handleManualRating(i,s.state,m.time(a),l.elapsed_days,o?s.stability:void 0,o?s.difficulty:void 0,s.due))}},rt=class extends tt{strategyHandler=new Map;Scheduler;constructor(e){super(e);let{enable_short_term:a}=this.parameters;this.Scheduler=a?Ae:Pe}params_handler_proxy(){let e=this;return{set:function(a,r,o){return r==="request_retention"&&Number.isFinite(o)?e.intervalModifier=e.calculate_interval_modifier(Number(o)):r==="enable_short_term"?e.Scheduler=o===!0?Ae:Pe:r==="w"&&(o=ot(o,a.relearning_steps.length,a.enable_short_term),e.forgetting_curve=et.bind(this,o),e.intervalModifier=e.calculate_interval_modifier(Number(a.request_retention))),Reflect.set(a,r,o),!0}}}useStrategy(e,a){return this.strategyHandler.set(e,a),this}clearStrategy(e){return e?this.strategyHandler.delete(e):this.strategyHandler.clear(),this}getScheduler(e,a){let o=this.strategyHandler.get(Le.SCHEDULER)||this.Scheduler;return new o(e,a,this,this.strategyHandler)}repeat(e,a,r){let s=this.getScheduler(e,a).preview();return r&&typeof r=="function"?r(s):s}next(e,a,r,o){let s=this.getScheduler(e,a),l=m.rating(r);if(l===d.Manual)throw new Error("Cannot review a manual rating");let i=s.review(l);return o&&typeof o=="function"?o(i):i}get_retrievability(e,a,r=!0){let o=m.card(e);a=a?m.time(a):new Date;let s=o.state!==h.New?Math.max(J(a,o.last_review,"days"),0):0,l=o.state!==h.New?this.forgetting_curve(s,+o.stability.toFixed(8)):0;return r?`${(l*100).toFixed(2)}%`:l}rollback(e,a,r){let o=m.card(e),s=m.review_log(a);if(s.rating===d.Manual)throw new Error("Cannot rollback a manual rating");let l,i,f;switch(s.state){case h.New:l=s.due,i=void 0,f=0;break;case h.Learning:case h.Relearning:case h.Review:l=s.review,i=s.due,f=o.lapses-(s.rating===d.Again&&s.state===h.Review?1:0);break}let u={...o,due:l,stability:s.stability,difficulty:s.difficulty,elapsed_days:s.last_elapsed_days,scheduled_days:s.scheduled_days,reps:Math.max(0,o.reps-1),lapses:Math.max(0,f),learning_steps:s.learning_steps,state:s.state,last_review:i};return r&&typeof r=="function"?r(u):u}forget(e,a,r=!1,o){let s=m.card(e);a=m.time(a);let l=s.state===h.New?0:J(a,s.due,"days"),i={rating:d.Manual,state:s.state,due:s.due,stability:s.stability,difficulty:s.difficulty,elapsed_days:0,last_elapsed_days:s.elapsed_days,scheduled_days:l,learning_steps:s.learning_steps,review:a},u={card:{...s,due:a,stability:0,difficulty:0,elapsed_days:0,scheduled_days:0,reps:r?0:s.reps,lapses:r?0:s.lapses,learning_steps:0,state:h.New,last_review:s.last_review},log:i};return o&&typeof o=="function"?o(u):u}reschedule(e,a=[],r={}){let{recordLogHandler:o,reviewsOrderBy:s,skipManual:l=!0,now:i=new Date,update_memory_state:f=!1}=r;s&&typeof s=="function"&&a.sort(s),l&&(a=a.filter(C=>C.rating!==d.Manual));let u=new at(this),c=u.reschedule(r.first_card||ne(),a),b=c.length,S=m.card(e),x=u.calculateManualRecord(S,i,b?c[b-1]:void 0,f);return o&&typeof o=="function"?{collections:c.map(o),reschedule_item:x?o(x):null}:{collections:c,reschedule_item:x}}},ta=t=>new rt(t||{});var ar=ta({enable_fuzz:!1}),$=(t=new Date)=>[t.getFullYear(),String(t.getMonth()+1).padStart(2,"0"),String(t.getDate()).padStart(2,"0")].join("-");function st(t,e=new Date){let a=new Date(e);t[$(a)]||a.setDate(a.getDate()-1);let r=0;for(;t[$(a)];)r++,a.setDate(a.getDate()-1);return r}var z=(t,e)=>e+"/"+t.id;function aa(t,e,a=new Date){let r=[],o=[],s=e.days[$(a)],l=1/0;for(let f of t){let u=e.history[z(f,e.mode)];u?+new Date(u.due)<=a?r.push(f):l=Math.min(l,+new Date(u.due)):o.push(f)}r.sort((f,u)=>Date.parse(e.history[z(f,e.mode)].due)-Date.parse(e.history[z(u,e.mode)].due));let i=e.goal+(s?.extra||0)-(s?.new||0);return{due:r.length,fresh:o.length,next:l,card:r[0]||(i>0?o[0]:void 0)}}function lt(t,e=new Date){let a=t?{...t,due:new Date(t.due),last_review:new Date(t.last_review)}:ne(e);return ar.repeat(a,e)}function ra(t,e,a,r=new Date){let o=z(e,t.mode),s=$(r),l=t.history[o],i={...t.days[s]},f=lt(l,r)[a].card;t.history[o]={...f,due:f.due.toISOString(),last_review:f.last_review.toISOString()};let u=t.days[s]||={};return u.total=(u.total||0)+1,l||(u.new=(u.new||0)+1),()=>{l?t.history[o]=l:delete t.history[o],Object.keys(i).length?t.days[s]=i:delete t.days[s]}}function it(t){let e=Math.round(t/6e4);return e<60?Math.max(1,e)+"m":e<1440?Math.round(e/60)+"h":Math.round(e/1440)+"d"}var j=()=>({mode:"speak",deck:"starter",topic:"",saved:!1,goal:10,history:{},days:{},stars:{},speed:1,autoplay:!0}),Fe=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’'?!.,]/g,"").replace(/\s/g,"");var Q=t=>t&&typeof t=="object"&&!Array.isArray(t),B=t=>{if(!t)throw Error("Invalid progress file")},oa=t=>Number.isSafeInteger(t)&&t>=0&&t<1e8,sa=/^(?:[pc]\d{1,3}-\d{1,3}|d[a-f0-9]{20}\.-?\d{1,21})$/;function A(t){B(Q(t)&&Q(t.history)&&Q(t.stars)&&Q(t.days));let e=j();B(["speak","listen"].includes(t.mode)&&[5,10,15,20,30,50].includes(t.goal)&&[.65,.8,1,1.15].includes(t.speed));for(let a of["mode","goal","speed"])e[a]=t[a];/^d[0-9a-f]{20}$/.test(t.deck)&&(e.deck=t.deck),typeof t.topic=="string"&&/^[A-Za-z &]{1,30}$/.test(t.topic)&&(e.topic=t.topic),e.saved=t.saved===!0,e.autoplay=t.autoplay!==!1;for(let[a,r]of Object.entries(t.history)){let[o,s,...l]=a.split("/");B(["speak","listen"].includes(o)&&sa.test(s)&&l.length===0&&Q(r));let i={};for(let f of["due","last_review"])B(typeof r[f]=="string"&&Number.isFinite(Date.parse(r[f]))),i[f]=new Date(r[f]).toISOString();for(let f of["state","reps","lapses","elapsed_days","scheduled_days","learning_steps"]){let u=r[f]??0;B(oa(u)),i[f]=u}B(i.state<=3);for(let f of["stability","difficulty"])B(Number.isFinite(r[f])&&r[f]>=0&&r[f]<1e7),i[f]=r[f];e.history[a]=i}for(let[a,r]of Object.entries(t.days)){B(/^\d{4}-\d\d-\d\d$/.test(a)&&Q(r));let o=e.days[a]={};for(let s of["total","new","extra"])r[s]!=null&&(B(oa(r[s])),o[s]=r[s])}for(let[a,r]of Object.entries(t.stars))B(sa.test(a)&&r===!0),e.stars[a]=!0;return e}var N=t=>Object.keys(t.history).length+Object.keys(t.stars).length+Object.keys(t.days).length>0,Re=t=>Object.values(t.days).reduce((e,a)=>e+(a.total||0),0);function ee(t,e){if(!t)return A(e);if(!e)return A(t);let a=A(e);if(!N(e))return A(t);for(let[r,o]of Object.entries(t.history))(!a.history[r]||o.last_review>a.history[r].last_review)&&(a.history[r]=o);for(let[r,o]of Object.entries(t.days)){let s=a.days[r]||={};for(let l of["total","new","extra"])o[l]!=null&&(s[l]=Math.max(s[l]||0,o[l]))}return Object.assign(a.stars,t.stars),A(a)}async function ft(t){let e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Array.from(new Uint8Array(e),a=>a.toString(16).padStart(2,"0")).join("")}var de="shuo.study.v1",la="shuo.copied.v1",ia=t=>"shuo.user.v1."+t,dt=location.hostname.endsWith(".chatgpt.site"),pt=dt||location.hostname==="notsamuelwang.github.io",mt=(t,e)=>{if(localStorage.setItem(t,e),localStorage.getItem(t)!==e)throw Error("Local readback failed")},nt=t=>String(t||"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),v=null,pe=null,U=!1,ct="Loading Google sign-in\u2026",fa="",te=!1,me,Te=!1,H=0,W=!1,Be=0,G=!1,ue=null,Ie=0,T,na=()=>v?fa?"Synced":"Sync":G?"Sign in":"Account",qe=()=>window.shuoCloud;function ua(){return pt?`<button data-act="account" id="syncBadge" class="syncBadge">${na()}</button>`:""}function ht(){if(!pt)return"";let t=N(T.state())?"Sign in & copy progress":"Sign in with Google";return`<section class="cloud"><h3>${v?nt(v.email):"Save with Google"}</h3>
    <p class="muted">${nt(ct)}</p>
    ${v?`<button class="soft wide" data-act="sync" ${W?"disabled":""}>Sync now</button><button class="soft wide" data-act="logout" ${W?"disabled":""}>Sign out</button>`:`<button data-act="login" class="soft wide" ${!G&&te?"disabled":""}>${te||G?t:"Retry Google connection"}</button>`}
    ${dt?'<p class="muted">Open this version where you studied. After a verified save, sign in with the same account on GitHub Pages.</p><a href="https://notsamuelwang.github.io/shuo/" target="_blank" rel="noopener noreferrer">Open the new Shu\u014D</a>':""}
  </section>`}function xt(){return dt?`<button class="migration" data-act="account">${v?nt(ct):"Move your progress to GitHub Pages"} \xB7 ${Re(T.state())} local reviews</button>`:""}function I(t,e=""){ct=t,fa=e;let a=document.getElementById("syncBadge");a&&(a.textContent=na());let r=document.querySelector("#modal[open] .cloud");r&&(r.outerHTML=ht());let o=document.querySelector(".migration");o&&(o.outerHTML=xt())}function ze(t){mt(ia(v.uid),JSON.stringify({rev:pe,dirty:U,state:t}))}function da(t){if(!v){mt(de,JSON.stringify(t));return}U=!0,Ie++,ze(t),I("Saved on this device. Sync pending."),pa()}function pa(){clearTimeout(me),me=setTimeout(ae,650)}async function ae(){if(!v||W)return;clearTimeout(me);let t=H,e=v.uid;W=!0,I("Checking your Google backup\u2026");let a=Ie;try{let r=await qe().read(e);if(H!==t)return;let o=A(T.state()),s;U?s=pe===r.rev?o:ee(o,r.state):s=r.state||o;let l=JSON.stringify(s),i=l!==JSON.stringify(r.state),f=r.rev;if(i&&(f=await qe().write(e,r.rev,s)),H!==t)return;pe=f;let u=(await ft(l)).slice(0,10);if(H!==t)return;if(a!==Ie){U=!0,JSON.stringify(o)!==l&&T.replace(ee(T.state(),s)),ze(T.state()),pa();return}U=!1,ze(s),JSON.stringify(o)!==l&&T.replace(s),ue&&(mt(la,JSON.stringify(ue)),ue=null),Be=0,W=!1,I(`Verified \xB7 ${Re(s)} reviews \xB7 ${Object.keys(s.stars).length} saved \xB7 ${u}`,u)}catch(r){if(H!==t)return;W=!1,I(r.message?.startsWith("Backup is too large")?r.message:"Cloud save unverified. Your local copy is intact. Try Sync now when online."),++Be<3&&(me=setTimeout(ae,Be*5e3))}finally{H===t&&(W=!1)}}async function rr(t){let e=++H;clearTimeout(me),W=!1,ue=null,Ie=0,Be=0;let a=Te;if(Te=!1,G=!0,te=!0,!t){let r=!!v;v=null,pe=null,U=!1,r&&T.replace(A(JSON.parse(localStorage.getItem(de)||"null")||j())),I("Sync reviews, bookmarks and settings. Imported cards and recordings stay on this device.");return}try{let r=JSON.parse(localStorage.getItem(ia(t.uid))||"null"),o=A(JSON.parse(localStorage.getItem(de)||"null")||j()),s=JSON.parse(localStorage.getItem(la)||"null"),l=r?A(r.state):j(),i=!1;if(a&&N(o)&&(!s||s.uid===t.uid)){let f=await ft(JSON.stringify(o));if(e!==H)return;s?.checksum!==f&&window.confirm(`Copy this device\u2019s ${Re(o)} reviews and ${Object.keys(o.stars).length} saved phrases to ${t.email}? Your original will stay here.`)&&(l=r?ee(o,l):o,ue={uid:t.uid,checksum:f},i=!0)}v=t,pe=r?.rev||null,U=i||!!r?.dirty,ze(l),T.replace(l),await ae()}catch{e===H&&(v=null,I("Unable to read device storage. Export a backup before continuing."))}}function ma(){te=!0,G=!1,I("Loading Google sign-in\u2026"),setTimeout(()=>{!G&&te&&ut()},16e3);let t=document.createElement("script");t.src="google.js",t.onerror=ut,document.head.append(t)}function ut(){te=!1,G=!1,I("Google sign-in is unavailable. Your progress is still on this device.")}function ca(t){T=t,pt&&(window.addEventListener("shuo-user",e=>rr(e.detail)),window.addEventListener("shuo-offline",ut),window.addEventListener("online",()=>{v&&ae()}),document.addEventListener("visibilitychange",()=>{v&&(!document.hidden||U)&&ae()}),ma())}async function ha(t){if(t==="login"){if(!G){ma();return}Te=!0,I("Choose your Google account\u2026");try{await qe().login()}catch(e){Te=!1,I(e.code==="auth/popup-blocked"?"Allow pop-ups for sign-in or open this page in Safari.":"Sign-in did not finish. Try again in Safari.")}}if(t==="logout"){if(U&&!confirm("Changes have not synced. Keep them on this device and sign out?"))return;await qe().logout()}t==="sync"&&await ae()}var or=`Making plans|Are you free *?|N\u01D0=you/*/y\u01D2u k\xF2ng ma=have time?|\u4F60*\u6709\u7A7A\u5417\uFF1F|Place the time before y\u01D2u k\xF2ng. Ask this before suggesting a plan.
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
talk in person|d\u0101ngmi\xE0n li\xE1o|\u5F53\u9762\u804A`,gt=t=>t[0].toUpperCase()+t.slice(1),yt=or.split(`

`).map((t,e)=>{let[a,...r]=t.split(`
`),[o,s,l,i,f]=a.split("|"),u=gt(l.split("/").map(c=>c==="*"?"\u2026":c.split("=")[0]).join(" "));return r.map((c,b)=>{let[S,x,C]=c.split("|"),Se=l.split("/").map(Ce=>Ce==="*"?[x,S]:Ce.split("="));Se[0][0]=gt(Se[0][0]);let Kt=gt(s.replace("*",S));return{id:"p"+e+"-"+b,group:30+e,topic:o,pattern:u,tip:f,en:Kt,parts:Se,zh:i.replace("*",C),py:Se.map(Ce=>Ce[0]).join(" ")+Kt.slice(-1)}})});var sr=`Making plans|Y\xE0o bu y\xE0o + action?|Say the verb in its positive and negative forms to ask a yes-or-no question. This one makes a casual invitation.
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
Don\u2019t go to any trouble.|B\xFA y\xF2ng=no need to/m\xE1fan=go to trouble/le=softens reply|\u4E0D\u7528\u9EBB\u70E6\u4E86\u3002`,ya=sr.split(`

`).map((t,e)=>{let[a,...r]=t.split(`
`),[o,s,l]=a.split("|");return r.map((i,f)=>{let[u,c,b]=i.split("|"),S=c.split("/").map(C=>C.split("=")),x=S.map(C=>C[0]).join(" ")+(u.match(/[?!]$/)?.[0]||".");return{id:"c"+e+"-"+f,group:e,topic:o,pattern:s,tip:l,en:u,py:x,zh:b,parts:S}})}),xa=[0,1,2].flatMap(t=>ya.map(e=>e[t])),ga=Array.from({length:7},(t,e)=>yt.map(a=>a[e])).flat(),$e=[...xa.slice(0,30),...ga.slice(0,30),...xa.slice(30),...ga.slice(30)],lr=[...ya,...yt],wt=t=>{let e=lr[t.group];if(!e)return[];let a=e.findIndex(r=>r.id===t.id);return[1,2].map(r=>e[(a+r)%e.length])};var p={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var bt=["svg",p,[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]];var kt=["svg",p,[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]];var vt=["svg",p,[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]]];var St=["svg",p,[["path",{d:"M2 10v3"}],["path",{d:"M6 6v11"}],["path",{d:"M10 3v18"}],["path",{d:"M14 8v7"}],["path",{d:"M18 5v13"}],["path",{d:"M22 10v3"}]]];var Ct=["svg",p,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];var Mt=["svg",p,[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"}]]];var He=["svg",p,[["line",{x1:"18",x2:"18",y1:"20",y2:"10"}],["line",{x1:"12",x2:"12",y1:"20",y2:"4"}],["line",{x1:"6",x2:"6",y1:"20",y2:"14"}]]];var _t=["svg",p,[["path",{d:"M20 6 9 17l-5-5"}]]];var At=["svg",p,[["path",{d:"m6 9 6 6 6-6"}]]];var Pt=["svg",p,[["path",{d:"m9 18 6-6-6-6"}]]];var Lt=["svg",p,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]]];var Ue=["svg",p,[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}]]];var Dt=["svg",p,[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"}]]];var Ft=["svg",p,[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"}]]];var Oe=["svg",p,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];var Rt=["svg",p,[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]]];var Bt=["svg",p,[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z"}]]];var Tt=["svg",p,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var It=["svg",p,[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]]];var qt=["svg",p,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var zt=["svg",p,[["circle",{cx:"11",cy:"11",r:"8"}],["path",{d:"m21 21-4.3-4.3"}]]];var $t=["svg",p,[["path",{d:"M20 7h-9"}],["path",{d:"M14 17H5"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]]];var Ee=["svg",p,[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"}],["path",{d:"M20 3v4"}],["path",{d:"M22 5h-4"}],["path",{d:"M4 17v2"}],["path",{d:"M5 18H3"}]]];var Ht=["svg",p,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];var Ut=["svg",p,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"17 8 12 3 7 8"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15"}]]];var Ot=["svg",p,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]]];var Et=["svg",p,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var ir={Sparkles:Ee,BookOpen:Ct,ChartNoAxesColumn:He,Flame:Dt,Settings2:$t,ChevronDown:At,Bookmark:Mt,ArrowRight:kt,Headphones:Ft,MessageCircle:Bt,RotateCcw:qt,Check:_t,Volume2:Ot,X:Et,Search:zt,ChevronRight:Pt,Upload:Ut,Download:Lt,Plus:Tt,Trash2:Ht,ArrowUpRight:vt,AudioLines:St,Lightbulb:Rt,Layers:Oe,ArrowLeft:bt,Ellipsis:Ue,RefreshCw:It},g=(t,e=20)=>'<svg aria-hidden="true" width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+ir[t][2].map(([a,r])=>"<"+a+" "+Object.entries(r).map(([o,s])=>o+'="'+s+'"').join(" ")+"/>").join("")+"</svg>";var fr="shuo-mandarin-v1",nr;function ur(){return nr||=new Promise((t,e)=>{let a=indexedDB.open(fr,1);a.onupgradeneeded=()=>["decks","clips"].forEach(r=>a.result.createObjectStore(r)),a.onsuccess=()=>t(a.result),a.onerror=()=>e(a.error)})}async function je(t,e,a=!1){let r=await ur();return new Promise((o,s)=>{let l=r.transaction(t,a?"readwrite":"readonly"),i=e(l.objectStore(t));l.oncomplete=()=>o(i?.result),l.onabort=()=>s(l.error||Error("Storage interrupted"))})}var wa=()=>je("decks",t=>t.getAll()),ba=t=>je("clips",e=>e.get(t));var dr=t=>je("clips",e=>e.delete(IDBKeyRange.bound(t+":",t+":\uFFFF")),!0);async function ka(t){await je("decks",e=>e.delete(t.id),!0),await dr(t.batch)}var he=window.speechSynthesis,K=new Audio;K.setAttribute("playsinline","");var X=0,Y,ce,jt,Nt=()=>{};function va(t){Nt=t}function O(){X++,jt&&(he?.cancel(),jt=null),K.pause(),document.querySelectorAll(".playing").forEach(t=>t.classList.remove("playing"))}var pr={mp3:"audio/mpeg",ogg:"audio/ogg",wav:"audio/wav",m4a:"audio/mp4",opus:"audio/ogg"};function Ne(t){if(ce?.key===t?.clip||(Y&&(URL.revokeObjectURL(Y),Y=null),ce=null,!t?.clip))return;let e=ce={key:t.clip};e.ready=ba(t.clip).then(a=>{if(!(ce!==e||!a))return Y=URL.createObjectURL(new Blob([a],{type:pr[t.ext]||"audio/mpeg"})),K.src=Y,Y}).catch(()=>null)}async function Sa(t,e,a){O();let r=X;a?.classList.add("playing");let o=()=>{X===r&&a?.classList.remove("playing")};if(t.clip){Ne(t);let u=Y||await ce.ready;if(r!==X)return;if(u)try{K.onended=o,K.currentTime=0,K.playbackRate=e,await K.play();return}catch(c){if(r!==X)return;if(c.name==="NotAllowedError"){o(),Nt("Tap play to hear the recording.");return}}}if(r!==X)return;let s=()=>{o(),r===X&&Nt("No audio available. Check your Mandarin voice in device settings.")};if(!t.zh||!he||!window.SpeechSynthesisUtterance){s();return}let l=he.getVoices().filter(u=>t.pattern||u.localService),i=l.find(u=>/^zh[-_]CN/i.test(u.lang)&&u.localService)||l.find(u=>/^(zh[-_]CN|cmn[-_]Hans)/i.test(u.lang))||l.find(u=>/^zh[-_]TW/i.test(u.lang));if(!t.pattern&&!i){s();return}let f=jt=new SpeechSynthesisUtterance(t.zh);f.lang=i?.lang||"zh-CN",i&&(f.voice=i),f.rate=e*.92,f.onend=o,f.onerror=s,he.speak(f)}he?.getVoices();var M=t=>document.querySelector(t),mr=M("#app"),w=M("#modal"),y=t=>String(t??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Gt=t=>`<p class="muted">${y(t)}</p>`,ie=(t,e,a,r="",o="")=>`<button class="square ${r}" aria-label="${y(a)}" title="${y(a)}" data-act="${t}" ${o}>${g(e,21)}</button>`,cr=de,ge={name:"Everyday Mandarin",id:"starter",cards:$e},_=[ge],n=j(),F="Study",P,q=!1,ye,ve="",se=40,We,Ca,oe=!1,Pa,Ge=[],Xe=!0;try{let t=localStorage.getItem(cr);t&&(n=A(JSON.parse(t))),Pa=n.deck}catch{Xe=!1}var we=()=>_.find(t=>t.id===n.deck)||ge,Vt=()=>_.flatMap(t=>t.cards.filter(e=>n.stars[e.id])),Wt=()=>n.saved?Vt():n.topic?we().cards.filter(t=>t.topic===n.topic):we().cards,hr=()=>n.saved?"Saved phrases":n.topic||we().name,Z=t=>t.toLocaleString("en-US"),Xt=()=>n.days[$()]||{},Ma=()=>n.goal+(Xt().extra||0);function V(t){let e=M("#toast");w.open?w.append(e):document.body.append(e),e.textContent=t,e.hidden=!1,clearTimeout(Ca),Ca=setTimeout(()=>e.hidden=!0,3700)}va(V);function E(){try{if(!Xe)throw Error();da(n)}catch{V("Progress could not be saved. Export a backup in Settings.")}}function le(t,e){w.contains(M("#toast"))&&document.body.append(M("#toast")),w.innerHTML=`<div class="sheethead"><h2>${t}</h2>${ie("close","X","Close")}</div><div class="sheet">${e}</div>`,w.open||w.showModal(),w.scrollTop=0}function Ye(){w.contains(M("#toast"))&&document.body.append(M("#toast")),w.close(),We=null,O()}function xr(){let t=st(n.days);return`<header><div class="bar"><button data-act="Study" class="brand"><img width="36" height="36" src="logo.svg" alt="">Shu\u014D</button>
    <nav>${[["Study","Layers"],["Library","BookOpen"],["Progress","ChartNoAxesColumn"]].map(([e,a])=>`<button data-act="${e}" class="${F===e?"selected":""}" ${F===e?'aria-current="page"':""}>${g(a,18)}${e}</button>`).join("")}</nav>
    <div class="tools">${ua()}<button class="streak" data-act="Progress" aria-label="${t} day streak">${g("Flame",20)} ${t}<span> day${t===1?"":"s"}</span></button>
    ${ie("settings","Settings2","Settings")}</div></div></header>`}function La(){return`<button class="pick" data-act="decks"><span>${y(hr())}</span> ${g("ChevronDown",18)}</button>`}function Da(t){return ie("save","Bookmark",n.stars[t.id]?"Remove bookmark":"Save phrase",n.stars[t.id]?"marked":"")}function gr(){return`<div class="sounds"><button data-act="play" class="speaker" aria-label="Play Mandarin">${g("Volume2",21)} Play</button>
  <button class="speed" data-act="speed" aria-label="Change playback speed">${n.speed}\xD7</button></div>`}function yr(t){return t.pattern?`<div class="explain">
    <div class="gloss">${t.parts.map(([e,a])=>`<span><b>${y(e)}</b><small>${y(a)}</small></span>`).join("")}</div>
    <div class="note"><h3>${g("Lightbulb",19)} ${y(t.pattern)}</h3><p>${y(t.tip)}</p></div>
    <details><summary>More with this pattern ${g("ChevronDown",17)}</summary>
    ${wt(t).map((e,a)=>`<div class="example"><div><strong>${y(e.py)}</strong><p>${y(e.en)}</p></div>${ie("variant","Volume2","Play example","",`data-id="${a}"`)}</div>`).join("")}</details>
  </div>`:`<div class="caption">${t.clip?"Deck recording":"Device voice"}</div>`}function Fa(t){return`<div class="answer"><p class="translation">${y(t.en)}</p><h1 lang="zh-Latn">${y(t.py)}</h1>
    ${gr()}${yr(t)}</div>`}function wr(t){let e=new Date,a=lt(n.history[z(t,n.mode)],e);return`<div class="grades">${["Again","Hard","Good","Easy"].map((r,o)=>`<button data-act="rate" data-id="${o+1}">${r}<small>${it(a[o+1].card.due-e)}</small></button>`).join("")}</div>`}function br(){let t=aa(Wt(),n);(!P||!q)&&(P=t.card);let e=P,a=!!e&&q,r=Xt().new||0,o=n.mode==="listen",s=`<div class="switch">${[["speak","MessageCircle","Speak"],["listen","Headphones","Listen"]].map(([f,u,c])=>`<button data-act="mode" data-id="${f}" aria-pressed="${n.mode===f}">${g(u,16)}${c}</button>`).join("")}</div>`,l=`<div class="top">${La()}${s}</div>
    <div class="goal"><progress value="${r}" max="${Ma()}"></progress><span>${r} / ${Ma()} new today</span></div>`;if(!e){let f=isFinite(t.next)?`Next review in ${it(t.next-Date.now())}.`:"";return l+`<section class="paper empty"><img src="panda.svg" alt=""><h1>${t.fresh?"Daily goal reached!":Wt().length?"All caught up!":"No saved phrases yet"}</h1>
    <p>${f||"Explore more phrases in your library."}</p>
    <button data-act="${t.fresh?"extra":"Library"}" class="primary">${t.fresh?"Learn 5 more":"Open library"}</button></section>`+_a(t)}let i=o?`<div class="face listening"><button data-act="play" class="listenaudio" aria-label="Play Mandarin"><img src="panda.svg" alt=""><span>${g("AudioLines",27)} Tap to listen</span></button><button class="speed" data-act="speed" aria-label="Change playback speed">${n.speed}\xD7</button><p>What did you hear?</p></div>`:`<div class="face"><img class="mascot" src="panda.svg" alt=""><p>Say it in Mandarin</p><h1>${y(e.en)}</h1></div>`;return l+`<section class="paper ${a?"back":""}">
    <div class="cardtop"><span class="topic">${y(e.topic||Ra(e).name)}</span>${Da(e)}</div>
    ${a?Fa(e):i}
    <div class="actions">${a?wr(e):'<button class="primary" data-act="reveal">Show answer</button>'}</div>
    </section>`+_a(t)}function _a(t){return`<div class="under"><span>${t.due} due \xB7 ${Z(t.fresh)} unseen</span><button data-act="undo" ${ye?"":"disabled"}>${g("RotateCcw",15)} Undo</button></div>`}function Ra(t){return _.find(e=>t.id.startsWith(e.id+"."))||ge}function Yt(){let t=Fe(ve),e=Wt().filter(a=>!t||Fe(a.py).includes(t)||Fe(a.en).includes(t));return Ge=e.slice(0,se),`<p class="caption">${Z(e.length)} phrases</p><div class="list">${Ge.map((a,r)=>`<div class="line">
      <button class="phrase" data-act="detail" data-id="${r}"><strong>${y(a.py)}</strong><small>${y(a.en)}</small></button>
      ${ie("sample","Volume2","Play phrase","",`data-id="${r}"`)}</div>`).join("")}</div>
    ${e.length>se?'<button class="soft wide" data-act="more">Show more</button>':""}
    ${e.length?"":Gt("No matches. Try another search or deck.")}`}function kr(){return`<div class="pagehead"><h1>Library</h1><button data-act="import" class="soft">${g("Plus",18)} Import deck</button></div>
    <button class="extraDeck" data-act="import">Add 7,326 recorded sentences with Forkfed ${g("Plus",16)}</button>
    <div class="line filters">${La()}<button class="saved ${n.saved?"marked":""}" data-act="saved">${g("Bookmark",17)} Saved (${Vt().length})</button></div>
    <label class="search">${g("Search")}<input id="search" type="search" autocomplete="off" placeholder="Search English or pinyin" value="${y(ve)}"></label>
    <div id="results">${Yt()}</div>`}function vr(){let t=Array.from({length:7},(o,s)=>{let l=new Date;return l.setDate(l.getDate()+s-6),{label:l.toLocaleDateString("en-US",{weekday:"short"}),n:n.days[$(l)]?.total||0}}),e=Math.max(1,...t.map(o=>o.n)),a=_.flatMap(o=>o.cards),r=a.filter(o=>n.history[z(o,"speak")]||n.history[z(o,"listen")]).length;return`<div class="pagehead"><h1>Progress</h1></div>
  <div class="metrics">${[[st(n.days),"Day streak"],[Xt().total||0,"Reviews today"],[r,"Phrases studied"]].map(([o,s])=>`<div><strong>${Z(o)}</strong><small>${s}</small></div>`).join("")}</div>
  <section class="panel"><h2>Last 7 days</h2>
  <div class="chart">${t.map(o=>`<div><b>${o.n}</b><span style="height:${Math.max(3,o.n/e*100)}px"></span>${o.label}</div>`).join("")}</div>
  </section><section class="panel"><h2>Practice by skill</h2>${["speak","listen"].map(o=>`<div class="line"><span>${o==="speak"?"Speaking":"Listening"}</span><strong>${Z(a.filter(s=>n.history[z(s,o)]).length)} phrases</strong></div>`).join("")}
  ${Gt("Speaking and listening each have their own FSRS review schedule. Your daily new-card limit covers both.")}</section>
  <button class="soft wide" data-act="backup">${g("Download",18)} Back up my progress</button>`}function R(t=!1){mr.innerHTML=xr()+`<main class="${F.toLowerCase()}">${xt()}${F==="Study"?br():F==="Library"?kr():vr()}</main>`,F==="Study"&&Ne(P),t&&window.scrollTo(0,0)}function be(){P=void 0,q=!1,ye=null,ve="",se=40}function Ve(t){Ye(),F=t,ve="",se=40,R(!0)}function xe(t,e="",a=!1){n.deck=t.id,n.topic=e,n.saved=a,E(),be(),Ve(F)}function Sr(){let t=(e,a,r,o,s="deck")=>`<button data-act="${s}" data-id="${e}" class="choice ${o?"active":""}"><span>${y(a)}<small>${Z(r)} phrases</small></span>${g(o?"Check":"ChevronRight",18)}</button>`;le("Choose a deck",_.map((e,a)=>t(a,e.name,e.cards.length,n.deck===e.id&&!n.saved&&!n.topic)).join("")+t(0,"Saved phrases",Vt().length,n.saved,"saved")+`<button data-act="import" class="soft wide">${g("Upload",18)} Import Anki deck</button>
    <h3 class="sub">Everyday Mandarin by topic</h3>`+ke.map((e,a)=>t(a,e,$e.filter(r=>r.topic===e).length,n.topic===e,"topic")).join(""))}var ke=[...new Set($e.map(t=>t.topic))];function Cr(){le("Settings",`${ht()}<label class="setting">New cards per day<select id="daily">${[5,10,15,20,30,50].map(t=>`<option ${n.goal===t?"selected":""}>${t}</option>`).join("")}</select></label>
  <label class="setting">Playback speed<select id="tempo">${[.65,.8,1,1.15].map(t=>`<option value="${t}" ${n.speed===t?"selected":""}>${t}\xD7</option>`).join("")}</select></label>
  <label class="setting">Play audio on reveal<input id="auto" type="checkbox" ${n.autoplay?"checked":""}></label>
  <p class="muted">Starter cards use your device\u2019s Mandarin voice. Imported cards play the deck\u2019s audio when available.</p>
  <h3 class="sub">Your data</h3>
  <button class="soft wide" data-act="backup">${g("Download",17)} Export progress</button>
  <button class="soft wide" data-act="restore">${g("Upload",17)} Restore progress</button>
  <p class="muted">Export a separate copy of reviews, settings and bookmarks at any time. Back up before clearing site data or switching phones. Import the same decks again to reconnect their audio and cards.</p>
  ${_.slice(1).map((t,e)=>`<div class="line"><span>${y(t.name)}</span>${ie("remove","Trash2","Remove deck","",`data-id="${e+1}"`)}</div>`).join("")}
  <h3 class="sub">Use on iPhone</h3><p class="muted">In Safari, tap Share and choose Add to Home Screen. Open from that icon before you import a deck or start studying. Safari and installed apps can have separate storage.</p>
  <a href="licenses.txt" target="_blank" rel="noopener">Open source licenses</a>`)}function Mr(){le("Import a deck",`<p>Choose a Mandarin Anki file with separate English and pinyin fields. Cards and audio stay on this device. Only review data and settings sync.</p>
  <button class="primary" data-act="file">${g("Upload")} Choose .apkg file</button>
  <div class="note"><h3>Try Forkfed Chinese</h3><p>7,326 sentences with recorded audio. Download the file in Safari, then return here and choose it from Downloads.</p>
  <a href="https://github.com/oatlayers/forkfed/releases/download/v0.3.1/Forkfed_Chinese.apkg" target="_blank" rel="noopener noreferrer">Download deck \xB7 116 MB</a>
  <a href="https://github.com/oatlayers/forkfed" target="_blank" rel="noopener noreferrer">Source and known audio issues</a></div>
  <p class="muted">Use decks you trust. Import reads phrase fields and audio only. Your Anki review history and card templates stay in Anki.</p>`)}function _r(t){if(!t||oe)return;oe=!0,le("Importing deck",'<p>Keep this screen open while your phone saves the audio.</p><progress id="meter" max="100"></progress><p id="percent">Reading phrases\u2026</p>'),w.querySelector("button").hidden=!0;let e,a=(r,o)=>{if(oe=!1,e?.terminate(),r){le("Couldn\u2019t import",Gt(r)+'<button class="soft wide" data-act="import">Try another file</button>');return}_.some(s=>s.id===o.id)||_.push(o),F="Study",xe(o),V(Z(o.cards.length)+" phrases ready \xB7 "+Z(o.clips)+" audio clips")};try{e=new Worker("import.js"),e.onmessage=({data:r})=>{r.progress!==void 0?(M("#meter").value=r.progress,M("#percent").textContent="Saving audio \xB7 "+r.progress+"%"):a(r.error,r.deck)},e.onerror=()=>a("Could not start the importer. Reload the page and try again."),e.postMessage(t)}catch(r){a(r.message)}}function Ar(){let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify({format:"shuo-v1",state:n})],{type:"application/json"})),t.download="shuo-"+$()+".json",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}async function Pr(t){if(t)try{let{format:e,state:a}=JSON.parse(await t.text());if(e!=="shuo-v1")throw Error();let r=A(a);if(N(n)&&!confirm("Merge this backup with your current progress? The newest review of each card will be kept."))return;N(n)&&localStorage.setItem("shuo.beforeRestore."+Date.now(),JSON.stringify(n)),n=N(n)?ee(n,r):r,ke.includes(n.topic)||(n.topic=""),n.deck=we().id,Xe=!0,E(),be(),Ve("Study"),V("Progress restored")}catch{V("Choose a valid Shu\u014D progress backup.")}}function re(t=P,e=M('[data-act="play"]')){t&&Sa(t,n.speed,e)}function Aa(t){We=t,Ne(t),le(y(t.topic||Ra(t).name),`<div class="detail">${Fa(t)}<button class="soft wide" data-act="save">${g("Bookmark",17)} ${n.stars[t.id]?"Remove bookmark":"Save phrase"}</button></div>`)}function Ba(){!P||q||(O(),q=!0,R(!0),n.autoplay&&re())}function Ta(t){if(!q||!P)return;O();let e=P,a=ra(n,e,t);ye=()=>{a(),P=e,q=!0,ye=null,E(),R(!0)},E(),q=!1,P=null,R(!0)}document.addEventListener("click",async t=>{let e=t.target.closest("[data-act]");if(!e||oe)return;let a=e.dataset.act,r=Number(e.dataset.id),o=We||P;switch(a){case"Study":case"Library":case"Progress":Ve(a);break;case"account":case"settings":Cr();break;case"login":case"logout":case"sync":await ha(a);break;case"close":Ye();break;case"mode":if(n.mode===e.dataset.id)return;n.mode=e.dataset.id,be(),E(),Ve("Study");break;case"reveal":Ba();break;case"rate":Ta(r);break;case"undo":O(),ye?.();break;case"extra":{let s=n.days[$()]||={};s.extra=Math.max(s.extra||0,(s.new||0)-n.goal)+5,E(),R(!0);break}case"speed":{let s=[1,.8,.65,1.15];n.speed=s[(s.indexOf(n.speed)+1)%s.length],E(),e.textContent=n.speed+"\xD7",re(o);break}case"play":re(o,e);break;case"variant":re(wt(o)[r],e);break;case"save":n.stars[o.id]?delete n.stars[o.id]:n.stars[o.id]=!0,E(),We?(R(),Aa(o)):n.saved&&!n.stars[o.id]?(be(),R()):e.outerHTML=Da(o);break;case"more":se+=60,M("#results").innerHTML=Yt();break;case"sample":re(Ge[r],e);break;case"detail":O(),Aa(Ge[r]);break;case"decks":Sr();break;case"deck":xe(_[r]);break;case"topic":xe(ge,ke[r]);break;case"saved":xe(we(),"",w.open||!n.saved);break;case"import":Mr();break;case"file":M("#file").click();break;case"backup":Ar();break;case"restore":M("#restore").click();break;case"remove":{let s=_[r];if(!s||!r||!confirm("Remove "+s.name+" and its audio from this device? Progress will be kept."))return;await ka(s),_.splice(r,1),xe(ge),V("Deck removed");break}}});document.addEventListener("input",t=>{t.target.id==="search"&&(ve=t.target.value,se=40,M("#results").innerHTML=Yt())});document.addEventListener("change",t=>{let e=t.target;if(e.id==="file"||e.id==="restore"){let a=e.files[0];e.value="",e.id==="file"?_r(a):Pr(a);return}if(e.id==="daily")n.goal=Number(e.value);else if(e.id==="tempo")n.speed=Number(e.value);else if(e.id==="auto")n.autoplay=e.checked;else return;E(),R()});document.addEventListener("keydown",t=>{w.open||F!=="Study"||t.repeat||t.ctrlKey||t.metaKey||t.altKey||(t.code==="Space"&&t.target===document.body&&(t.preventDefault(),Ba()),"1234".includes(t.key)&&Ta(Number(t.key)),t.key==="r"&&(q||n.mode==="listen")&&re())});w.addEventListener("cancel",t=>{t.preventDefault(),oe||Ye()});w.addEventListener("click",t=>{if(t.target===w&&!oe){let e=w.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&Ye()}});function Ia(){F==="Study"&&!q&&!w.open&&!P&&R()}setInterval(Ia,15e3);document.addEventListener("visibilitychange",()=>{document.hidden?O():Ia()});async function Lr(){try{_.push(...await wa())}catch{V("Deck storage unavailable. You can still study starter cards.")}_.some(t=>t.id===Pa)||(n.deck="starter"),n.topic&&!ke.includes(n.topic)&&(n.topic=""),ca({state:()=>n,replace(t){O(),n=t,ke.includes(n.topic)||(n.topic=""),_.some(e=>e.id===n.deck)||(n.deck="starter",n.topic="",n.saved=!1),be(),R()}}),R(),Xe||V("Allow site storage to save your progress.")}Lr();})();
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
