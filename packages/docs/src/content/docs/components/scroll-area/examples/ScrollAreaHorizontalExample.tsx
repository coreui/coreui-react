import React from 'react'
import { CScrollArea } from '@coreui/react-scroll-area'
import '@coreui/scroll-area/styles.css'

export const ScrollAreaHorizontalExample = () => {
  return (
    <CScrollArea
      ariaLabel="Months"
      className="border rounded"
      visibility="auto"
      orientation="horizontal"
      style={{ height: '5rem' }}
    >
      <div className="d-flex gap-2 p-2" style={{ width: 'max-content' }}>
        <span className="border rounded px-4 py-2">January</span>
        <span className="border rounded px-4 py-2">February</span>
        <span className="border rounded px-4 py-2">March</span>
        <span className="border rounded px-4 py-2">April</span>
        <span className="border rounded px-4 py-2">May</span>
        <span className="border rounded px-4 py-2">June</span>
        <span className="border rounded px-4 py-2">July</span>
        <span className="border rounded px-4 py-2">August</span>
        <span className="border rounded px-4 py-2">September</span>
        <span className="border rounded px-4 py-2">October</span>
        <span className="border rounded px-4 py-2">November</span>
        <span className="border rounded px-4 py-2">December</span>
      </div>
    </CScrollArea>
  )
}
