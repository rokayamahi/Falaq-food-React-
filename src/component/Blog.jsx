import React from 'react'

const Blog = () => {
  return (
    <>
    <section id="blog">
        <div class="container">
            <div class="title">
                <h2>নতুন ব্লগ পড়ুন</h2>
            </div>
            <div class="blog_wrapper">
                <div class="blog_card">
                <div class="blog_card_img">
                    <img src="./images/shona-pata.webp" 
                    alt="shona-pata" />
                    <div class="blog_date">15 JUL</div>
                    <h4>GENERAL, HELTH TIPS</h4>
                </div>
                <h3>সোনাপাতা গুড়ার ৭টি আশ্চর্যজনক স্বাস্থ্য উপকারিতা</h3>
                <h6>Posted by <img src="./images/fav-icon.png" alt="fav-icon" />
                <span>seo manager</span>
                <i class="fa-solid fa-share-nodes"></i>
                <div class="message_icon">
                    <i class="fa-solid fa-message"></i>
                    <span>0</span>
                </div></h6>
                <p>আজকের ব্যস্ত জীবনযাত্রা, অনিয়ন্ত্রিত খাদ্যাভ্যাস এবং মানসিক চাপের কারণে আমাদের</p>
                <button>CONTINUE READING</button>
                </div>
                <div class="blog_card">
                <div class="blog_card_img">
                    <img src="./images/powder.png" 
                    alt="powder" />
                    <div class="blog_date">15 JUL</div>
                    <h4>GENERAL, HELTH TIPS</h4>
                </div>
                <h3>সোনাপাতা গুড়ার ৭টি আশ্চর্যজনক স্বাস্থ্য উপকারিতা</h3>
                <h6>Posted by <img src="./images/fav-icon.png" alt="fav-icon" />
                <span>seo manager</span>
                <i class="fa-solid fa-share-nodes"></i>
                <div class="message_icon">
                    <i class="fa-solid fa-message"></i>
                    <span>0</span>
                </div></h6>
                <p>আজকের ব্যস্ত জীবনযাত্রা, অনিয়ন্ত্রিত খাদ্যাভ্যাস এবং মানসিক চাপের কারণে আমাদের</p>
                <button>CONTINUE READING</button>
            </div>
            <div class="blog_card">
                <div class="blog_card_img">
                    <img src="./images/maka.png" 
                    alt="shona-pata" />
                    <div class="blog_date">15 JUL</div>
                    <h4>GENERAL, HELTH TIPS</h4>
                </div>
                <h3>সোনাপাতা গুড়ার ৭টি আশ্চর্যজনক স্বাস্থ্য উপকারিতা</h3>
                <h6>Posted by <img src="./images/fav-icon.png" alt="fav-icon" />
                <span>seo manager</span>
                <i class="fa-solid fa-share-nodes"></i>
                <div class="message_icon">
                    <i class="fa-solid fa-message"></i>
                    <span>0</span>
                </div></h6>
                <p>আজকের ব্যস্ত জীবনযাত্রা, অনিয়ন্ত্রিত খাদ্যাভ্যাস এবং মানসিক চাপের কারণে আমাদের</p>
                <button>CONTINUE READING</button>
            </div>
            </div>
            <button>View More Blogs</button>
        </div>
       </section>
    </>
  )
}

export default Blog