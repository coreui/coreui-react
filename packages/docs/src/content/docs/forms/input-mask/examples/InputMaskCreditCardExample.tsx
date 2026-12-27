import React from 'react'
import { CFormInput } from '@coreui/react'
import { useInputMask } from '@coreui/react-input-mask'

export const InputMaskCreditCardExample = () => {
  const { ref } = useInputMask({ mask: '0000 0000 0000 0000' })

  return (
    <CFormInput
      ref={ref}
      type="text"
      id="inputMaskCreditCard"
      label="Card number, 16 digits"
      inputMode="numeric"
      autoComplete="cc-number"
    />
  )
}
