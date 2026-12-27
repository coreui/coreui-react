import React from 'react'
import { CScrollArea } from '@coreui/react-scroll-area'
import '@coreui/scroll-area/styles.css'

export const ScrollAreaTableExample = () => {
  return (
    <CScrollArea
      ariaLabel="Monthly sales"
      className="border rounded"
      visibility="auto"
      orientation="both"
      style={{ height: '10rem' }}
    >
      <table className="table mb-0" style={{ minWidth: '62rem' }}>
        <thead>
          <tr>
            <th>Month</th>
            <th>Berlin</th>
            <th>London</th>
            <th>Paris</th>
            <th>Warsaw</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">January</th>
            <td>120</td>
            <td>65</td>
            <td>54</td>
            <td>50</td>
          </tr>
          <tr>
            <th scope="row">February</th>
            <td>137</td>
            <td>72</td>
            <td>87</td>
            <td>65</td>
          </tr>
          <tr>
            <th scope="row">March</th>
            <td>154</td>
            <td>79</td>
            <td>120</td>
            <td>80</td>
          </tr>
          <tr>
            <th scope="row">April</th>
            <td>171</td>
            <td>86</td>
            <td>153</td>
            <td>95</td>
          </tr>
          <tr>
            <th scope="row">May</th>
            <td>188</td>
            <td>93</td>
            <td>186</td>
            <td>110</td>
          </tr>
          <tr>
            <th scope="row">June</th>
            <td>205</td>
            <td>100</td>
            <td>219</td>
            <td>125</td>
          </tr>
        </tbody>
      </table>
    </CScrollArea>
  )
}
