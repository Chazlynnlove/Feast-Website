import '@hackclub/theme/css'
import '@hackclub/theme'
import './app.css'
import TechText from './component/TechText'
import { HcButton } from '@hackclub/theme'
import Bar from './things/Bar'

function App() {
  return (
    <>
        <hc-nav logo-src="/pfp-square (1).png">
          <hc-button slot="cta" size="sm" variant="primary">
            Sign Up!
          </hc-button>

          <hc-button slot="cta" size="sm" variant="outline">
            Log in!
          </hc-button>

          <hc-theme-toggle />
        </hc-nav>

      <div className="hero">
        <div className="feast-title">
          <TechText
            text="Feast!"
            fontWeight={600}
            fontSize={150}
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="type"
            introDuration={2}
            clickKick
            guides={false}
            fontFamily="Zarathustra, serif"
            letterSpacing={-0.05}
            accentColor="#5D9253"
            reach={200}
            softness={0.7}
            lineStyle="dashed"
            strokeWidth={1.5}
            speed={1}
            bounce={0.4}
            selection
            labels
            color="#5D9253"
            align="center"
            draggable
            sweep
          />
        </div>

            <p className="hc-lead">
              A food <strong>YSWS.</strong>
              {/* test */}
            </p>

            <hc-button
              className="rsvp-button"
              variant="primary"
              size="lg"
              arrow
            >
              RSVP Now!
            </hc-button>
      </div>

      <hc-sticker
        src="/pfp-square (1).png"
        alt="Feast sticker"
        rotate="10"
        movable
        className='feast-sticker'
      />

      <section className="bar-section">
        <Bar />
      </section>
    </>
  )
}

export default App
