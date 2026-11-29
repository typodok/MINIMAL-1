/* Browser Web Audio smoke test using a minimal AudioContext mock. */
const assert = require('node:assert/strict');

global.window = global;
class Param {
  constructor(v=0){this.value=v;}
  setValueAtTime(v){this.value=v;}
  exponentialRampToValueAtTime(v){this.value=v;}
  linearRampToValueAtTime(v){this.value=v;}
  setTargetAtTime(v){this.value=v;}
  cancelScheduledValues(){}
}
class Node {
  constructor(){this.gain=new Param(1);this.frequency=new Param(440);this.Q=new Param(1);this.delayTime=new Param(.2);this.threshold=new Param(-24);this.knee=new Param(30);this.ratio=new Param(12);this.attack=new Param(.003);this.release=new Param(.25);this.type='sine';this.buffer=null;}
  connect(){}
  start(){}
  stop(){}
}
class MockAudioContext {
  constructor(){this.currentTime=1;this.sampleRate=8000;this.destination=new Node();this.state='running';}
  async resume(){this.state='running';}
  async close(){this.state='closed';}
  createGain(){return new Node();}
  createDynamicsCompressor(){return new Node();}
  createDelay(){return new Node();}
  createBiquadFilter(){return new Node();}
  createConvolver(){return new Node();}
  createOscillator(){return new Node();}
  createBufferSource(){return new Node();}
  createBuffer(channels,length){const data=Array.from({length:channels},()=>new Float32Array(length));return {getChannelData:i=>data[i]};}
}
global.AudioContext=MockAudioContext;
global.setInterval=()=>1;
global.clearInterval=()=>{};
global.setTimeout=(fn)=>{fn();return 1;};
require('../web/prototype/engine.js');

(async()=>{
  const scenes=global.MINIMAL_SCENES;
  const engine=new global.MINIMAL_ENGINE(()=>{},()=>{});
  assert.equal(scenes.length,8);
  for(const scene of scenes){
    engine.loadScene(scene);
    assert.equal(engine.bpm,scene.bpm);
    for(const lane of global.MINIMAL_LANES){
      assert.equal(engine.lanes[lane.id].steps.length,scene.patterns[lane.id].length);
    }
  }
  await engine.init();
  engine.loadScene(scenes[0]);
  const t=engine.ctx.currentTime+.1;
  for(const id of ['kick','bass','machine','metal','hats','air']) engine.trigger(id,t,.8,2,{});
  engine.setMacro('space',.8);
  engine.updateSpace();
  engine.mutate(true);
  engine.randomize();
  const snap=engine.snapshot();
  assert.equal(snap.patterns.kick.length,16);
  assert.equal(snap.patterns.bass.length,15);
  assert.equal(snap.patterns.machine.length,13);
  assert.equal(snap.patterns.metal.length,7);
  assert.equal(snap.patterns.hats.length,11);
  assert.equal(snap.patterns.air.length,29);
  console.log('prototype engine smoke test: PASS (8 scenes, 6 synthesis voices, macro/evolution/snapshot paths)');
  await engine.destroy();
})().catch(e=>{console.error(e);process.exit(1);});
