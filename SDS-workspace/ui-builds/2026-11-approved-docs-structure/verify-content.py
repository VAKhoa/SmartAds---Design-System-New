import pathlib,json,re,hashlib
root=pathlib.Path.cwd(); task=root/'SDS-workspace/ui-builds/2026-11-approved-docs-structure'
baseline=json.loads((task/'content-baseline.json').read_text(encoding='utf8'))
result={}
for name,item in baseline.items():
    p=root/name; raw=p.read_bytes(); text=raw.decode('utf8')
    normalized=text.replace('\r\n','\n')
    result[name]={
        'sha256':hashlib.sha256(raw).hexdigest(),
        'missingOriginalTableRows':[row for row in item['tableRows'] if row not in normalized],
        'missingOriginalSourceIds':[value for value in item['sourceIds'] if value not in normalized],
        'updated': bool(re.search(r'^updated: 26/11/2026$',normalized,re.M))
    }
(task/'content-final-audit.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf8')
print(json.dumps({'pages':len(result),'missingRows':sum(len(x['missingOriginalTableRows']) for x in result.values()),'missingIds':sum(len(x['missingOriginalSourceIds']) for x in result.values()),'updated':sum(x['updated'] for x in result.values())}))
