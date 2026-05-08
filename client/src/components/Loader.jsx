import React from 'react'

export default function Loader({ small }){
  return (
    <div className={small ? 'loader small' : 'loader'} aria-hidden="true"></div>
  )
}
