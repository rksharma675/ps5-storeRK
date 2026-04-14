import React, { useState } from 'react'

const ERROR_IMG_SRC =
  'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&q=80&w=800'

export function ImageWithFallback(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [didError, setDidError] = useState(false)

  const handleError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setDidError(true)
    props.onError?.(event)
  }

  const { src, alt, style, className, ...rest } = props

  const resolvedLoading = props.loading || "lazy";

  return didError ? (
    <div
      className={`inline-block bg-gray-100 text-center align-middle ${className ?? ''}`}
      style={style}
    >
      <div className="flex items-center justify-center w-full h-full">
        <img src={ERROR_IMG_SRC} alt="Gaming controller placeholder" loading={resolvedLoading} {...rest} data-original-url={src} />
      </div>
    </div>
  ) : (
    <img src={src} alt={alt} className={className} style={style} loading={resolvedLoading} {...rest} onError={handleError} />
  )
}
