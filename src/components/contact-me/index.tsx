import { Separator } from '../separator'
import { TitleH2 } from '../title-h2'
import { ContactForm } from '../contact-form'
import { ContactData } from '../contact-data'
import { FadeInContainer } from '../fade-in-container'
import { TitleH2AndLanguageSwitcher } from '../title-h2-and-language-switcher'
import { useTranslation } from 'react-i18next'

const ContactMe: React.FC = () => {
  const { t } = useTranslation()

  return (
    <FadeInContainer>
      <TitleH2AndLanguageSwitcher title={t('ContactMeSection.Title')} />
      <Separator />
      <ContactData />
      <TitleH2 title={t('ContactMeSection.SendMeAMessage')} />
      <Separator />
      <ContactForm />
    </FadeInContainer>
  )
}

export default ContactMe
