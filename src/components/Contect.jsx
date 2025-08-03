import React from "react";
import "../styles/Contect.css"
import "../styles/Navbar.css"
import "../styles/Footer.css"

const Contect = () => {
  return (
    <div className="container">
      <p className="dash">
        Learning how to code is fun and useful. It helps you build websites,
        apps, and games. At first, it may feel difficult, but don't worry!
        Everyone starts as a beginner. The best way to improve is by practicing
        every day and asking questions. Never be afraid to ask for help. There
        are many friendly people and resources to guide you. Keep learning step
        by step, and you will become a great coder.
      </p>



   <form>
  <label for="name" className="AllLabel">Name:</label>
  <input type="text" id="name" placeholder="Enter Your Name" /> <br />

  <label for="email" className="AllLabel">Email:</label>
  <input type="email" id="email" placeholder="Enter Your Email" /> <br />

  <label for="subject" className="AllLabel">Subject:</label>
  <input type="text" id="subject" placeholder="Enter Subject" /> <br />

  <label  className="Message">Message:</label>
  <textarea id="" placeholder="Write your message here"></textarea> <br />
  

  <button type="submit">Submit</button>
</form>




    </div>
  );
};

export default Contect;
