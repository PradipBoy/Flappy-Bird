'use client'
import { Vend_Sans } from 'next/font/google'
import React, { useEffect, useRef, useState } from 'react'
import { useGameStore } from '@/app/useGameStore'

const BIRD_STARTING_ANGLE = -45
const BIRD_ENDING_ANGLE = 90
const JUMP_IMPULSE = 8.5


const Bird = () => {

  const [angle, setAngle] = useState(0)
  const ACC_DUE_TO_GRAVITY = 0.4
  const [isPlaying, setIsPlaying] = useState(false)
  const [pos, setPos] = useState(0)

  const birdPos = useGameStore(s => s.birdPos)

  const velocityRef = useRef(0)
  const birdRef = useRef<HTMLDivElement | null>(null);
  const setBirdPos = useGameStore(s => s.setBirdPos)

  
  useEffect(() => {
    if (!isPlaying) return;
  
    let animationFrameId: number;
  
    const loop = () => {
      velocityRef.current += ACC_DUE_TO_GRAVITY;
  
      setPos(prev => {
        let newPos = prev + velocityRef.current;
  
        const TOP_LIMIT = -window.innerHeight / 2;
        const FLOOR = window.innerHeight / 2 * 0.85 - 24;
  
        if (newPos <= TOP_LIMIT) {
          velocityRef.current = 0;
          newPos = TOP_LIMIT;
        }
  
        if (newPos >= FLOOR) {
          velocityRef.current = 0;
          newPos = FLOOR;
        }
  
        return newPos;
      });
  
      animationFrameId = requestAnimationFrame(loop);
    };
  
    animationFrameId = requestAnimationFrame(loop);
  
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying]);

  useEffect(() => {
    setBirdPos({
      x: 100,
      y: pos,
      w: 34,
      h: 24,
    });
  }, [pos, setBirdPos]);
  

  useEffect(() => {
    document.addEventListener('keyup', (e) => {
      if (e.key !== " ") return;

      const flap = new Audio("/assets/wing.ogg")
      flap.play()
    })
  }, []);




  useEffect(() => {

    let timeout = setTimeout(() => { })

    async function birdRotating(e: KeyboardEvent, angleP: number) {
      if (angleP >= BIRD_ENDING_ANGLE) return;

      setAngle(angleP)

      timeout = setTimeout(() => {
        birdRotating(e, Math.min(angleP + 1, BIRD_ENDING_ANGLE))
      }, 100 / 155)
    }



    function keyDownFunc(e: KeyboardEvent) {
      if (e.key !== ' ') return;
      if (!isPlaying) setIsPlaying(true);
      clearTimeout(timeout)
      birdRotating(e, BIRD_STARTING_ANGLE)
      velocityRef.current = -JUMP_IMPULSE;
    }

    document.addEventListener('keydown', keyDownFunc)

    return () => {
      document.removeEventListener('keydown', keyDownFunc)
    }
  }, [])


  return (
    <div className='h-full w-full flex items-center pl-42 select-none'>
      <div style={{ transform: `translate(0, ${birdPos.y}px) rotate(${angle}deg)` }}

        className='w-[34] h-[24] bg-[url("/assets/yellowbird-0.png")] animate-wing-flap'></div>
    </div>

  )

}

export default Bird

