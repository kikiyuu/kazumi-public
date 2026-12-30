import { works } from './data/works'
import './App.css'

const brandName = 'KAZUMI & CO.'
const catchCopy = '自分らしく、好きな世界を。'
const makerName = '木暮和美'

function App() {
  return (
    <div className="page">
      <header className="site-header">
        <p className="brand">{brandName}</p>
        <nav className="site-nav" aria-label="仮ナビ（リンク未実装）">
          <span>WORKS</span>
          <span>ABOUT</span>
          <span>INSTAGRAM</span>
        </nav>
      </header>

      <main>
        <section className="hero" aria-label="ヒーロー">
          <div className="hero__media" aria-hidden="true">
            <img
              src="/images/hero-dummy.svg"
              alt=""
              className="hero__image"
            />
          </div>
          <div className="hero__content">
            <p className="hero__brand">{brandName}</p>
            <h1 className="hero__catch">{catchCopy}</h1>
            <p className="hero__lead">
              一点ものの洋服と絵画。小さなアトリエに遊びに来たような場所です。
            </p>
            <p className="hero__cta" aria-disabled="true">
              作品を見る
            </p>
          </div>
        </section>

        <section className="section works" aria-labelledby="works-heading">
          <div className="section__intro">
            <h2 id="works-heading">WORKS</h2>
            <p>洋服と絵画を、大きな写真でゆっくり眺めるためのギャラリーです。</p>
          </div>
          <ul className="works__grid">
            {works.map((work) => (
              <li key={work.id} className="work">
                <figure className="work__figure">
                  <img
                    src={work.imageSrc}
                    alt={work.imageAlt}
                    className="work__image"
                    loading="lazy"
                  />
                  <figcaption className="work__caption">
                    <span className="work__category">{work.categoryLabel}</span>
                    <span className="work__title">{work.title}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <section className="section story" aria-labelledby="about-heading">
          <div className="story__inner">
            <h2 id="about-heading">ABOUT</h2>
            <p className="story__maker">{makerName}</p>
            <p>
              作り手の背景や、作品が生まれるまでのストーリーを、これからここにまとめていきます。
              HOMEでは導入だけ置き、詳細ページは後続で追加します。
            </p>
            <p className="story__note">※ ページ・リンクは未実装</p>
          </div>
        </section>

        <section
          className="section instagram"
          aria-labelledby="instagram-heading"
        >
          <div className="section__intro">
            <h2 id="instagram-heading">INSTAGRAM</h2>
            <p>制作の様子や新作は、Instagramでもお届け予定です。</p>
          </div>
          <div className="instagram__placeholder" role="presentation">
            <p>埋め込みエリア（ダミー）</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p className="brand">{brandName}</p>
        <p className="site-footer__note">
          お問い合わせ・特定商取引法に基づく表記は後続で追加
        </p>
      </footer>
    </div>
  )
}

export default App
