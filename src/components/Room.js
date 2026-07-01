
import {Link} from 'react-router-dom'
import {BsArrowsFullscreen,BsPeople} from 'react-icons/bs'

const Room = ({room}) => {
//destructure room 
const {id, name, image, size, maxPerson,description, price}=room;


  return (
    <div className='bg-white  shadow-2xl min-h-[500px] group'>
   
    {/* imaginile */}
    <div className='overflow-hidden'>
      <img 
      className='group-hover:scale-110 transition-all duration-300 w-full '
       src={image} alt='ceva' 
       />
    </div>
      
      {/* detaliile */}

    <div className='bg-white shadow-lg max-w-[300px] mx-auto h-[60px]
    -translate-y-1/2 flex justify-center items-center uppercase font-tertiary tracking-[1px]
    fon-semibold text-base
    '>
      <div  className='flex justify-between w-[80%]'>
        {/* size */}
      <div className='flex items-center gap-x-2'>
      <div className='text-accent'>
        <BsArrowsFullscreen className='text-[15px]'/>
      </div>
      <div className='flex gap-x-1'>
      <div>Size :</div>
      <div>{size}m2</div>
      </div>
      </div>


{/* room Capacity */}

<div className='flex items-center gap-x-2'>
      <div className='text-accent'>
        <BsPeople className='text-[18px]'/>
      </div>
      <div className='flex gap-x-1'>
      <div>Max People :</div>
      <div>{maxPerson} </div>
      </div>
      </div>


      </div>
    </div>
    {/* numele */}
<div className='text-center'>
  <Link to={`/room/${id}`}>
    <h3 className='h3'>{name}</h3>
  </Link>
  <p className='max-w-[300px] mx-auto mb-3 lg:mb-8'>{description.slice(0,72)}</p>
</div>

{/* butonul */}
<Link  to={`/room/${id}`} className='btn btn-secondary btn-sm max-w-[240px] mx-auto'>
   incepand cu {price} $
</Link>
    </div>
  )
}
export default Room