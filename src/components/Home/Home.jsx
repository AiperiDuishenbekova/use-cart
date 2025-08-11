import React from 'react'
import { ItemCard } from '../ItemCard/ItemCard';
import { data } from '../../data';

export  const Home = () => {
    console.log(data.productName);
  return (
    <>
      <h1 className='text-center mt-3'>All products</h1>
      <section className='py-4 container'>
        <div style={main}>
            {
                data.productName.map((item, id)=> {
                    return <ItemCard
                     key={id}
                     id={item.id}
                     img={item.img} 
                     title={item.title} 
                     desc={item.desc} 
                     price={item.price} 
                    />
                })
            }

       
        </div>
        
            
      </section>
      <ItemCard/>
    </>
  )
}
const main = {
    display: "flex",
    justifyContent: "space-around"

}

