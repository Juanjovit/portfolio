import React from 'react'
import styles from './index.module.scss'
import { useTranslation } from 'react-i18next'

interface CustomSendButtonProps {
  isFormComplete: boolean
  isLoading: boolean
  isSent: boolean
}

export const CustomSendButton: React.FC<CustomSendButtonProps> = ({
  isLoading,
  isFormComplete,
  isSent,
}) => {
  const { t } = useTranslation()

  const buttonText = () => {
    if (isLoading) {
      return t('ContactMeSection.Form.Sending')
    }
    if (isSent) {
      return t('ContactMeSection.Form.MessageSentSuccessfully')
    }

    return t('ContactMeSection.Form.Send')
  }

  return (
    <div
      className={`${isFormComplete ? styles.buttonComplete : ''} ${isSent ? styles.buttonSent : ''}`}
    >
      <button className={styles.button} type="submit" disabled={isLoading}>
        {buttonText()}
      </button>
    </div>
  )
}
