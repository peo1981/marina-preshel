import logo from '../assets/logo-footer.png'
import { useTranslation } from '../i18n/LanguageContext'

// Юридические документы лежат в public/docs
const docLinks = [
  'docs/offerta.html',
  'docs/policy_personal_data.html',
  'docs/soglasie_personal_data.html',
  'docs/soglasie_reklama.html',
  'docs/offerta.html#refund',
]

const EMAIL = 'marina.preshel@mail.ru'

export default function Footer() {
  const { t, lang } = useTranslation()

  // EN/HE: прежний простой футер. Реквизиты, документы и дисклеймер — только в русской версии
  if (lang !== 'ru') {
    return (
      <footer>
        <div className="footer-inner footer-simple">
          <a href="#">
            <img src={logo} alt="Marina Preshel" className="footer-logo-img" />
          </a>
          <div className="footer-copy">{t('footer.copy')}</div>
        </div>
      </footer>
    )
  }

  const docs = t('footer.docs')

  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <a href="#" className="footer-logo">
            <img src={logo} alt="Marina Preshel" className="footer-logo-img" />
          </a>

          <div className="footer-main">
            <div className="footer-req">
              <div>
                {t('footer.name')} · <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
              <div>{t('footer.inn')} · {t('footer.status')}</div>
            </div>

            <div className="footer-links">
              {docs.map((label, i) => (
                <a key={label} href={docLinks[i]} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              ))}
              <span className="footer-copy">{t('footer.copy')}</span>
            </div>
          </div>
        </div>

        <p className="footer-disclaimer">{t('footer.disclaimer')}</p>
      </div>
    </footer>
  )
}
