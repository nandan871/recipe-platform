import React, { useState, useEffect } from "react";

const testimonials = [
  "Amazing recipes! - Anna",
  "I love cooking thanks to this platform! - Rohan",
  "Easy to follow and delicious! - Mia"
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(()=>{
    const interval = setInterval(()=>setCurrent((prev)=> (prev+1)%testimonials.length), 4000);
    return ()=>clearInterval(interval);
  },[]);

  return (
    <section id="testimonials" className="testimonials reveal fade-up">
      <h2>What People Say</h2>
      <div className="slider">
        <p>{testimonials[current]}</p>
      </div>
    </section>
  );
};

export default Testimonials;
