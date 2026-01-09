import React from 'react'

const Contact = () => {
  const handleFormSubmit = (e) =>{
    e.preventDefault();
   
    const formData = new FormData(e.target);
    const formInputdata = Object.fromEntries(formData.entries());
    console.log(formInputdata);
  }
  return (
    <>
      <section className="section-contact">
        <h2 className="container-title">Contact-us</h2>
        <div className="contact-wrapper container">
          <form onSubmit={handleFormSubmit}>
            <input
              className="form-control"
              type="text"
              required autoComplete="on"
              placeholder="enter your name"
              name="username"></input>
            <input
              className="form-control"
              type="email"
              required autoComplete="on"
              placeholder="enter your email"
              name="useremail"></input>

            <textarea
              className="form-control"
              rows="10"
              required autoComplete="on"
              placeholder="enter your message"
              name="usermessage"
            ></textarea>
            <button type="submit" value="send" >
              Send

            </button>
          </form>
        </div>
      </section>

    </>
  )
}

export default Contact
