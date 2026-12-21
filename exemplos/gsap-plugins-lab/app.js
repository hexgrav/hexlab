/* GSAP Plugins Lab — demonstrações vivas dos plugins (gsap 3.15.1, arquivos locais em vendor/) */
(function () {
  'use strict'

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  gsap.registerPlugin(
    ScrollTrigger, ScrollToPlugin, SplitText, ScrambleTextPlugin, TextPlugin,
    DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin, Flip, Draggable,
    InertiaPlugin, Observer, Physics2DPlugin, EasePack,
    CustomEase, CustomWiggle, CustomBounce
  )

  /* ---------- eases customizados ---------- */
  CustomEase.create('labOut', '0.16, 1, 0.3, 1')
  CustomWiggle.create('labWiggle', { wiggles: 7, type: 'easeOut' })
  CustomBounce.create('labBounce', { strength: 0.7, squash: 2 })

  /* ---------- 1. SplitText (hero) ---------- */
  var heroSplit = null
  function runHeroSplit() {
    if (heroSplit) heroSplit.revert()
    if (reduce) return
    heroSplit = SplitText.create('#split-title', {
      type: 'lines', mask: 'lines', autoSplit: true, linesClass: 'split-line',
      onSplit: function (self) {
        return gsap.from(self.lines, { yPercent: 115, duration: 1.15, stagger: 0.1, ease: 'expo.out', delay: 0.15 })
      }
    })
  }
  runHeroSplit()

  /* ---------- 2. SplitText (chars) ---------- */
  var charSplit = null
  function runChars() {
    if (charSplit) charSplit.revert()
    if (reduce) return
    charSplit = SplitText.create('#split-demo', { type: 'chars', charsClass: 'split-char' })
    gsap.from(charSplit.chars, { yPercent: 120, rotation: 8, autoAlpha: 0, duration: 0.8, stagger: 0.045, ease: 'back.out(1.6)', overwrite: true })
  }

  /* ---------- 3. DrawSVG ---------- */
  function runDraw() {
    gsap.fromTo('.draw__path', { drawSVG: 0 }, { drawSVG: '100%', duration: reduce ? 0.01 : 1.6, stagger: reduce ? 0 : 0.18, ease: 'power2.inOut', overwrite: true })
  }

  /* ---------- 4. MorphSVG ---------- */
  var morphOrder = ['#morph-b', '#morph-c', '#morph-a']
  var morphIndex = 0
  function runMorph() {
    var next = morphOrder[morphIndex % morphOrder.length]
    morphIndex++
    gsap.to('#morph-a', { morphSVG: { shape: next }, duration: reduce ? 0.01 : 1.1, ease: 'power2.inOut', overwrite: true })
  }

  /* ---------- 5. MotionPath (órbita) ---------- */
  if (!reduce) {
    gsap.to('#orbiter', {
      duration: 7, ease: 'none', repeat: -1,
      motionPath: { path: '#orbit-path', align: '#orbit-path', alignOrigin: [0.5, 0.5] }
    })
  }

  /* ---------- 6. Flip ---------- */
  var flipStage = document.getElementById('flip-stage')
  document.getElementById('flip-toggle').addEventListener('click', function () {
    var state = Flip.getState('.tile')
    flipStage.classList.toggle('is-list')
    if (reduce) return
    Flip.from(state, { duration: 0.65, ease: 'power3.inOut', absolute: true, stagger: 0.035 })
  })

  /* ---------- 7. Draggable + Inertia ---------- */
  Draggable.create('#puck', {
    type: 'x,y', bounds: '#drag-stage', inertia: true, edgeResistance: 0.7
  })

  /* ---------- 8. Observer ---------- */
  var obsIndex = 0
  var obsTrack = document.getElementById('observe-track')
  var obsDots = document.querySelectorAll('#observe-dots i')
  function goObs(dir) {
    var next = gsap.utils.clamp(0, 2, obsIndex + dir)
    if (next === obsIndex) return
    obsIndex = next
    obsDots.forEach(function (d, i) { d.classList.toggle('is-on', i === obsIndex) })
    gsap.to(obsTrack, { xPercent: -100 * obsIndex, duration: reduce ? 0.01 : 0.7, ease: 'power3.out', overwrite: true })
  }
  Observer.create({
    target: '#observe-view', type: 'wheel,touch,pointer', preventDefault: true,
    tolerance: 45, dragMinimum: 8,
    onDown: function () { goObs(1) }, onUp: function () { goObs(-1) },
    onLeft: function () { goObs(1) }, onRight: function () { goObs(-1) }
  })

  /* ---------- 9. ScrambleText ---------- */
  var scrambleEl = document.getElementById('scramble')
  var scrambleA = 'HEXGRAVE // PRONTO'
  var scrambleB = 'ACESSO AUTORIZADO // HEXCORP'
  var scrambleFlip = false
  function runScramble() {
    scrambleFlip = !scrambleFlip
    gsap.to(scrambleEl, {
      duration: reduce ? 0.01 : 1.4, ease: 'none', overwrite: true,
      scrambleText: { text: scrambleFlip ? scrambleB : scrambleA, chars: 'upperCase', speed: 0.5, revealDelay: 0.2, tweenLength: false }
    })
  }

  /* ---------- 10. TextPlugin ---------- */
  var terminal = document.getElementById('terminal')
  var prompt = 'contato@hexcorp:~$'
  function runText() {
    terminal.textContent = prompt
    gsap.to(terminal, {
      duration: reduce ? 0.01 : 2.2, ease: 'none', overwrite: true,
      text: { value: prompt + ' scan --authorized --quiet', speed: 0.8, padSpace: true }
    })
  }

  /* ---------- 11. Eases customizados ---------- */
  function runEases() {
    var chips = [
      { el: '#ease-custom', from: { x: 0 }, to: { x: function (i, t) { return t.parentNode.clientWidth - t.offsetWidth - 16 }, duration: 1.5, ease: 'labOut' } },
      { el: '#ease-wiggle', from: { x: 0, rotation: 0 }, to: { x: function (i, t) { return t.parentNode.clientWidth - t.offsetWidth - 16 }, rotation: 360, duration: 1.8, ease: 'labWiggle' } },
      { el: '#ease-bounce', from: { y: -58 }, to: { y: 0, duration: 1.8, ease: 'labBounce' } }
    ]
    chips.forEach(function (c) {
      gsap.killTweensOf(c.el)
      gsap.fromTo(c.el, c.from, Object.assign({ overwrite: true }, c.to))
    })
  }

  /* ---------- 12. Physics2D ---------- */
  var physics = document.getElementById('physics')
  var sparkColors = ['#b8ff5c', '#ff5c3b', '#f1eee6', '#8fb4ff', '#ffd166']
  function runPhysics() {
    for (var i = 0; i < 26; i++) {
      var s = document.createElement('span')
      s.className = 'spark'
      s.style.backgroundColor = sparkColors[i % sparkColors.length]
      s.style.boxShadow = '0 0 10px ' + sparkColors[i % sparkColors.length]
      physics.appendChild(s)
      gsap.to(s, {
        physics2D: {
          velocity: gsap.utils.random(240, 660),
          angle: gsap.utils.random(-165, -15),
          gravity: 900,
          friction: 0.02
        },
        duration: reduce ? 0.01 : 1.9, ease: 'none',
        onComplete: (function (node) { return function () { node.remove() } })(s)
      })
    }
  }

  /* ---------- 13. Barras com EasePack rough ---------- */
  function runBars() {
    gsap.fromTo('#bars i', { scaleY: 0 },
      { scaleY: 1, duration: reduce ? 0.01 : 1.15, stagger: reduce ? 0 : 0.055, ease: 'rough({strength: 1.6, points: 14, template: "power2.out", taper: "out", randomize: true, clamp: true})', overwrite: true })
  }

  /* ---------- Scroll: reveals, progresso, scrollTo ---------- */
  if (!reduce) {
    gsap.utils.toArray('.reveal').forEach(function (el) {
      gsap.from(el, {
        y: 44, autoAlpha: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true }
      })
    })

    gsap.fromTo('#progress', { scaleX: 0 }, {
      scaleX: 1, ease: 'none',
      scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 }
    })

    var auto = [
      ['.draw', runDraw], ['.morph', runMorph], ['#scramble', runScramble],
      ['#terminal', runText], ['#bars', runBars], ['#physics', runPhysics]
    ]
    auto.forEach(function (pair) {
      ScrollTrigger.create({ trigger: pair[0], start: 'top 82%', once: true, onEnter: pair[1] })
    })
  } else {
    gsap.set('.draw__path', { drawSVG: '100%' })
    gsap.set('#bars i', { scaleY: 1 })
  }

  document.querySelectorAll('[data-goto]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      gsap.to(window, { duration: reduce ? 0.01 : 0.9, ease: 'power3.inOut', scrollTo: { y: btn.getAttribute('data-goto'), offsetY: 72 } })
    })
  })

  /* ---------- botões de replay ---------- */
  var actions = {
    draw: runDraw, morph: runMorph, scramble: runScramble, text: runText,
    chars: runChars, eases: runEases, physics: runPhysics
  }
  document.querySelectorAll('[data-replay]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var fn = actions[btn.getAttribute('data-replay')]
      if (fn) fn()
    })
  })
  document.getElementById('replay-split').addEventListener('click', runHeroSplit)
})()
