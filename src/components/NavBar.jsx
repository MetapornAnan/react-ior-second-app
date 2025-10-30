import React from 'react'
import { Link } from 'react-router-dom'

export default function NavBar() {
  return (
    <div style={{
        display:"flex", justifyContent:"center",
        gap:"20px", padding:"20px",
        backgroundColor:"lightblue",
    }}>
        <Link to='/'>Home</Link>
        <Link to='/metaporn/pageb'>PageB</Link>
        <Link to='/pagec'>PageC</Link>
    </div>
  )
}
