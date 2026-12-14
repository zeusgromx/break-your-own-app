const $ = id => document.getElementById(id)
const languages = globalThis.byoaLanguages
const scenarios = ['rejected', 'double', 'offline']
const url = new URL(location.href)
let lang = url.searchParams.get('lang') || navigator.language.split('-')[0]
if (!Object.hasOwn(languages,lang)) lang = 'en'
let scenario = scenarios.indexOf(url.hash.slice(1))
if (scenario < 0) scenario = 0
let busy = false
let t
for (const [code, entry] of Object.entries(languages)) {
  $('locale').add(new Option(entry.language,code))
}
$('locale').value = lang
$('locale').onchange = () => {
  lang = $('locale').value
  url.searchParams.set('lang',lang)
  if (location.protocol !== 'file:') history.replaceState(null,'',url)
  render()
}

function render() {
  t = languages[lang]
  document.documentElement.lang = lang
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  document.title = t.demo + ' · Break Your Own App'
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t[el.dataset.t] })
  $('guide').href = 'https://github.com/zeusgromx/break-your-own-app/blob/main/' +
    (lang === 'en' ? 'README.md' : 'docs/' + lang + '.md')
  $('guide').textContent = t.guide + ' ↗'
  $('run').textContent = '▶  ' + t.run
  $('tip').textContent = [t.check,t.lock,t.retain][scenario]
  $('cases').replaceChildren(...scenarios.map((key,i) => {
    const button = document.createElement('button')
    button.textContent = t[key]
    button.setAttribute('aria-pressed',i === scenario)
    button.onclick = () => {
      scenario = i
      url.hash = key
      if (location.protocol !== 'file:') history.replaceState(null,'',url)
      render()
      $('cases').children[i].focus()
    }
    return button
  }))
  $('pair').innerHTML = [t.broken,t.fixed].map((label,i) =>
    '<article><h2>' + label + '<span class="tag" dir="ltr">0' + (i+1) + ' / 02</span></h2>' +
    '<div class="screen"><div class="output">' + t.waiting + '</div></div>' +
    '<div class="numbers"><div><b class="count">0</b>' + t.requests + '</div>' +
    '<div><b class="count">0</b>' + t.records + '</div></div></article>').join('')
}

// Both implementations call the same in-memory transport. No network or user data.
async function simulate(panel, fixed) {
  const [sent,stored] = panel.querySelectorAll('.count')
  const output = panel.querySelector('.output')
  const tag = panel.querySelector('.tag')
  let pending = false
  async function save() {
    if (fixed && pending) return
    pending = true
    sent.textContent = Number(sent.textContent) + 1
    output.className = 'output'
    output.textContent = t.save + '…'
    await new Promise(resolve => setTimeout(resolve,600))
    const ok = scenario === 1
    if (ok) stored.textContent = Number(stored.textContent) + 1
    const success = !fixed || ok
    output.className = 'output ' + (success ? 'ok' : 'bad')
    output.textContent = success ? '✓ ' + t.saved : t.retry
    tag.textContent = ['HTTP 500','HTTP 201','OFFLINE'][scenario]
    if (!fixed) stored.classList.add('wrong')
    pending = false
  }
  await Promise.all([save(), scenario === 1 && save()])
}
$('run').onclick = async () => {
  if (busy) return
  busy = true
  render()
  const controls = document.querySelectorAll('select,button')
  controls.forEach(el => { el.disabled = true })
  try {
    await Promise.all([...$('pair').children].map((el,i) => simulate(el,i === 1)))
  } finally {
    busy = false
    controls.forEach(el => { el.disabled = false })
    $('run').textContent = '↻  ' + t.again
    $('run').focus()
  }
}
render()
