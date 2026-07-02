
import AppPromoBanner from "../components/home/AppPromoBanner"
import Features from "../components/home/Features"
import Hero from "../components/home/Hero"
import HomeCategories from "../components/home/HomeCategories"
import NewsLetter from "../components/home/NewsLetter"
import PopularProducts from "../components/home/PopularProducts"



const home = () => {
  return (
    <div >
     
      <Hero />
      <Features />
      <HomeCategories />
      <PopularProducts />
      <AppPromoBanner />
      <NewsLetter />
       
     
       </div>
  )
}

export default home