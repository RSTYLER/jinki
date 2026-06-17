import './style.css'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

document.querySelector('#app').innerHTML = `
  <main class="postcard">
    <section class="desktop-only" aria-label="Сообщение для десктопа">
      <p>Открой открытку с телефона</p>
    </section>

    <section class="mobile-only card-stage" aria-label="Анимированная открытка">
      <div class="card-shell">
        <p class="hint">листай, любовь</p>

        <div class="envelope-wrap">
          <div class="letter" aria-label="Текст письма">
            <p>
              Здесь будет мой текст для тебя.<br>
              Я сделал эту открытку специально, чтобы ты улыбнулась.
            </p>
          </div>

          <div class="envelope" aria-hidden="true">
            <div class="envelope-flap"></div>
            <div class="envelope-front"></div>
            <div class="envelope-mask"></div>
            <div class="seal" aria-hidden="true">♥</div>
          </div>
        </div>

        <div class="arrow-scene" aria-hidden="true">
          <div class="arrow-flight" role="presentation">
            <div class="arrow-trail"></div>
            <div class="arrow">
              <span class="arrow-shaft"></span>
              <span class="arrow-head"></span>
              <span class="arrow-feather arrow-feather-left"></span>
              <span class="arrow-feather arrow-feather-right"></span>
            </div>
          </div>
          <div class="target-heart" role="presentation">❤</div>
        </div>
      </div>
    </section>

    <section class="mobile-only scroll-space" aria-hidden="true"></section>
  </main>
`

const mm = gsap.matchMedia()

// На мобильных запускаем скролл-анимацию с привязкой к жесту пользователя.
mm.add('(max-width: 768px)', () => {
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: '.card-stage',
      start: 'top top',
      end: '+=520%',
      scrub: true,
      pin: true,
      anticipatePin: 1,
    },
  })

  tl.to('.hint', { yPercent: -90, autoAlpha: 0, duration: 0.33 }, 0)
    .to('.seal', { scale: 0.55, autoAlpha: 0, duration: 0.26 }, 0.12)
    .to('.envelope-flap', { rotateX: -178, duration: 0.42 }, 0.24)
    .to('.envelope-mask', { autoAlpha: 1, duration: 0.12 }, 0.44)
    .to('.letter', { autoAlpha: 1, yPercent: -8, duration: 0.42 }, 0.45)
    .to('.letter', { yPercent: -68, scale: 1.03, duration: 0.34 }, 0.86)
    .to('.envelope-mask', { autoAlpha: 0, duration: 0.2 }, 0.86)
    .to('.envelope', { yPercent: -36, autoAlpha: 0, duration: 0.34 }, 0.86)
    .to('.letter', { yPercent: -72, scale: 1.03, duration: 0.26 }, 1.1)
    .to('.letter', { yPercent: -77, scale: 1.01, duration: 0.28 }, 1.38)
    .to('.arrow-scene', { autoAlpha: 1, duration: 0.2 }, 1.5)
    .to('.arrow-flight', { autoAlpha: 1, x: -10, y: 34, rotate: 106, duration: 0.28 }, 1.58)
    .to('.arrow-trail', { autoAlpha: 0.55, scaleX: 0.24, duration: 0.28 }, 1.58)
    .to('.letter', { autoAlpha: 0.35, yPercent: -82, duration: 0.44 }, 1.68)
    .to('.arrow-flight', { x: -52, y: 118, rotate: 122, duration: 0.42 }, 1.9)
    .to('.arrow-trail', { scaleX: 0.54, autoAlpha: 0.72, duration: 0.42 }, 1.9)
    .to('.arrow-flight', { x: 48, y: 198, rotate: 72, duration: 0.46 }, 2.34)
    .to('.arrow-trail', { scaleX: 0.84, autoAlpha: 0.82, duration: 0.46 }, 2.34)
    .to('.target-heart', { autoAlpha: 1, scale: 0.95, duration: 0.26 }, 2.56)
    .to('.arrow-flight', { x: 0, y: 286, rotate: 97, duration: 0.44 }, 2.84)
    .to('.arrow-trail', { scaleX: 1.08, autoAlpha: 0.9, duration: 0.44 }, 2.84)
    .to('.arrow-flight', { x: 0, y: 338, rotate: 90, duration: 0.24 }, 3.3)
    .to('.arrow-trail', { autoAlpha: 0, duration: 0.16 }, 3.32)
    .to('.target-heart', { scale: 1.16, duration: 0.18 }, 3.34)
    .to('.target-heart', { scale: 1.02, duration: 0.24 }, 3.52)
    .to('.letter', { autoAlpha: 0.16, duration: 0.3 }, 3.2)

  return () => {
    tl.scrollTrigger?.kill()
    tl.kill()
  }
})
