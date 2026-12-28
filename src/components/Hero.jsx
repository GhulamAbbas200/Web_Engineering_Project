import { useRef, useEffect } from "react"   

const Hero = () => {
    const videoRef = useRef();

    useEffect(() => {
        if(videoRef.current) videoRef.current.playbackRate = 1;
    }, []);

  return (
    <section id="hero">
      <div>
        <h1>Macbook Pro</h1>
        <img src="/title.png" alt="Macbook Pro" />
        <video src="/videos/hero.mp4" autoPlay muted playsInline></video>
        <button>Buy</button>
        <p>From $1,599 or $133/mo. for 12 mo.*</p>
      </div>
    </section>
  )
}

export default Hero