import React, { useEffect } from 'react';

// Assuming cart and itemNames are passed as props from your main App or Cart state
function PersonDetail({ cart = [], itemNames = {} }) {
  
  // This useEffect runs when the component loads or when data changes
  useEffect(() => {
    // 1. Create the array using your logic
    const charity_persons = cart.flatMap(item =>
      (itemNames[item.id] || []).map(person => ({
        item_id: item.id,          
        name: person.name,
        mobile: person.mobile,
        fatherName: person.fatherName,
        motherName: person.motherName,
      }))
    );

    // 2. Show in console
    console.log("Charity Persons Array:", charity_persons);
    console.log("dccccccccccccccccccc==================");
  }, [cart, itemNames]); // Dependency array ensures it updates if the cart changes

  return (
    <div style={{ padding: '20px' }}>
      <h2>Person Detail Page</h2>
      <p>Check the browser console (F12) to see the charity persons array.</p>
    </div>
  );
}

export default PersonDetail;