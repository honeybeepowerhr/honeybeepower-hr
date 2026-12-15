'use client'

import dynamic from 'next/dynamic'

export const HoneyParticlesLoader = dynamic(() => import('./HoneyParticles'), { ssr: false })
