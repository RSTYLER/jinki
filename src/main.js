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
            <div class="seal" aria-hidden="true">♥</div>
          </div>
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
      end: '+=150%',
      scrub: true,
      pin: true,
      anticipatePin: 1,
    },
  })

  tl.to('.hint', { yPercent: -90, autoAlpha: 0, duration: 0.33 }, 0)
    .to('.seal', { scale: 0.55, autoAlpha: 0, duration: 0.26 }, 0.12)
    .to('.envelope-flap', { rotateX: -178, duration: 0.42 }, 0.24)
    .to('.letter', { yPercent: -52, duration: 0.45 }, 0.45)

  return () => {
    tl.scrollTrigger?.kill()
    tl.kill()
  }
})
