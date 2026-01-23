import React from 'react'

export const Title = ({title,description}) => {
  return (
    <div>
      <h1 className="text-4xl font-bold text-center">{title}</h1>
      <p className="text-lg text-center mt-2">{description}</p>
    </div>
  )
}

export default Title;