import tilt from './assets/tiltbg2.jpg';



  return (
  
  
        <div
          className="absolute inset-0 -z-10 rounded-xl"
          style={{
                backgroundImage: `url(${tilt})`,
            backgroundSize: 'cover',
            backgroundPosition: '10px -80px'
          }}
        />
      </div>
)
export default TiltEffect;


