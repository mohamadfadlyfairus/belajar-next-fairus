import Link from "next/link"
import Image from "next/image"
import ThemeSwitcher from "./ThemeSwitcher"

function Header() {
  return (
    
     <header className="header">
          <nav>
            <div className="logo"><Link href="/"><Image src="https://images-cdn.openxcell.com/wp-content/uploads/2024/07/24154156/dango-inner-2.webp" width={30} height={30} alt="Logo Next JS"/></Link></div>

              <div className="nav-links">
           <Link href="/">HOME</Link>
            <Link href="posts">POSTS</Link>
           <Link href="/about">ABOUT</Link>
          </div>
              <ThemeSwitcher/>
          </nav>
        
        </header>
  )
}

export default Header