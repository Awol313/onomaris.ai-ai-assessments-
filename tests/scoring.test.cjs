const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const element = () => ({ onclick: null, dataset: {}, focus() {} });
const app = { innerHTML: "", querySelectorAll() { return []; }, querySelector() { return element(); } };
const ctx = vm.createContext({ document: { getElementById() { return app; } }, window: { scrollTo() {}, print() {} }, confirm: () => true });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../assessment.js"), "utf8"), ctx);
const run = s => vm.runInContext(s, ctx);
assert.match(app.innerHTML, /AI literacy knowledge check/);
assert.equal(run("score('literacy', L.map(q=>q.k)).overall"), 100);
assert.equal(run("score('literacy', L.map(q=>(q.k+1)%4)).overall"), 0);
assert.equal(run("score('readiness', Array(15).fill(3)).overall"), 100);
assert.equal(run("score('readiness', Array(15).fill(0)).overall"), 0);
assert.equal(run("score('readiness', [...Array(14).fill(3),4]).overall"), null);
assert.equal(run("score('readiness', [...Array(9).fill(3),0,...Array(5).fill(3)]).gate"), true);
assert.equal(run("score('readiness', Array(15).fill(3)).gate"), false);
assert.equal(run("score('literacy', L.map(q=>q.k)).gate"), false);
assert.equal(run("score('literacy', L.map(q=>(q.k+1)%4)).gate"), true);
assert.throws(() => run("score('readiness', Array(15).fill(null))"));
for (const mode of ["literacy", "readiness"]) {
 run("begin('" + mode + "')");
 assert.match(app.innerHTML, /Question 1 of 15/);
 assert.match(app.innerHTML, /id="next" disabled/);
 for (let i=0;i<15;i++) {
   run("idx="+i+"; answers[idx]="+(mode==="literacy"?"L[idx].k":"3")+"; renderQuestion()");
   assert.match(app.innerHTML, new RegExp("Question "+(i+1)+" of 15"));
   assert.match(app.innerHTML, /aria-pressed="true"/);
 }
 run("result=score(mode,answers); renderResults()");
 assert.match(app.innerHTML, /score-num">100/);
 assert.match(app.innerHTML, /Your next two priorities/);
}
run("begin('readiness');answers=Array(15).fill(3);answers[9]=4;result=score(mode,answers);renderResults()");
assert.match(app.innerHTML, /Evidence incomplete/);
assert.match(app.innerHTML, /Attention required/);
console.log("PASS: independent scoring and render logic; zero/full scores, completeness, safety gates and both modes.");
