(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const scenes = window.MINIMAL_SCENES;
  const lanes = window.MINIMAL_LANES;
  let selectedScene = scenes[0];
  let lastTick = -1;
  const engine = new window.MINIMAL_ENGINE(onTick, onEngineState);
  engine.loadScene(selectedScene);

  function renderScenes(){
    $('sceneGrid').innerHTML = scenes.map((s,i)=>`<button class="scene-card ${s.id===selectedScene.id?'selected':''}" data-scene="${s.id}"><span class="scene-index">SCENE 0${i+1}</span><span class="scene-tempo">${s.bpm} BPM</span><strong class="scene-name">${s.name}</strong><span class="scene-desc">${s.desc}</span></button>`).join('');
    document.querySelectorAll('[data-scene]').forEach(btn=>btn.addEventListener('click',()=>selectScene(btn.dataset.scene)));
  }
  function selectScene(id){
    const wasPlaying=engine.playing;if(wasPlaying)engine.stop();
    selectedScene=scenes.find(s=>s.id===id)||scenes[0];engine.loadScene(selectedScene);
    $('bpm').value=selectedScene.bpm;syncBpm();
    for(const [key,value] of Object.entries(selectedScene.macros)){$(key).value=value;syncMacro(key);}
    $('seedValue').textContent='0x'+selectedScene.seed.toString(16).toUpperCase().padStart(6,'0');
    renderScenes();renderSequencer();renderVoices();showToast(`${selectedScene.name.toUpperCase()} LOADED`);
    if(wasPlaying)engine.start();
  }
  function renderSequencer(){
    $('sequencer').innerHTML=lanes.map(meta=>{
      const lane=engine.lanes[meta.id];
      const cells=lane.steps.map((st,i)=>`<button class="step ${st.on?'on':''}" data-lane="${meta.id}" data-index="${i}" style="--lane-color:${meta.color}" aria-label="${meta.label} step ${i+1}, ${st.on?'active':'inactive'}"></button>`).join('');
      return `<div class="lane-row" data-row="${meta.id}" style="--lane-color:${meta.color}"><div class="lane-label"><i></i>${meta.label}</div><div class="lane-steps" style="--count:${lane.length}">${cells}</div><div class="lane-length">${lane.length} STEP</div></div>`;
    }).join('');
    document.querySelectorAll('.step').forEach(btn=>btn.addEventListener('click',()=>{
      const id=btn.dataset.lane,ix=Number(btn.dataset.index);engine.toggleStep(id,ix);btn.classList.toggle('on');btn.setAttribute('aria-label',`${engine.lanes[id].label} step ${ix+1}, ${engine.lanes[id].steps[ix].on?'active':'inactive'}`);
    }));
    updatePlayhead();
  }
  function renderVoices(){
    $('voiceGrid').innerHTML=lanes.map(meta=>`<div class="voice-card" style="--lane-color:${meta.color}"><div class="voice-icon">${meta.symbol}</div><div class="voice-info"><div class="voice-name">${meta.label}</div><div class="voice-sub">${meta.desc}</div></div><button class="mute-btn ${engine.muted[meta.id]?'muted':''}" data-mute="${meta.id}">${engine.muted[meta.id]?'MUTED':'ACTIVE'}</button></div>`).join('');
    document.querySelectorAll('[data-mute]').forEach(btn=>btn.addEventListener('click',()=>{const id=btn.dataset.mute;const muted=!engine.muted[id];engine.setMute(id,muted);btn.classList.toggle('muted',muted);btn.textContent=muted?'MUTED':'ACTIVE';updateVoiceCount();}));
    updateVoiceCount();
  }
  function updateVoiceCount(){const active=lanes.filter(l=>!engine.muted[l.id]).length;$('activeVoices').textContent=`${String(active).padStart(2,'0')} / 06`;}
  function updatePlayhead(){
    if(!engine.playing){document.querySelectorAll('.step.playhead').forEach(x=>x.classList.remove('playhead'));return;}
    for(const meta of lanes){const lane=engine.lanes[meta.id];const ix=engine.tick%lane.length;const row=document.querySelector(`[data-row="${meta.id}"]`);if(!row)continue;row.querySelectorAll('.step.playhead').forEach(x=>x.classList.remove('playhead'));const cell=row.querySelector(`[data-index="${ix}"]`);if(cell)cell.classList.add('playhead');}
  }
  function onTick(data){
    lastTick=data.tick;$('barValue').textContent=String(data.bar+1).padStart(3,'0');updatePlayhead();
  }
  function onEngineState(state){
    if(state==='RUNNING'){$('transportState').textContent='RUNNING';$('audioStatus').textContent='ACTIVE';$('playBtn').innerHTML='<span class="play-icon">■</span><span class="play-label">STOP MACHINE</span>';}
    else if(state==='STOPPED'){$('transportState').textContent='STOPPED';$('audioStatus').textContent='READY';$('playBtn').innerHTML='<span class="play-icon">▶</span><span class="play-label">START MACHINE</span>';updatePlayhead();}
    else if(state==='READY'){$('audioStatus').textContent='READY';}
    else if(state==='PATTERN MUTATED'){$('evolutionState').textContent='MANUAL MUTATION';renderSequencer();}
    else if(state==='NEW PATTERN'){$('evolutionState').textContent='NEW PATTERN';renderSequencer();}
    else if(state==='EVOLVING'){$('evolutionState').textContent='EVOLVING';renderSequencer();}
    else if(state==='SCENE LOADED'){$('evolutionState').textContent='ARMED';}
  }
  function syncBpm(){const v=Number($('bpm').value);engine.setBpm(v);$('bpmValue').textContent=v;$('bpmLabel').textContent=v;}
  function syncSwing(){const v=Number($('swing').value);engine.setSwing(v/100);$('swingLabel').textContent=String(v).padStart(2,'0')+'%';}
  function syncMacro(key){const v=Number($(key).value);engine.setMacro(key,v/100);$(key+'Val').textContent=String(v).padStart(2,'0');}
  let toastTimer;
  function showToast(message){let el=document.querySelector('.toast');if(el)el.remove();el=document.createElement('div');el.className='toast';el.textContent=message;document.body.appendChild(el);clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.remove(),1800);}

  $('playBtn').addEventListener('click',async()=>{try{if(engine.playing)engine.stop();else{await engine.start();$('evolutionState').textContent='ARMED';}}catch(e){showToast(e.message||'AUDIO INITIALIZATION FAILED');}});
  $('bpm').addEventListener('input',syncBpm);$('swing').addEventListener('input',syncSwing);
  for(const key of ['pressure','density','mutation','drift','space'])$(key).addEventListener('input',()=>syncMacro(key));
  $('mutateNow').addEventListener('click',()=>{engine.mutate(true);renderSequencer();showToast('PATTERN MUTATED');});
  $('randomizeBtn').addEventListener('click',()=>{engine.randomize();renderSequencer();showToast('NEW RHYTHMIC STRUCTURE');});
  $('exportBtn').addEventListener('click',()=>{const data=JSON.stringify(engine.snapshot(),null,2);const blob=new Blob([data],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`minimal-1-${selectedScene.id}-scene.json`;a.click();URL.revokeObjectURL(url);showToast('SCENE EXPORTED');});
  window.addEventListener('beforeunload',()=>engine.destroy());

  renderScenes();renderSequencer();renderVoices();syncBpm();syncSwing();for(const key of ['pressure','density','mutation','drift','space'])syncMacro(key);
  $('seedValue').textContent='0x'+selectedScene.seed.toString(16).toUpperCase().padStart(6,'0');
})();
