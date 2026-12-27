import React from 'react'
import { CScrollArea } from '@coreui/react-scroll-area'
import '@coreui/scroll-area/styles.css'

export const ScrollAreaExample = () => {
  return (
    <CScrollArea
      ariaLabel="Project files"
      className="border rounded"
      orientation="vertical"
      visibility="auto"
      style={{ height: '12rem' }}
    >
      <ul className="list-group list-group-flush">
        <li className="list-group-item">Design brief.pdf</li>
        <li className="list-group-item">Cover photo.png</li>
        <li className="list-group-item">Budget.xlsx</li>
        <li className="list-group-item">Presentation.pptx</li>
        <li className="list-group-item">Meeting notes.docx</li>
        <li className="list-group-item">Interview.mp3</li>
        <li className="list-group-item">Brand assets.zip</li>
        <li className="list-group-item">Release notes.md</li>
      </ul>
    </CScrollArea>
  )
}
