import { IoMdSend } from "react-icons/io";

const Contact = () => {

  const handleSubmit =(formData)=>{
      const formInputdata = Object.fromEntries(formData.entries())
      console.log(formInputdata)
  }
  return (
    <main className='section-contact'>
      <h2 className="container-title">
        Contact Us
      </h2>

      <div className="contact-wrapper container">

      <form action={handleSubmit}>
        <input className='form-control' type="text" name="username" id="" required autoComplete='off' placeholder='username'/>
        <input className='form-control' type="email" name="email" id="" required autoComplete='off' placeholder='email'/>
        <textarea className='form-control' rows='10' name="message" id="" placeholder='Enter your feed' autoComplete='off' required></textarea>

        <button type='submit' className="cbtn">Send <IoMdSend /></button>
      </form>
      </div>
    </main>
  )
}

export default Contact
