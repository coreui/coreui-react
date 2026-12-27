import React, { useState } from 'react'
import { CFormInput } from '@coreui/react'
import { dateMask } from '@coreui/input-mask'
import { useInputMask } from '@coreui/react-input-mask'

const birthday = dateMask({ format: 'MM/dd/yyyy', min: '1900-01-01' })

export const InputMaskDateExample = () => {
  const [result, setResult] = useState('')
  const { ref } = useInputMask({
    mask: birthday,
    onValueChange: ({ complete, raw }) => {
      if (complete) {
        setResult(`Raw value: ${raw}`)
      } else {
        setResult(raw.length === 10 ? 'This date does not exist or is before 1900' : '')
      }
    },
  })

  return (
    <>
      <CFormInput
        ref={ref}
        type="text"
        id="inputMaskDate"
        label="Date of birth, MM/DD/YYYY"
        inputMode="decimal"
        autoComplete="bday"
        aria-describedby="inputMaskDateResult"
      />
      <output className="d-block mt-2" id="inputMaskDateResult">
        {result}
      </output>
    </>
  )
}
