import { useTranslation } from '../i18n/LanguageContext'

const contactLinks = [
  {
    icon: '✈️',
    label: 'Telegram',
    value: '@marina_preshel',
    href: 'https://t.me/marina_preshel',
  },
  {
    icon: '📸',
    label: 'Instagram',
    value: '@marina_preshel',
    href: 'https://instagram.com/marina_preshel',
  },
  {
    icon: '✉️',
    label: 'Email',
    value: 'marina.preshel@mail.ru',
    href: 'mailto:marina.preshel@mail.ru',
  },
]

export default function Contact() {
  const { t, lang } = useTranslation()
  // Требование законодательства РФ: пометка о Meta только в русской версии
  const isRu = lang === 'ru'

  return (
    <section className="contact" id="contact">
      <div className="section-inner">
        <div className="section-tag">{t('contact.tag')}</div>
        <h2 className="section-title contact-title">
          {t('contact.titleMain')}<br /><em>{t('contact.titleItalic')}</em>
        </h2>

        <div className="contact-grid">
          <p className="contact-intro">
            {t('contact.intro')}
          </p>

          <div className="contact-links">
            {contactLinks.map(({ icon, label, value, href }) => (
              <a
                href={href}
                className="contact-link"
                key={label}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <div className="contact-link-icon">{icon}</div>
                <div>
                  <div className="contact-link-label">
                    {label}{isRu && label === 'Instagram' && '*'}
                  </div>
                  <div>{value}</div>
                </div>
              </a>
            ))}
            {isRu && (
              <p className="contact-note">
                * Instagram принадлежит компании Meta, деятельность которой признана
                экстремистской и запрещена на территории РФ.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
