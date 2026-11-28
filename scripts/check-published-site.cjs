'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{execFileSync}=require('node:child_process');
const root=path.resolve('_site');
for(const name of ['index.html','app.js','style.css','documents.js','question-bank.js','advanced-bank.js','logo-ministero.jpg']){
 const full=path.join(root,name);if(!fs.existsSync(full)||!fs.statSync(full).size)throw Error('Missing published asset: '+name);
 if(name.endsWith('.js'))execFileSync(process.execPath,['--check',full],{stdio:'inherit'});
}
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const m of html.matchAll(/\b(?:src|href)="([^"]+)"/g)){
 const ref=m[1].split('?')[0];if(!/\.(?:js|css|jpg|png|svg)$/.test(ref)||/^https?:/.test(ref))continue;
 if(!fs.existsSync(path.join(root,ref)))throw Error('Unpublished HTML dependency: '+ref);
}
const context={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'advanced-bank.js'),'utf8'),context);
const bank=context.window.MALWING_ADVANCED;
if(!Array.isArray(bank)||bank.length!==4||bank.some(pool=>pool.length<12))throw Error('Advanced bank unavailable or incomplete');
console.log('Published assets, script syntax and question bank validated.');
