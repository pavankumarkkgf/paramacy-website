import React from 'react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import Home from '@/app/home/page'
import Contact from '@/app/contact/page'
import Blogs from '@/app/blogs/page'
import SearchBar from '@/app/searchbar/page'
import Faqs from '@/components/Faqs'

const page = () => {
  return (
    <>
    <Navbar />
    <Home />
    <SearchBar /> 
    <Blogs />
    <Faqs />
    <Contact />
    <Footer />
    </>
  )
}

export default page
