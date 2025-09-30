import React from 'react'
import Header from '../Components/Header'
import Herocard from '../Components/Herocard'
import Aboutcard from '../Components/Aboutcard'
import Footer from '../Components/Footer'
import Homesellercard from '../Components/Homesellercard'

const Homepage = () => {
    return (
        <>
            <Header />
            <Herocard />
            <Homesellercard />
            <Aboutcard />
            <Footer />
        </>
    )
}

export default Homepage
