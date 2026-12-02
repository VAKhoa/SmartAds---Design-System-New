import pathlib,json,re,hashlib
r=pathlib.Path.cwd();t=r/'SDS-workspace/ui-builds/2026-11-approved-docs-structure';base=json.loads((t/'source-preservation-baseline.json').read_text(encoding='utf8'));h=lambda b:hashlib.sha256(b).hexdigest()
res={'protectedTotal':len(base['protected']),'missing':[],'changed':[],'fenceChanges':[]}
for name,v in base['protected'].items():
 p=r/name
 if not p.exists():res['missing'].append(name)
 elif h(p.read_bytes())!=v:res['changed'].append(name)
res['approvedMirrorChanges']=[];res['unexpectedProtectedChanges']=[];res['mirrorMismatches']=[]
for name in res['changed']:
 prefix='SDS-docs/website/public/source/'
 canonical=None
 if name.startswith(prefix):
  relative=name[len(prefix):]
  if relative.startswith('docs/'):
   canonical=r/'SDS-docs/content/pages'/relative[len('docs/'):]
  elif relative in ['AGENTS.md','SDS-docs/content/guides/workspace-guide.md','SDS-docs/content/rules/SDS-rules.md']:
   canonical=r/relative
 if canonical and canonical.exists() and canonical.suffix=='.md':
  if (r/name).read_bytes()==canonical.read_bytes():res['approvedMirrorChanges'].append({'mirror':name,'canonical':canonical.relative_to(r).as_posix(),'exactBytes':True})
  else:res['mirrorMismatches'].append(name)
 else:res['unexpectedProtectedChanges'].append(name)
for name,v in base['fences'].items():
 p=r/name;b=p.read_bytes();f=re.findall(rb'```(?:html|css|js|javascript)[^\r\n]*\r?\n[\s\S]*?```',b)
 if list(map(h,f))!=v:res['fenceChanges'].append(name)
css=(r/'SDS-docs/website/src/styles/globals.css').read_text(encoding='utf8');source=(t/'source-file-links-baseline.css').read_text(encoding='utf8');res['sourceCssExact']=source in css
counts=json.loads((t/'catalog-baseline.json').read_text(encoding='utf8'));res['catalogChanges']=[]
for name,item in counts.items():
 if h((r/name).read_bytes())!=item['sha256']:res['catalogChanges'].append(name)
(t/'source-preservation-result.json').write_text(json.dumps(res,ensure_ascii=False,indent=2),encoding='utf8');print(json.dumps(res,ensure_ascii=False,indent=2))
