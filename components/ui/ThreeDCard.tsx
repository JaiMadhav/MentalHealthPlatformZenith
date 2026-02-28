"use client"
import { cn } from "@/lib/utils"
import React, {
  createContext,
  useState,
  useContext,
} from "react"
import { motion } from "framer-motion"

const MouseEnterContext = createContext<
  [boolean, React.Dispatch<React.SetStateAction<boolean>>] | undefined
>(undefined)

export const CardContainer = ({
  children,
  className,
  containerClassName,
}: {
  children?: React.ReactNode
  className?: string
  containerClassName?: string
}) => {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center",
        containerClassName
      )}
    >
      <div className={cn("relative transition duration-200", className)}>
        <MouseEnterProvider>
          <div className="relative [transform-style:preserve-3d] [perspective:1000px] touch-none">
            {children}
          </div>
        </MouseEnterProvider>
      </div>
    </div>
  )
}

export const CardBody = ({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) => {
  return (
    <div
      className={cn(
        "w-full h-full min-h-[120px] [transform-style:preserve-3d] [&>*]:[transform-style:preserve-3d]",
        className
      )}
    >
      {children}
    </div>
  )
}

export const CardItem = ({
  as: Tag = "div",
  children,
  className,
  translateX = 0,
  translateY = 0,
  translateZ = 0,
  rotateX = 0,
  rotateY = 0,
  zIndex = 0,
  ...rest
}: {
  as?: React.ElementType
  children: React.ReactNode
  className?: string
  translateX?: number | string
  translateY?: number | string
  translateZ?: number | string
  rotateX?: number | string
  rotateY?: number | string
  zIndex?: number | string
}) => {
  const [isEntered, setIsEntered] = useContext(MouseEnterContext) || [false, () => {}]
  return (
    <Tag
      className={cn("w-fit transition duration-200 ease-linear", className)}
      style={{
        transform: isEntered
          ? `translateX(${translateX}px) translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
          : "translateX(0) translateY(0) translateZ(0) rotateX(0) rotateY(0)",
        zIndex,
      }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

// Create a provider to avoid prop drilling
const MouseEnterProvider = ({
  children,
  containerClassName,
}: {
  children: React.ReactNode
  containerClassName?: string
}) => {
  const [isEntered, setIsEntered] = useState(false)

  return (
    <MouseEnterContext.Provider value={[isEntered, setIsEntered]}>
      <div
        className={cn("relative", containerClassName)}
        onMouseEnter={() => setIsEntered(true)}
        onMouseLeave={() => setIsEntered(false)}
        onTouchStart={() => setIsEntered(true)}
        onTouchEnd={() => setIsEntered(false)}
      >
        {children}
      </div>
    </MouseEnterContext.Provider>
  )
}
