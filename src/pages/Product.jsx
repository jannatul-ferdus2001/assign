import React, { useEffect, useState } from 'react'
import Container from '../Components/Container'
import ProductCard from '../Components/ProductCard'
import axios from 'axios'

const Product = () => {
  let [product, setProduct] = useState([])




  useEffect(() => {
   async function getData (){
  let data = await axios.get("https://dummyjson.com/products")
      setProduct(data.data.products);
  }
    getData();

  }, [])

  return (
    <section className='py-[100px]'>
      <Container>
        <div className="grid xl:grid-cols-4 gap-6 md:grid-cols-2">
          {product?.map((product) => <ProductCard key={product.id} id={product.id} title={product.title} productImg={product.thumbnail} rating={product.rating} price={product.price}

           product={product} />)}

        </div>
      </Container>
    </section>
  )
}

export default Product