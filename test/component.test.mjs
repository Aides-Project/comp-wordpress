import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'

const read = path => readFileSync(new URL('../component/'+path,import.meta.url),'utf8')
const json = path => JSON.parse(read(path))
const manifest = json('component.json')
const wp = json('connectors/wordpress.json')
const op = key => wp.operations.find(o=>o.id===key)
const page = name => json('views/'+name+'.json')
const action = (name,id)=>page(name).actions.find(a=>a.id===id)
test('only an explicitly approved new draft is available to chat',()=>{
  assert.equal(manifest.id,'wordpress')
  assert.equal(manifest.minAidesVersion,'0.8.6')
  assert.deepEqual(wp.operations.filter(o=>o.availability.includes('agent')).map(o=>o.id),['create'])
  assert.deepEqual(op('create').input.required,['resource','title','body'])
  assert.equal(op('create').input.properties.status,undefined)
  assert.match(read(manifest.skills[0].entry),/Stop at draft/)
  assert.deepEqual(wp.connections,[{id:'wordpress',origin:'https://wordpress.invalid'}])
  for (const o of wp.operations) {
    assert.equal(o.execution.adapter,'host')
    assert.equal(o.input.additionalProperties,false)
    assert.equal(o.output.additionalProperties,false)
    assert.deepEqual(o.resources,['service'])
    if(o.execution.capability==='service'){
      assert.deepEqual(o.execution.profile,{id:'wordpress'})
      assert.deepEqual(o.effects,[o.execution.action,'outbound'])
      assert.equal(o.connection,'wordpress')
    }
  }
})
test('native page compares the selected revision before four distinct decisions',()=>{
  assert.deepEqual(page('posts').dataSources.map(s=>s.operation),['posts'])
  const compare = action('posts','compare').input
  assert.equal(compare.version,'$row.version')
  assert.equal(compare.zone,'$data.posts.zone')
  assert.equal(compare.id,'$row.id')
  for(const key of ['edit','submit','schedule','publish']){
    const a=action('posts',key)
    assert.deepEqual(op(key).availability,['view'])
    assert.equal(a.operation,key)
    assert.deepEqual(a.input,{...compare,checked:'$result.checked',...(key==='schedule'?{when:'$state.when'}:{})})
  }
  assert.equal(action('posts','create').input.id,undefined)
  assert.equal(action('posts','create').input.status,undefined)
})
test('media is a reviewed file handle and checksum, not a remote URL',()=>{
  const upload=action('media','upload')
  assert.deepEqual(upload.input,{resource:'$state.resource',handle:'$result.handle',name:'$result.name',digest:'$result.digest',alt:'$state.alt'})
  assert.deepEqual(action('media','read').input,{handle:'$row.handle'})
  assert.deepEqual(page('media').dataSources.map(s=>s.operation),['list'])
  for(const opID of ['list','read','upload']) assert.deepEqual(op(opID).availability,['view'])
})
test('local drafts use optimistic storage and never leave the workspace automatically',()=>{
  const local=json('connectors/local.json')
  for(const op of local.operations){
    assert.equal(op.execution.adapter,'storage')
    assert.deepEqual(op.availability,['view'])
    assert.equal(op.connection,undefined)
  }
  assert.equal(action('drafts','change').input.records[0].version,'$row.version')
  assert.equal(action('drafts','delete').input.revision,'$data.localrows.revision')
  assert.equal(action('drafts','add').input.records[0].id,'$new.id')
})
test('widget reads only the queue, both languages cover all native surfaces',()=>{
  const widget=json('widgets/queue.json')
  assert.deepEqual(widget.actions,[])
  assert.equal(widget.target,'posts')
  assert.deepEqual(wp.operations.filter(o=>o.availability.includes('widget')).map(o=>o.id),['queue'])
  assert.deepEqual(Object.keys(op('queue').output.properties.items.items.properties),['title','date','status'])
  const en=json('locales/en.json'), zh=json('locales/zh-Hans.json')
  assert.deepEqual(Object.keys(en).sort(),Object.keys(zh).sort())
  for(const entry of [...manifest.views,...manifest.widgets]){
    for(const [,key] of read(entry.entry).matchAll(/@l10n:([a-zA-Z0-9_.-]+)/g)){
      assert.ok(en[key]&&zh[key],key)
    }
  }
})
test('queue previews show localized review status and site time without a site binding',()=>{
  const widget=json('widgets/queue.json')
  assert.equal(widget.size,'medium')
  assert.deepEqual(widget.dataSources.map(s=>[s.operation,s.input]),[['queue',{resource:'$state.resource'}]])
  const {version,variants,sample}=widget.widgetPresentation
  assert.equal(version,1)
  assert.deepEqual(variants,{small:{maxRows:1},medium:{maxRows:3},large:{maxRows:6}})
  assert.deepEqual(Object.keys(sample),['rows'])
  assert.deepEqual(sample.rows.map(row=>row.value),[
    '@l10n:option.pending','@l10n:option.future','@l10n:option.future','@l10n:option.pending'
  ])
  for(const language of ['en','zh-Hans']){
    const messages=json('locales/'+language+'.json')
    const titles=new Set()
    for(const row of sample.rows){
      assert.match(row.title,/^@l10n:widget\.queue\.sample\.\w+\.title$/)
      titles.add(messages[row.title.slice(6)])
      if(row.value==='@l10n:option.future'){
        assert.match(messages[row.detail.slice(6)],/\d{2}:\d{2}$/)
      } else {
        assert.equal(row.detail,undefined)
      }
    }
    assert.equal(titles.size,sample.rows.length)
  }
})
