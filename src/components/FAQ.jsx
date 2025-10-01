import React from "react";

const faqList = [
  { q:"Is this platform free?", a:"Yes! You can access all recipes for free." },
  { q:"Can I save my favorite recipes?", a:"Yes, just click the heart icon on any recipe." },
  { q:"Can I submit my own recipe?", a:"Currently only admins can add recipes." }
];

const FAQ = () => {
  const toggle = (e) => {
    const item = e.currentTarget;
    item.classList.toggle("active");
  };

  return (
    <section id="faq" className="faq reveal fade-up">
      <h2>FAQ</h2>
      {faqList.map((f,i)=>(
        <div key={i} className="faq-item" onClick={toggle}>
          <h3>{f.q} <span>+</span></h3>
          <p>{f.a}</p>
        </div>
      ))}
    </section>
  );
};

export default FAQ;
