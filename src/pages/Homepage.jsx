import React from 'react'

import SectionOne from '../components/SectionOne'
import SectionTwo from '../components/SectionTwo'
import SectionThree from '../components/SectionThree'
import SectionFour from '../components/SectionFour'
import SectionFAQ from '../components/SectionFAQ'
import Footer from '../components/Footer'

export default function Homepage() {
  return (
    <>
    <div>
        <SectionOne />
        <SectionTwo/>
      <SectionThree/>
      <SectionFour/>
      <SectionFAQ/>
      <Footer/>

    </div>
    </>
  )
}
