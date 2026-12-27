import React, { useState } from 'react'
import { CFormInput } from '@coreui/react'
import { useInputMask } from '@coreui/react-input-mask'

export const InputMaskExample = () => {
  const [raw, setRaw] = useState('')
  const { ref } = useInputMask({
    mask: '+1 (000) 000-0000',
    onValueChange: (state) => setRaw(state.raw),
  })

  return (
    <>
      <CFormInput
        ref={ref}
        type="tel"
        id="inputMaskPhone"
        label="Phone number, 10 digits"
        autoComplete="tel"
      />
      <div className="mt-2">Raw value: {raw}</div>
    </>
  )
}
