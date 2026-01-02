import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useParams } from "react-router";
import FavButton from "../componets/FavButton";
import { FavoritesContextProvider } from "../context/FavoritesContext";

gsap.registerPlugin(ScrollTrigger);

export default function Card({ products }) {
  const { id } = useParams(); // يجيب الـ id من الرابط
  const product = products.find((p) => p.id.toString() === id);

  if (!product) {
    return <h3>المنتج غير موجود</h3>;
  }

  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });

      gsap.from(el.querySelectorAll("h1, h4, p, .d-flex"), {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          toggleActions: "play none none reverse"
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <FavoritesContextProvider>

    <div className="row m-1" ref={containerRef}>
      {/* القسم الأيسر (الصورة) */}
      <div className="col-6 d-flex justify-content-center">
        <img src={product.image} alt={product.name} className="card-imgs" />
      </div>

      {/* القسم الأيمن (النص) */}
      <div className="col-6">
        <h1>{product.name}</h1>
        <h4>{product.price}$</h4>
        <p>سلسله ستانلس ستيل من تصنيع فلوكه متوفره بسمك 1.5 مللي</p>
        <div className="d-flex flex-wrap gap-3">
         <FavButton/>
          <button className="green">اشتري الان</button>
        </div>
      </div>
    </div>
     </FavoritesContextProvider>

  );
}

