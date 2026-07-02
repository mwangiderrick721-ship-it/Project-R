import { BikeIcon } from "lucide-react"
import { Link } from "react-router-dom"
import { footerData } from "../../assets/assets"

const Footer = () => {
  return (
    <footer className="bg-app-green text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* top */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/*brand*/}
          <div>
            <Link to='/' className="flex items-center gap-2 mb-4">
              <BikeIcon className="h-6 w-6 text-white"/>
              <span className="text-xl font-semibold">
                {footerData.brand.name}
              </span>
            </Link>
             <p className="text-sm text-white/70 mb-4">
            {footerData.brand.description}
          </p>
          <div className="flex gap-3">
            {footerData.brand.socials.map((social, i) => {
              const Icon = social.icon
              return (
                <a
                  key={i}
                  href={social.link}
                  className="h-9 w-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20"
                >
                  <Icon className="h-4 w-4" />
                </a>
              )
            })}
          </div>
          </div>
          {/*Dynamic Sections*/}
          {footerData.sections.map((Section, i)=>(
            <div key={i}>
                <h3 className="text-sm font-semibold uppercase mb-4">
                    {Section.title}</h3>
                <ul className="space-y-3">
                    {Section.links.map((link, j) => (
                        <li key={j}>
                            {link.to ? ( <Link to={link.to} className="text-sm text-white/70 hover:text-white">
                                {link.label}
                            </Link>):(
                                <a href={link.href} className="text-sm text-white/70 hover:text-white">
                                    {link.label}
                                </a>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
          ))}
          {/*Contact*/}
          <div >
            <h3 className="text-sm font-semibold uppercase mb-4">Contact Us
                <ul className="space-y-3"> 
                    {footerData.contact.map((items, i)=>{
                        const Icon = items.icon;
                        return (
                            <li key={i} className="flex gap-3 text-sm
                            text-white/70">
                                <Icon className="size-4 text-white"/> {items.text}
                            </li>
                        )
                    })}

                </ul>
            </h3>
          </div>
         
        </div>
        {/* bottom */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col
        sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-white/50">{footerData.bottom.copyright}</p>

            <div className="flex gap-4">
                {footerData.bottom.links.map((link, i)=>(
                    <a key={i} href={link.href} className="text-xs text-white/50 hover:text-white/70">{link.label}</a>
                ))}

            </div>
        </div>
      </div>

    </footer>
  )
}

export default Footer