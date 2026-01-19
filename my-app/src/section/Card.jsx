import React from "react";
import RepeatedCards from "../RepeateItems/RepeatedCards";
import Header from "../RepeateItems/Header";

export default function Card() {


  const cardData = [
    {id:1, title: "Hello", desc: "hello welcom to back" },
    {id:2, title: "category", desc: "this is a category" },
    {id:3, title: "about us", desc: "contact me" },
  ];


  return (
    <>
    <Header>Our Services</Header>
    <div className='cards'>
      {cardData.map((card) => {
           return <RepeatedCards

          title = {card.title}
          desc = {card.desc}

          />
      })}
      

  </div>
    </>
  );
}
