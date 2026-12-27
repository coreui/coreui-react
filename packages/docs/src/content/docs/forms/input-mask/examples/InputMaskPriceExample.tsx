import React, { useState } from 'react'
import { CFormInput } from '@coreui/react'
import { numberMask } from '@coreui/input-mask'
import { useInputMask } from '@coreui/react-input-mask'

const price = numberMask({ currency: 'USD', min: 0 })

export const InputMaskPriceExample = () => {
  const [raw, setRaw] = useState('')
  const { ref } = useInputMask({
    mask: price,
    onValueChange: (state) => setRaw(state.raw),
  })

  return (
    <>
      <CFormInput
        ref={ref}
        type="text"
        id="inputMaskPrice"
        label="Price in US dollars"
        inputMode="decimal"
      />
      <div className="mt-2">Raw value: {raw}</div>
    </>
  )
}
