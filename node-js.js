// console.log("Hello world");
const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');
    //   res.end('Hello World this is Rohan Das');
    res.end(`<!DOCTYPE html>
  <html lang="en">
  
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <meta http-equiv="X-UA-Compatible" content="ie=edge">
      <title>Best Online Food Delivery Service in India | MyOnlineMeal.com</title>
      <link rel="stylesheet" media="screen and (max-width: 1170px)" href="phone.css">
      <link href="https://fonts.googleapis.com/css?family=Baloo+Bhai|Bree+Serif&display=swap" rel="stylesheet">
      <style>
      /* CSS Reset */
    * {
        margin: 0;
        padding: 0;
    }

    html {
        scroll-behavior: smooth;
    }

    /* Navigation Bar */
    #navbar {
        display: flex;
        align-items: center;
        position: sticky;
        top: 0px;
    }

    #navbar::before {
        content: "";
        background-color: black;
        position: absolute;
        top: 0px;
        left: 0px;
        height: 100%;
        width: 100%;
        z-index: -1;
        opacity: 0.4;
    }

    /* Navigation Bar: Logo and Image */
    #logo {
        margin: 10px 34px;
    }

    #logo img {
        height: 59px;
        margin: 3px 6px;
    }


    /* Navigation Bar: List Styling */

    #navbar ul {
        display: flex;
        font-family: 'Baloo Bhai', cursive;
    }

    #navbar ul li {
        list-style: none;
        font-size: 1.3rem;
    }

    #navbar ul li a {
        color: white;
        display: block;
        padding: 3px 22px;
        border-radius: 20px;
        text-decoration: none;
    }

    #navbar ul li a:hover {
        color: black;
        background-color: white;

    }

    /* Home Section */
    #home {
        display: flex;
        flex-direction: column;
        padding: 3px 200px;
        height: 550px;
        justify-content: center;
        align-items: center;
    }

    #home::before {
        content: "";
        position: absolute;
        background: url('/back1.jpg') no-repeat center center/cover;
        height: 642px;
        top: 0px;
        left: 0px;
        width: 100%;
        z-index: -1;
        opacity: 0.89;
        animation: ani 0.5s ease-in 0s forwards ;
    }
    @keyframes ani{

        from{
            opacity: 0.89;
        }
        to{
            opacity: 0.80;
        }
    }

    #home h1 {
        color: white;
        text-align: center;
        font-family: 'Bree Serif', serif;
    }

    #home p {
        color: white;
        text-align: center;
        font-size: 1.5rem;
        font-family: 'Bree Serif', serif;
    }

    /* Services Section */
    #services {
        margin: 34px;
        display: flex;
    }

    #services-container .h-primary {

        color: #404f40;
        text-shadow: 4px 4px 10px #a2c8a2;
    }

    #services .h-secondary {

        color: #3c4743;
        text-shadow: 4px 4px 5px #b5d4c9;
    }

    #services .box {
        border: 2px solid brown;
        padding: 34px;
        margin: 2px 55px;
        border-radius: 28px;
        background: #f2f2f2;
        margin-bottom: 20px;
    }

    #services .box img {
        height: 160px;
        margin: auto;
        display: block;
        transition: all 0.2s ease-in;
    }
    #services .box img:hover {
        scale: 1.5;
        rotate: 360deg;
        cursor: pointer;
    }

    #services .box p {
        font-family: 'Bree Serif', serif;

    }

    /* Clients Section */
    #client-section {
        position: relative;
        color: rgb(147 127 105);
        text-shadow: 5px 5px 8px rgb(216, 187, 155);
        z-index: -1;
    }

    #client-section::before {
        content: "";
        position: absolute;
        background: url('back2.jpg');
        width: 100%;
        height: 100%;
        z-index: -1;
        opacity: 0.3;
    }

    #clients {
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .client-item {
        padding: 34px;
    }

    #clients img {
        height: 124px;
        transition: all 0.1s ease-in;
    }

    #clients img:hover {
        scale: 1.2;
        cursor: pointer;
    }

    /* Contact Section */
    #contact {
        position: relative;
        margin-top: 5px;
    }

    #contact::before {
        content: "";
        position: absolute;
        width: 100%;
        height: 107%;
        z-index: -1;
        opacity: 0.7;
        background: url('back3.webp') no-repeat center center/cover;

    }

    #contact .h-primary {
        color: rgb(206 206 255);
        text-shadow: 2px 2px 5px rgb(195, 195, 219);
    }

    #contact-box {
        display: flex;
        justify-content: center;
        align-items: center;
        padding-bottom: 34px;
    }

    #contact-box input,
    #contact-box textarea {
        width: 100%;
        padding: 0.5rem;
        border-radius: 9px;
        font-size: 1.1rem;
    }

    #contact-box form {
        width: 40%;
    }

    #contact-box label {
        font-size: 1.6rem;
        font-family: 'Bree Serif', serif;
        color: #d0cee6;
        text-shadow: 1px 1px 2px #fefeff;
    }

    /* footer section */
    footer {
        background: black;
        color: white;
        padding: 9px 20px;
    }

    /* Utility Classes */
    .h-primary {
        font-family: 'Bree Serif', serif;
        font-size: 3.8rem;
        padding: 12px;
    }

    .h-secondary {
        font-family: 'Bree Serif', serif;
        font-size: 2.3rem;
        padding: 12px;
    }

    .btn {
        padding: 6px 20px;
        border: 2px solid white;
        background-color: brown;
        color: white;
        margin: 17px;
        font-size: 1.5rem;
        border-radius: 10px;
        cursor: pointer;
    }

    .center {
        text-align: center;
    } 
    </style>
  </head>
  
  <body>
      <nav id="navbar">
          <div id="logo">
              <img src="logo.jpeg" alt="MyOnlineMeal.com">
          </div>
          <ul>
              <li class="item"><a href="#home">Home</a></li>
              <li class="item"><a href="#services-container">Services</a></li>
              <li class="item"><a href="#client-section">Our Clients</a></li>
              <li class="item"><a href="#contact">Contact Us</a></li>
          </ul>
      </nav>
  
      <section id="home">
          <h1 class="h-primary">Welcome to MyOnlineMeal</h1>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Perferendis dolorum numquam minus. </p>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. </p>
          <button class="btn">Order Now</button>
      </section>
  
      <section id="services-container">
          <h1 class="h-primary center">Our Services</h1>
          <div id="services">
              <div class="box">
                  <img src="img1.png" class="itm" alt="">
                  <h2 class="h-secondary center">Food Catering</h2>
                  <p class="center">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quidem, culpa suscipit error
                      Lorem ipsum dolor sit, amet consectetur adipisicing elit. Et qui, repudiandae similique nam, recusandae quidem ab asperiores ex, aut fugit labore veritatis facere?
                      sint delectus ab dolorum nam. Debitis facere, incidunt voluptates eos, mollitia voluptatem iste sunt
                      voluptas beatae facilis labore, omnis sint quae eum.</p>
              </div>
              <div class="box">
                  <img src="img2.png" class="itm" alt="">
                  <h2 class="h-secondary center">Bulk Ordering</h2>
                  <p class="center">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quidem, culpa suscipit error
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde laudantium a incidunt animi ad, ab dignissimos vero? Unde numquam odit repudiandae perferendis nisi.
  
                      sint delectus ab dolorum nam. Debitis facere, incidunt voluptates eos, mollitia voluptatem iste sunt
                      voluptas beatae facilis labore, omnis sint quae eum.</p>
              </div>
              <div class="box">
                  <img src="img3.png" class="itm" alt="">
                  <h2 class="h-secondary center">Food Ordering</h2>
                  <p class="center">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quidem, culpa suscipit error
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus provident fugiat aliquam minima at explicabo. Earum eveniet quaerat, sunt molestias nesciunt quas! Quis.
                      sint delectus ab dolorum nam. Debitis facere, incidunt voluptates eos, mollitia voluptatem iste sunt
                      voluptas beatae facilis labore, omnis sint quae eum.</p>
              </div>
          </div>
      </section>
      <hr>
      <section id="client-section">
          <h1 class="h-primary center">Our Clients</h1>
          <div id="clients">
              <div class="client-item">
                  <img src="apple.png" alt="Our Client">
              </div>
              <div class="client-item">
                  <img src="hp.png" alt="Our Client">
              </div>
            
              <div class="client-item">
                  <img src="microsoft.png" alt="Our Client">
              </div>
              <div class="client-item">
                  <img src="youtube (2).png" alt="Our Client">
              </div>
          </div>
  
      </section>
      <hr>
      <section id="contact">
          <h1 class="h-primary center">Contact Us</h1>
          <div id="contact-box">
              <form action="">
                  <div class="form-group">
                      <label for="name">Name: </label>
                      <input type="text" name="name" id="name" placeholder="Enter your name">
                  </div>
                  <div class="form-group">
                      <label for="email">Email: </label>
                      <input type="email" name="name" id="email" placeholder="Enter your email">
                  </div>
                  <div class="form-group">
                      <label for="phone">Phone Number: </label>
                      <input type="phone" name="name" id="phone" placeholder="Enter your phone">
                  </div>
                  <div class="form-group">
                      <label for="message">Message: </label>
                      <textarea name="message" id="message" cols="30" rows="5"></textarea>
                  </div>
              </form>
          </div>
      </section>
  
      <footer>
          <div class="center">
              Copyright &copy; www.myOnlineMeal.com. All rights reserved!
          </div>
      </footer>
  </body>
  
  </html>`);
});

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});

