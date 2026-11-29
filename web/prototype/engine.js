/* MINIMAL-1 experimental generative engine prototype.
 * Browser/WebAudio proof of concept only; not the FM-1 firmware DSP implementation.
 */
(() => {
  'use strict';

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const clone = x => JSON.parse(JSON.stringify(x));
  const scenes = [
    {id:'concrete',name:'Concrete Pulse',desc:'Dry kick · clipped bass · precise metal',bpm:126,seed:0x4d3102,macros:{pressure:62,density:46,mutation:28,drift:18,space:24},root:43.65,patterns:{kick:{length:16,steps:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0]},bass:{length:15,steps:[1,0,0,1,0,0,1,0,0,1,0,0,1,0,0]},machine:{length:13,steps:[1,0,0,0,0,1,0,0,1,0,0,0,0]},metal:{length:7,steps:[0,1,0,0,1,0,0]},hats:{length:11,steps:[1,0,1,0,1,0,1,0,1,0,1]},air:{length:29,steps:[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},timbre:{kick:0.55,bass:0.35,machine:0.48,metal:0.55,hat:0.55,air:0.3}},
    {id:'pressure',name:'Pressure Vessel',desc:'Heavy sub · irregular percussion · low ceiling',bpm:132,seed:0x2a8f10,macros:{pressure:82,density:54,mutation:22,drift:12,space:17},root:38.89,patterns:{kick:{length:16,steps:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,1,0]},bass:{length:15,steps:[1,0,0,0,1,0,0,1,0,0,1,0,0,1,0]},machine:{length:13,steps:[0,0,1,0,0,0,0,1,0,0,0,0,1]},metal:{length:7,steps:[1,0,0,1,0,0,1]},hats:{length:11,steps:[1,0,1,1,0,1,0,1,0,1,0]},air:{length:29,steps:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},timbre:{kick:0.8,bass:0.68,machine:0.32,metal:0.7,hat:0.45,air:0.15}},
    {id:'cold',name:'Cold Circuit',desc:'FM ticks · glassy resonance · narrow pulse',bpm:124,seed:0x7812ab,macros:{pressure:48,density:40,mutation:38,drift:24,space:31},root:49,patterns:{kick:{length:16,steps:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0]},bass:{length:15,steps:[1,0,0,0,0,1,0,0,0,1,0,0,0,0,1]},machine:{length:13,steps:[1,0,1,0,0,0,1,0,0,1,0,0,0]},metal:{length:7,steps:[0,0,1,0,0,1,0]},hats:{length:11,steps:[1,0,1,0,1,0,1,0,1,0,1]},air:{length:29,steps:[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},timbre:{kick:0.42,bass:0.3,machine:0.82,metal:0.45,hat:0.72,air:0.55}},
    {id:'phase',name:'Lake Phase',desc:'Wide loops · slow drift · soft machine glow',bpm:118,seed:0x193be4,macros:{pressure:38,density:35,mutation:46,drift:42,space:63},root:41.2,patterns:{kick:{length:16,steps:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0]},bass:{length:15,steps:[1,0,0,0,0,0,1,0,0,0,0,1,0,0,0]},machine:{length:13,steps:[1,0,0,0,1,0,0,0,0,0,1,0,0]},metal:{length:7,steps:[0,0,0,1,0,0,0]},hats:{length:11,steps:[1,0,0,1,0,0,1,0,0,1,0]},air:{length:29,steps:[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},timbre:{kick:0.35,bass:0.25,machine:0.5,metal:0.28,hat:0.35,air:0.9}},
    {id:'iron',name:'Iron Ritual',desc:'Tribal toms · metal strikes · uneven cycle',bpm:129,seed:0x9a40f1,macros:{pressure:70,density:62,mutation:34,drift:29,space:20},root:46.25,patterns:{kick:{length:16,steps:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0]},bass:{length:15,steps:[1,0,0,1,0,0,0,1,0,0,1,0,0,0,1]},machine:{length:13,steps:[0,0,1,0,0,0,0,1,0,0,0,1,0]},metal:{length:7,steps:[1,0,1,0,0,1,0]},hats:{length:11,steps:[1,0,1,1,0,1,0,1,1,0,1]},air:{length:29,steps:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0]}},timbre:{kick:0.62,bass:0.5,machine:0.35,metal:0.9,hat:0.6,air:0.2}},
    {id:'night',name:'Night Shift',desc:'Tight shuffle · ghost hits · controlled grit',bpm:135,seed:0x1cc07a,macros:{pressure:58,density:66,mutation:51,drift:36,space:28},root:43.65,patterns:{kick:{length:16,steps:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0]},bass:{length:15,steps:[1,0,1,0,0,1,0,0,1,0,0,1,0,0,0]},machine:{length:13,steps:[0,1,0,0,0,1,0,0,1,0,0,1,0]},metal:{length:7,steps:[0,1,0,1,0,0,1]},hats:{length:11,steps:[1,1,0,1,1,0,1,1,0,1,0]},air:{length:29,steps:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},timbre:{kick:0.6,bass:0.5,machine:0.52,metal:0.58,hat:0.82,air:0.25}},
    {id:'subsurface',name:'Subsurface',desc:'Slow sub pulses · distant metallic events',bpm:116,seed:0x77a113,macros:{pressure:75,density:27,mutation:19,drift:14,space:49},root:36.71,patterns:{kick:{length:16,steps:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0]},bass:{length:15,steps:[1,0,0,0,0,0,0,1,0,0,0,0,0,1,0]},machine:{length:13,steps:[0,0,0,0,1,0,0,0,0,0,1,0,0]},metal:{length:7,steps:[0,0,0,1,0,0,0]},hats:{length:11,steps:[1,0,0,0,1,0,0,0,1,0,0]},air:{length:29,steps:[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},timbre:{kick:0.7,bass:0.78,machine:0.42,metal:0.38,hat:0.3,air:0.7}},
    {id:'monolith',name:'Monolith',desc:'Sparse architecture · slow pressure · long tail',bpm:121,seed:0x0b5e77,macros:{pressure:66,density:22,mutation:16,drift:9,space:72},root:41.2,patterns:{kick:{length:16,steps:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0]},bass:{length:15,steps:[1,0,0,0,0,0,1,0,0,0,0,0,0,1,0]},machine:{length:13,steps:[1,0,0,0,0,0,0,0,1,0,0,0,0]},metal:{length:7,steps:[0,0,0,0,1,0,0]},hats:{length:11,steps:[1,0,0,0,0,1,0,0,0,0,1]},air:{length:29,steps:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0]}},timbre:{kick:0.48,bass:0.64,machine:0.48,metal:0.35,hat:0.3,air:1}}
  ];

  const laneMeta = [
    {id:'kick',label:'Kick',length:16,color:'#d8ff3e',symbol:'K',desc:'Sine body · transient · drive'},
    {id:'bass',label:'Sub / Bass',length:15,color:'#72d5c4',symbol:'B',desc:'Monophonic pulse · glide · sub'},
    {id:'machine',label:'Machine',length:13,color:'#b9a0ff',symbol:'M',desc:'FM resonator · metallic tone'},
    {id:'metal',label:'Industrial',length:7,color:'#f0785d',symbol:'I',desc:'Inharmonic hits · toms · clanks'},
    {id:'hats',label:'Hi-hats',length:11,color:'#e6b75b',symbol:'H',desc:'Filtered noise · ghost notes'},
    {id:'air',label:'Atmosphere',length:29,color:'#77a9e8',symbol:'A',desc:'Noise drones · distant events'}
  ];

  class MinimalEngine {
    constructor(onTick, onState) {
      this.onTick = onTick || (()=>{}); this.onState = onState || (()=>{});
      this.ctx = null; this.master = null; this.compressor = null; this.delay = null; this.delayFeedback = null; this.delayWet = null; this.reverb = null; this.reverbWet = null; this.noise = null; this.timer = null;
      this.playing = false; this.tick = 0; this.nextTime = 0; this.bpm = 126; this.swing = 0.08; this.seed = 0x4d3102; this.randState = this.seed;
      this.macros = {pressure:.62,density:.46,mutation:.28,drift:.18,space:.24}; this.lanes = {}; this.timbre = {}; this.root = 43.65; this.scene = null; this.muted = {}; this.evolutionEnabled = true; this.lastMutationBar = -1;
      this.stepSeconds = 60/126/4; this.lookahead = .12; this.scheduleEvery = 25;
    }
    rand(){let x=this.randState|0;x^=x<<13;x^=x>>>17;x^=x<<5;this.randState=x|0;return (x>>>0)/4294967296;}
    setSeed(seed){this.seed=seed>>>0;this.randState=this.seed||1;}
    async init(){
      if(this.ctx) { if(this.ctx.state==='suspended') await this.ctx.resume(); return; }
      const AC=window.AudioContext||window.webkitAudioContext; if(!AC) throw new Error('Web Audio is not supported in this browser.');
      this.ctx=new AC();
      this.master=this.ctx.createGain(); this.master.gain.value=.72;
      this.compressor=this.ctx.createDynamicsCompressor(); this.compressor.threshold.value=-9; this.compressor.knee.value=14; this.compressor.ratio.value=5; this.compressor.attack.value=.003; this.compressor.release.value=.18;
      this.master.connect(this.compressor); this.compressor.connect(this.ctx.destination);
      this.delay=this.ctx.createDelay(1.5); this.delay.delayTime.value=.32;
      this.delayFeedback=this.ctx.createGain(); this.delayFeedback.gain.value=.24;
      const dlpf=this.ctx.createBiquadFilter(); dlpf.type='lowpass'; dlpf.frequency.value=3600;
      this.delayWet=this.ctx.createGain(); this.delayWet.gain.value=.06;
      this.delay.connect(dlpf); dlpf.connect(this.delayFeedback); this.delayFeedback.connect(this.delay); dlpf.connect(this.delayWet); this.delayWet.connect(this.compressor);
      const len=Math.floor(this.ctx.sampleRate*1.7); const impulse=this.ctx.createBuffer(2,len,this.ctx.sampleRate);
      for(let c=0;c<2;c++){const d=impulse.getChannelData(c);for(let i=0;i<len;i++){const t=i/len;d[i]=(Math.random()*2-1)*Math.pow(1-t,3.3)*(c?0.97:1);}}
      this.reverb=this.ctx.createConvolver(); this.reverb.buffer=impulse; this.reverbWet=this.ctx.createGain(); this.reverbWet.gain.value=.025; this.reverb.connect(this.reverbWet); this.reverbWet.connect(this.compressor);
      const noiseBuf=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate); const nd=noiseBuf.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;this.noise=noiseBuf;
      this.onState('READY'); await this.ctx.resume();
    }
    loadScene(scene){
      this.scene=clone(scene); this.setBpm(scene.bpm); this.root=scene.root; this.setSeed(scene.seed); this.macros=Object.fromEntries(Object.entries(scene.macros).map(([k,v])=>[k,v/100])); this.timbre=clone(scene.timbre); this.muted={};
      this.lanes={}; for(const m of laneMeta){const p=scene.patterns[m.id];this.lanes[m.id]={...m,length:p.length,steps:p.steps.map((v,i)=>({on:!!v,vel:[.78,.62,.7,.58,.73,.55,.66,.61,.76,.58,.7,.57,.65,.6,.73,.55][i%16],prob:1,pitch:i%5,offset:0}))};}
      this.lastMutationBar=-1; this.onState('SCENE LOADED');
    }
    setMacro(name,value){this.macros[name]=clamp(value,0,1);this.updateSpace();}
    setBpm(v){this.bpm=clamp(v,80,170);this.stepSeconds=60/this.bpm/4;}
    setSwing(v){this.swing=clamp(v,0,.35);}
    toggleStep(laneId,index){const l=this.lanes[laneId];if(l&&index<l.length)l.steps[index].on=!l.steps[index].on;}
    setMute(laneId,muted){this.muted[laneId]=muted;}
    async start(){await this.init();if(this.playing)return;this.playing=true;this.tick=0;this.nextTime=this.ctx.currentTime+.08;this.lastMutationBar=-1;this.timer=setInterval(()=>this.scheduler(),this.scheduleEvery);this.startDrone();this.onState('RUNNING');}
    stop(){if(!this.playing)return;this.playing=false;if(this.timer)clearInterval(this.timer);this.timer=null;this.stopDrone();this.onState('STOPPED');}
    scheduler(){if(!this.ctx||!this.playing)return;while(this.nextTime<this.ctx.currentTime+this.lookahead){this.scheduleTick(this.tick,this.nextTime);this.nextTime+=this.stepSeconds;this.tick++;}}
    scheduleTick(tick,time){
      const bar=Math.floor(tick/16); if(this.evolutionEnabled && this.macros.mutation>0 && bar>0 && bar%8===0 && bar!==this.lastMutationBar){this.mutate(false);this.lastMutationBar=bar;}
      const odd=(tick%2)===1; const swingOffset=odd?this.swing*this.stepSeconds*.42:0;
      for(const id of Object.keys(this.lanes)){
        const lane=this.lanes[id]; if(this.muted[id])continue;
        const ix=tick%lane.length; const st=lane.steps[ix];
        const density=this.macros.density;
        let fire=st.on;
        if(!fire && (id==='hats'||id==='metal'||id==='machine')) fire=this.rand()<density*(id==='hats'?.22:id==='metal'?.12:.075);
        if(!fire)continue;
        const probability=st.prob===undefined?1:st.prob;
        if(this.rand()>probability)continue;
        const drift=this.macros.drift;
        const micro=(this.rand()*2-1)*drift*.018 + (st.offset||0);
        const at=Math.max(time+.001,time+swingOffset+micro);
        const velocity=clamp(st.vel*(.76+this.rand()*.42),.12,1);
        this.trigger(id,at,velocity,st.pitch,st);
      }
      this.onTick({tick,bar,step:tick%16,cycle:Object.fromEntries(Object.entries(this.lanes).map(([id,l])=>[id,tick%l.length]))});
    }
    trigger(id,t,vel,pitch,st){
      const p=this.macros.pressure, space=this.macros.space, tim=this.timbre[id]??.5;
      if(id==='kick')this.kick(t,vel,p,tim);
      else if(id==='bass')this.bass(t,vel,p,tim,pitch);
      else if(id==='machine')this.machine(t,vel,p,tim,pitch);
      else if(id==='metal')this.metal(t,vel,p,tim);
      else if(id==='hats')this.hat(t,vel,p,tim);
      else if(id==='air')this.airHit(t,vel,p,tim);
    }
    env(g,t,peak,attack,decay){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,peak),t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+attack+decay);}
    route(source,level,t,send=0){const g=this.ctx.createGain();g.gain.setValueAtTime(level,t);source.connect(g);g.connect(this.compressor);if(send>0){const s=this.ctx.createGain();s.gain.value=send;g.connect(s);s.connect(this.delay);g.connect(this.reverb);}return g;}
    kick(t,v,p,tim){
      const c=this.ctx; const osc=c.createOscillator(),g=c.createGain();osc.type='sine';osc.frequency.setValueAtTime(145+tim*35,t);osc.frequency.exponentialRampToValueAtTime(42+tim*7,t+.105);this.env(g,t,(.24+p*.27)*v,.004,.27+tim*.12);osc.connect(g);g.connect(this.compressor);osc.start(t);osc.stop(t+.42);
      const click=c.createBufferSource();click.buffer=this.noise;const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=2600;const cg=c.createGain();this.env(cg,t,.035*v,.001,.018);click.connect(hp);hp.connect(cg);cg.connect(this.compressor);click.start(t);click.stop(t+.03);
    }
    bass(t,v,p,tim,pitch){
      const c=this.ctx;const semi=[0,0,7,0,3,0,10,0,0,5,0,0,7,0,2][Math.abs(pitch)%15];const f=this.root*Math.pow(2,semi/12);
      const osc=c.createOscillator(),sub=c.createOscillator(),filter=c.createBiquadFilter(),g=c.createGain();osc.type='sawtooth';osc.frequency.setValueAtTime(f,t);sub.type='sine';sub.frequency.setValueAtTime(f/2,t);filter.type='lowpass';filter.frequency.setValueAtTime(130+tim*500+p*450,t);filter.Q.value=1.1+tim*4;this.env(g,t,(.11+p*.12)*v,.012,.18+tim*.27);osc.connect(filter);sub.connect(filter);filter.connect(g);g.connect(this.compressor);const send=c.createGain();send.gain.value=.025+this.macros.space*.09;g.connect(send);send.connect(this.delay);osc.start(t);sub.start(t);osc.stop(t+.5);sub.stop(t+.5);
    }
    machine(t,v,p,tim,pitch){
      const c=this.ctx;const semi=[0,3,7,10,12,7,3,5,0,10,7,2,12][Math.abs(pitch)%13];const f=(155+tim*240)*Math.pow(2,semi/12);const car=c.createOscillator(),mod=c.createOscillator(),modg=c.createGain(),filter=c.createBiquadFilter(),g=c.createGain();car.type='sine';mod.type='sine';car.frequency.setValueAtTime(f,t);mod.frequency.setValueAtTime(f*(1.37+tim*.9),t);modg.gain.setValueAtTime(f*(.5+tim*3.4),t);mod.connect(modg);modg.connect(car.frequency);filter.type='bandpass';filter.frequency.value=f*(1.5+tim*3);filter.Q.value=2+tim*10;this.env(g,t,(.055+p*.055)*v,.004,.12+tim*.3);car.connect(filter);filter.connect(g);g.connect(this.compressor);const send=c.createGain();send.gain.value=.05+this.macros.space*.22;g.connect(send);send.connect(this.delay);g.connect(this.reverb);car.start(t);mod.start(t);car.stop(t+.55);mod.stop(t+.55);
    }
    metal(t,v,p,tim){
      const c=this.ctx;const g=c.createGain(),bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=600+tim*2600;bp.Q.value=2+tim*8;this.env(g,t,(.035+p*.045)*v,.001,.09+tim*.32);
      [1,1.47,2.13,2.79].forEach((r,i)=>{const o=c.createOscillator(),og=c.createGain();o.type='sine';o.frequency.setValueAtTime((170+tim*180)*r,t);og.gain.value=[1,.45,.28,.16][i];o.connect(og);og.connect(bp);o.start(t);o.stop(t+.5);});bp.connect(g);g.connect(this.compressor);const send=c.createGain();send.gain.value=.05+this.macros.space*.25;g.connect(send);send.connect(this.delay);g.connect(this.reverb);
    }
    hat(t,v,p,tim){
      const c=this.ctx,src=c.createBufferSource(),hp=c.createBiquadFilter(),bp=c.createBiquadFilter(),g=c.createGain();src.buffer=this.noise;hp.type='highpass';hp.frequency.value=5200-tim*1400;bp.type='bandpass';bp.frequency.value=8500;bp.Q.value=1.2;this.env(g,t,(.018+this.macros.density*.025)*v,.001,.018+tim*.055);src.connect(hp);hp.connect(bp);bp.connect(g);g.connect(this.compressor);src.start(t);src.stop(t+.11);
    }
    airHit(t,v,p,tim){
      const c=this.ctx,src=c.createBufferSource(),lp=c.createBiquadFilter(),g=c.createGain();src.buffer=this.noise;lp.type='lowpass';lp.frequency.setValueAtTime(450+tim*1800,t);lp.frequency.exponentialRampToValueAtTime(180+tim*600,t+.8);this.env(g,t,(.012+this.macros.space*.022)*v,.12,.65+tim*.8);src.connect(lp);lp.connect(g);g.connect(this.compressor);const send=c.createGain();send.gain.value=.12+this.macros.space*.35;g.connect(send);send.connect(this.reverb);g.connect(this.delay);src.start(t);src.stop(t+1.8);
    }
    startDrone(){if(!this.ctx||this.drone)return;const c=this.ctx,o1=c.createOscillator(),o2=c.createOscillator(),lp=c.createBiquadFilter(),g=c.createGain();o1.type='sawtooth';o2.type='sine';o1.frequency.value=this.root/2;o2.frequency.value=this.root/2*1.003;lp.type='lowpass';lp.frequency.value=90+this.timbre.air*240;g.gain.value=.0001;o1.connect(lp);o2.connect(lp);lp.connect(g);g.connect(this.compressor);g.gain.setTargetAtTime(.012*this.macros.space,c.currentTime,.8);this.drone={o1,o2,g};o1.start();o2.start();}
    stopDrone(){if(!this.drone||!this.ctx)return;const d=this.drone;d.g.gain.setTargetAtTime(.0001,this.ctx.currentTime,.08);setTimeout(()=>{try{d.o1.stop();d.o2.stop();}catch{}},500);this.drone=null;}
    updateSpace(){if(!this.ctx)return;const s=this.macros.space;this.delayWet.gain.setTargetAtTime(.015+s*.2,this.ctx.currentTime,.05);this.delayFeedback.gain.setTargetAtTime(.12+s*.42,this.ctx.currentTime,.05);this.reverbWet.gain.setTargetAtTime(.01+s*.14,this.ctx.currentTime,.05);this.delay.delayTime.setTargetAtTime(.22+s*.24,this.ctx.currentTime,.05);}
    mutate(manual=true){
      const amount=manual?Math.max(.2,this.macros.mutation):this.macros.mutation;const count=manual?3:Math.max(1,Math.round(1+amount*3));const ids=['bass','machine','metal','hats','air'];
      for(let n=0;n<count;n++){const id=ids[Math.floor(this.rand()*ids.length)],lane=this.lanes[id],ix=Math.floor(this.rand()*lane.length);const st=lane.steps[ix];if(st.on){if(this.rand()<.7)st.on=false;else st.vel=clamp(st.vel*(.72+this.rand()*.65),.2,1);}else{st.on=true;st.vel=.35+this.rand()*.5;st.prob=.62+this.rand()*.38;}}
      this.onState(manual?'PATTERN MUTATED':'EVOLVING');return this.snapshot();
    }
    randomize(){
      for(const id of ['bass','machine','metal','hats','air']){const l=this.lanes[id];for(let i=0;i<l.length;i++){l.steps[i].on=this.rand()<(id==='bass'?.25:id==='machine'?.22:id==='metal'?.27:id==='hats'?.55:.045);l.steps[i].vel=.38+this.rand()*.52;l.steps[i].prob=.68+this.rand()*.32;}}
      this.lanes.kick.steps.forEach((s,i)=>{s.on=[0,4,8,12].includes(i)||((i===14||i===6)&&this.rand()<.12);});
      this.onState('NEW PATTERN');return this.snapshot();
    }
    snapshot(){return {scene:this.scene?.id,bpm:this.bpm,swing:this.swing,seed:this.seed,root:this.root,timbre:{...this.timbre},muted:{...this.muted},macros:{...this.macros},patterns:Object.fromEntries(Object.entries(this.lanes).map(([id,l])=>[id,{length:l.length,steps:l.steps.map(s=>({...s}))}]))};}
    destroy(){this.stop();if(this.ctx)this.ctx.close();this.ctx=null;}
  }

  window.MINIMAL_SCENES=scenes;
  window.MINIMAL_LANES=laneMeta;
  window.MINIMAL_ENGINE=MinimalEngine;
})();
