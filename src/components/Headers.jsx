import React from 'react'

const Headers = () => {
  return (
    <div style={{display:"flex",justifyContent:"space-between",borderBottom:"1px solid #ccc",padding:"10px",backgroundColor:"#f5f5f5"}}>
      <div style={{fontSize:"22px",fontWeight:"bold"}}>LOGO</div>
      <div style={{display:"flex",flexWrap:'wrap',gap:"20px",justifyContent:"center"}}>
        <div>Home</div>
        <div>Login</div>
        <div>Signup</div>
      </div>
    </div>
  )
}

export default Headers
