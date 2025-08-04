import React, { useState } from 'react'
import Card from './Card.jsx'
import CardCreator from './CardCreater.jsx'


export default function App() {
  const [cards, setCards] = useState([]);

  const addCard = (cardData) => {
    setCards((prev) => [...prev, cardData]);
  };

  const deleteCard = (indexToDelete) => {
    setCards((prev) => prev.filter((_, i) => i !== indexToDelete));
  };

  return (
    <div>
      <h1>Create a Profile Card</h1>
      <CardCreator onSubmit={addCard} />

      <h2 className='created-profiles'>Created Profiles</h2>
      <div className='cards'>
        {cards.map((card, index) => (
          <Card
            key={index}
            name={card.name}
            job ={card.job}
            description={card.description}
            img={card.img || ""}
            onDelete={() => deleteCard(index)}
          />
        ))}
      </div>
    </div>
  );
}