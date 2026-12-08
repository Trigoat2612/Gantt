import test from 'node:test';import assert from 'node:assert/strict';import {validate,evaluate,transition} from './public/model.js';
const ids=['07.09','07.10','11.11','11.12','12.06','12.11','12.16','12.21','12.26','12.31','12.36','12.41','12.46','12.51','12.56','12.57','11.13','11.14','10.04','11.15','11.16','06.04','11.17','13.01'];
const fixture=()=>({candidate:'v1',changeReason:'',macros:[{id:'m',name:'Macro de prueba'}],protocol:[],tasks:ids.map(id=>({id,macro:'m',name:id,stage:id==='13.01'?7:1,deps:[],status:'Por iniciar',progress:0,blockers:0,duration:1,requiresVersion:true,actors:'',criterion:'',evidence:'',reviewer:'',verified:'',change:''}))});
test('plan válido y UAT en espera',()=>{const s=fixture();validate(s);assert.equal(evaluate(s).get('13.01').waiting,true)});
test('ciclo rechazado',()=>{const s=fixture();s.tasks[0].deps=['07.10'];assert.throws(()=>validate(s),/circular/)});
test('cierre sin evidencia rechazado',()=>{const s=fixture(),n=structuredClone(s);n.tasks[0].status='Cerrado';assert.throws(()=>transition(s,n),/cierre/)});
test('cierre válido y avance',()=>{const s=fixture(),n=structuredClone(s);Object.assign(n.tasks[0],{status:'Cerrado',evidence:'E',reviewer:'R',verified:'v1'});assert.equal(transition(s,n).tasks[0].progress,100)});
test('UAT no puede iniciar antes del control',()=>{const s=fixture(),n=structuredClone(s);n.tasks.at(-1).status='En curso';assert.throws(()=>transition(s,n),/predecesoras/)});
test('cambio de candidata exige motivo',()=>{const s=fixture(),n=structuredClone(s);n.candidate='v2';assert.throws(()=>transition(s,n),/motivo/)});
