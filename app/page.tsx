'use client'
import Bird from '@/components/Bird'
import React, { use, useEffect, useRef, useState } from 'react'
import { useGameStore } from './useGameStore'


const BASE_SPEED = 3
const BG_SPEED = 0.5
const SPACE_BETWEEN_PIPES = 150
const MIN_PIPE_HEIGHT = 50

const Game = () => {

  const groundRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);


  const polesRef = useRef<Array<{ id: number; x: number; tPoleH: number; bPoleH: number }>>([])

  const [isPlaying, setIsPlaying] = useState(false)
  const [, forceRender] = useState(0);
  const [gameOver, setGameOver] = useState(false);


  function isColliding(
    bird: { x: number; y: number; w: number; h: number },
    pipe: { x: number; y: number; w: number; h: number }
  ) {
    return (
      bird.x < pipe.x + pipe.w &&
      bird.x + bird.w > pipe.x &&
      bird.y < pipe.y + pipe.h &&
      bird.y + bird.h > pipe.y
    )
  }


  useEffect(() => {

    document.addEventListener("keydown", (e) => {
      if(e.key !== " ") return ;
      setIsPlaying(true)
    })

    let baseOffset = 0;
    let bgOffset = 0;

    function loop() {
      if (!groundRef.current || !bgRef.current) return;

      if (polesRef.current.length === 0 ||
        window.innerWidth - polesRef.current[polesRef.current.length - 1].x >= 300) {
        const PLAY_HEIGHT = window.innerHeight * 0.85;
        const bottomH = MIN_PIPE_HEIGHT + Math.random() * (PLAY_HEIGHT - SPACE_BETWEEN_PIPES - MIN_PIPE_HEIGHT);
        const topH = Math.max(MIN_PIPE_HEIGHT, PLAY_HEIGHT - bottomH) - SPACE_BETWEEN_PIPES;

        polesRef.current.push({
          id: Date.now(),
          x: window.innerWidth,
          bPoleH: bottomH,
          tPoleH: topH
        });
      }

      if (isPlaying && !gameOver) {
        polesRef.current = polesRef.current.map(p => ({ ...p, x: p.x - 3 }))
          .filter(p => p.x > -100);

        const bird = useGameStore.getState().birdPos;
        let collided = false;
        const pipeWidth = 40;

        polesRef.current.forEach(p => {
          const topPipe = { x: p.x, y: 0, w: pipeWidth, h: p.tPoleH };
          const bottomPipe = { x: p.x, y: window.innerHeight * 0.85 - p.bPoleH, w: pipeWidth, h: p.bPoleH };

          // if (isColliding(bird, topPipe) || isColliding(bird, bottomPipe)) collided = true;
        });

        // if (bird.y + bird.h >= window.innerHeight * 0.85) collided = true;

        // // if (collided) {
        // //   setIsPlaying(false);
        // //   setGameOver(true);

        // // }
      }

      // === Move background/base every frame ===
      bgOffset += BG_SPEED;
      baseOffset += BASE_SPEED;
      groundRef.current.style.backgroundPositionX = `-${baseOffset}px`;
      bgRef.current.style.backgroundPositionX = `-${bgOffset}px`;

      forceRender(v => v + 1);

      requestAnimationFrame(loop);
    }

    loop(); // start the loop
  }, [isPlaying]);

  useEffect(() => {
    if(!gameOver) {

    }
  })






  return (
    <div className='h-full w-full flex flex-col min-w-max'>
      <div ref={bgRef} className='absolute top-0 -z-10 h-[85%] w-full bg-[url("/assets/background-day.png")]'></div>
      <div ref={groundRef} className='absolute bottom-0 -z-10 h-[15%] w-full bg-auto  bg-repeat-x  bg-[url("/assets/base.png")]'> </div>
      <Bird />

      <div>
        {polesRef.current.map(pole => (
          <div key={pole.id}>

            {/**Bottom pipe */}

            <div className='w-10 bg-[url("/assets/pipe-body.png")] absolute bottom-[15%] z-20'
              style={{ right: `${window.innerWidth - pole.x}px`, height: `${pole.bPoleH}px` }}><img src="/assets/pipe-head.png" alt="" /></div>



            {/**Top pipe */}

            <div className='w-10 bg-[url("/assets/pipe-body.png")] absolute top-0 x-20'
              style={{ right: `${window.innerWidth - pole.x}px`, height: `${pole.tPoleH}px` }}><img src="/assets/pipe-head.png" alt="" className='absolute bottom-0 rotate-180 ' /></div>

          </div>

        ))}
      </div>


    </div>


  )

}

export default Game