import React, { useEffect, useState } from 'react';


function Fetchcountry() {
const[user,setuser] = useState(null);

const fetchApi = () => {
  fetch('https://ccapi.rapifuzz.in/api/v0.1/countries')
    .then((response) => {
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      return response.json();
    })
   .then((data) => {
  console.log('API Response:', data);
  setuser(data.data); // <-- fix depends on actual API shape
    })
    .catch((err) => {
      console.error('Error fetching countries:', err); // ✅ shows actual error in console
    });
 };



//    if (!user) {
//     return <p>Loading...</p>;
//   }

   return (
    <div>
      <h2>Countries</h2>
      <label htmlFor="country">Country</label>
      <select className="form-control" id="country" name="country" onClick={fetchApi} required>
        {/* Only map if user data is available */}
        {user &&
          user.map((country, index) => (
            <option key={index} value={country.country}>
              {country.country}
            </option>
          ))}
      </select>
    </div>
  );
}

export default Fetchcountry;