// 1



// import React from "react";

// function Greeting() {
//   function getMessage() {
//     return "Hello, welcome to React!";
//   }

//   return <h1>{getMessage()}</h1>;
// }

// export default Greeting;







// 2.





// import React from "react";

// function ProductPrice() {
//   function calculateDiscount(price, discountPercent) {
//     return price - (price * discountPercent) / 100;
//   }

//   return <h3>Final Price: {calculateDiscount(450, 10)}</h3>;
// }

// export default ProductPrice;






// 3.





import React from "react";

function UserProfile() {
  function getUserInfo(name, age) {
    return `User ${name} is ${age} years old.`;
  }

  return <p>{getUserInfo("Akash", 22)}</p>;
}

export default UserProfile;
