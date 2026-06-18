import React from 'react'
import './style/navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar">
        <div className="name">
            <span>Riddhima Singh</span>
        </div>

        <div className="nav-links">
            <ul className ="flex gap-8 text-sm">
                <li><button>Home</button></li>
                <li><button>About</button></li>
                <li><button>Projects</button></li>
                <li><button>Skills</button></li>
                <li><button>Experience</button></li>
                <li><button>Contact</button></li>
            </ul>
        </div>

        <div className="nav-right">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="status-text">Open to collaborations</span>
        </div>
    </nav>
  )
}

export default Navbar