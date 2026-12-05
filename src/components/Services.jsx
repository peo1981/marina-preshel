import { useTranslation } from '../i18n/LanguageContext'

export default function Services() {
  const { t } = useTranslation()
  const products = t('services.products')
  const cards = t('services.cards')

  return (
    <section id="services">
      <div className="section-inner">
        <div className="services-intro">
          <div>
            <div className="section-tag">{t('services.tag')}</div>
            <h2 className="section-title">
              {t('services.titleMain')}<br /><em>{t('services.titleItalic')}</em>
            </h2>
          </div>
          <p className="services-desc">
            {t('services.desc')}
          </p>
        </div>

        <div className="services-grid">
          {/* Собственные продукты Марины: идут первыми, с бейджем */}
          {products.map(({ icon, name, badge, desc, ideal, result, cta }) => (
            <div className="service-card" key={name}>
              <div className="service-header">
                <div className="service-icon">{icon}</div>
                <div className="service-name">{name}</div>
              </div>
              <div className="service-badge">{badge}</div>
              <div className="service-desc">{desc}</div>
              <div className="service-meta">
                <div className="service-label">{t('services.labelIdeal')}</div>
                <div className="service-value">{ideal}</div>
                <div className="service-label">{t('services.labelResult')}</div>
                <div className="service-value">{result}</div>
                <a href="#contact" className="service-cta">{cta}</a>
              </div>
            </div>
          ))}

          {cards.map(({ icon, name, desc, ideal, result }) => (
            <div className="service-card" key={name}>
              <div className="service-header">
                <div className="service-icon">{icon}</div>
                <div className="service-name">{name}</div>
              </div>
              <div className="service-desc">{desc}</div>
              <div className="service-meta">
                <div className="service-label">{t('services.labelIdeal')}</div>
                <div className="service-value">{ideal}</div>
                <div className="service-label">{t('services.labelResult')}</div>
                <div className="service-value">{result}</div>
                <a href="#contact" className="service-cta">{t('services.ctaBook')}</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
