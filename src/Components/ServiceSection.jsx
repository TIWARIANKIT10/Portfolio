import React from 'react'
import ServiceCart from './ServiceCart';

const services = [
  { number: 1, title: 'Web Design', description: 'Web development is the process of building, programming...', color: '#DF9808' },
  { number: 2, title: 'Graphics Design', description: 'Web development is the process of building, programming...', color: '#B415FF' },
  { number: 3, title: 'Social Media', description: 'Web development is the process of building, programming...', color: '#00BFFF' },
  { number: 4, title: 'App Design', description: 'Web development is the process of building, programming...', color: '#FF1493' },
  { number: 5, title: 'Digital Marketing', description: 'Web development is the process of building, programming...', color: '#32CD32' },
  { number: 6, title: 'Content Writing', description: 'Web development is the process of building, programming...', color: '#FFA500' },
];

const ServiceSection = () => {
    
  return (
    <div id='service' className='py-12 px-36'>
        <h1 className='text-white text-4xl font-bold text-center mb-10'>My Services</h1>

        <div className='grid grid-cols- sm:grid-cols-2  lg:grid-cols-3 gap-8   '>
   {services.map((service) => (
          <ServiceCart
            key={service.number}
            number={service.number}
            title={service.title}
            description={service.description}
            color={service.color}
          />
        ))}

        </div>

    </div>
  )
}

export default ServiceSection