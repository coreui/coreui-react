import React from 'react'
import { CButton } from '@coreui/react'
import { CIcon } from '@coreui/icons-react/src/index'
import { cilCloudDownload, cilTrash, cilWarning } from '@coreui/icons'

export const IconAccessibilityExample = () => (
  <div className="d-flex flex-wrap align-items-center gap-3">
    <CButton color="primary">
      <CIcon icon={cilCloudDownload} className="me-2" />
      Download
    </CButton>
    <CIcon icon={cilWarning} size="xl" title="Warning" />
    <CButton color="danger">
      <CIcon icon={cilTrash} title="Delete" />
    </CButton>
  </div>
)
