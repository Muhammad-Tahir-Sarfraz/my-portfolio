import './Home.css'
import heroImg from '../assets/hero-section.jpg'
import triofy from '../assets/triofy-fashion.mp4'
import './About'



export default function Home() {
  return (
    <>
    <div className='homeherosection'>


      <div className='hmhrcontainer1'>
       <p className='textbtn'>WEB  DEVELOPER</p>

       <h1 className='hmhrtitle'>Your Business Deserves <br/>A Website That Works</h1>

       <p className='hmhrpargraph'>
        I’m Muhammad Tahir Sarfraz — Web Developer from Lahore.<br/><br/>

        I build clean, fast, and professional websites for businesses, portfolios, and online stores.
        Using WordPress, Elementor, HTML, CSS, basic JavaScript, and React I create modern, mobile-friendly,
        and SEO-ready websites that not only look premium but also help your business grow,
        build trust, and convert visitors into customers.<br/><br/>

        From business websites to portfolios and complete e-commerce stores, 
        my focus is simple — beautiful design, smooth performance, and a website 
        that truly works for you.
       </p>
       <a href="https://wa.me/923260776745" target="_blank"rel="noopener noreferrer" className="hire-btn">Hire Me</a>

       <div className='service'>
        <div className='srvcbox'><h1 className='srvcboxtlt' >5+</h1><p className='srvcboxdes'>Practice Projects</p></div>   
        <div className='srvcbox'><h1 className='srvcboxtlt' >100%</h1><p className='srvcboxdes'>Commitment</p></div>
        <div><h1 className='srvcboxtlt' >24 Hours</h1><p className='srvcboxdes'>Reply Within</p></div>        
       </div>

      </div>


      <div className='hmhrcontainer2'>
        <img src={heroImg} className='heroimg'/>
        <p style={{textAlign:'center',fontSize:'14px', marginTop:'15px'}}>MUHAMMAD TAHIR SARFRAZ</p>
      </div>

    </div>

{/* 
  ---------------------------------------------------------------------------------------------------------------------------------
  ---------------------------------------------------section 2 for portfolio secrion -------------------------------------------------------
  --------------------------------------------------------------------------------------------------------------------------------- */}
  
  <div className='hmsecttion2'>
   <h1 className='hmprojecttlt'>My Projects</h1> 
  <p className='hmprojectdes'> Real work. Real results. Every website below is built to look
   beautiful and work perfectly for your business. These are not <br/>
   just designs — they are fast, responsive websites built to help real businesses
    grow online.</p>

   <a href="/portfolio" className='hmprojectbtn'>View All Projects &nbsp; <i class="fa-solid fa-arrow-right"></i></a>

   <div className='projectbox'>
  
    <div className='viewproject'>
    <video  className='projectdemovideo' autoPlay loop muted playsInline width="100%">
         <source src={triofy} type="video/mp4"/>
    </video>
      <h1 className='projecttlt'>Triofy Fashion</h1>
      <p className='projectdes'>My E-commerce Website Project</p>
      <button className='projectbtn'>View Project</button>
    </div>

    
    <div className='viewproject'>
    <video className='projectdemovideo' autoPlay loop muted playsInline width="100%">
         <source src={triofy} type="video/mp4" />
    </video>
      <h1 className='projecttlt'>Triofy Fashion</h1>
      <p className='projectdes'>My E-commerce Website Project</p>
      <button className='projectbtn'>View Project</button>
    </div>

    
    <div className='viewproject'>
    <video className='projectdemovideo' autoPlay loop muted playsInline width="100%">
         <source src={triofy} type="video/mp4" />
    </video>
      <h1 className='projecttlt'>Triofy Fashion</h1>
      <p className='projectdes'>My E-commerce Website Project</p>
      <button className='projectbtn'>View Project</button>
    </div>

    
   </div>
   
  </div>
  
   
   {/* 
  ---------------------------------------------------------------------------------------------------------------------------------
  ---------------------------------------------------section 3 for about section-------------------------------------------------------
  --------------------------------------------------------------------------------------------------------------------------------- */}
  
  <div className='hmabout'>
      <div className='hmabouttheory'>
        <p className='textabout'>ABOUT ME</p>
        <h1 className='hmabouttlt'>A Little<br/>
            About Me</h1>
            <p className='hmaboutdes'>I’m Tahir Sarfraz — a WordPress developer who helps small
               businesses look credible online. I focus on clean layouts, 
               fast loading and pages that are easy for clients to update</p>
               <p className='hmaboutlist'><i class="fa-solid fa-circle-check"></i> &nbsp; Based in Lahore</p>
               <p className='hmaboutlist'><i class="fa-solid fa-circle-check"></i> &nbsp; Available for Freelance</p>
               <p className='hmaboutlist'><i class="fa-solid fa-circle-check"></i> &nbsp; Reply in 24h</p>
               <a href="/About" className='hmaboutbtn'>MORE ABOUTE ME</a>
      </div>


           
    <div className="skillbox">

       <h2>MY SKILLS</h2>

         <p className='progresslabel'>WordPress</p>
           <div className="progress">
             <div style={{width: "90%"}}></div>
           </div>

         <p className='progresslabel'>Elementor</p>
            <div className="progress">
               <div style={{width: "90%"}}></div>
            </div>

         <p className='progresslabel'>WooCommerce</p>
            <div className="progress">
              <div style={{width: "75%"}}></div>
            </div>

         <p className='progresslabel'>HTML / CSS</p>
           <div className="progress">
             <div style={{width: "80%"}}></div>
           </div>

         <p className='progresslabel'>JavaScript</p>
           <div className="progress">
             <div style={{width: "65%"}}></div>
           </div>
    
          <p className='progresslabel'>React</p>
            <div className="progress">
              <div style={{width: "60%"}}></div>
           </div>
</div>
 


  


  </div>
   
   </>
  )
}
