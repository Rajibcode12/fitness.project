// task
// nav-bar
// home page href
// testominal css
// email and social media link href



// this is for testimoneal

const track = document.querySelector('.testimonial-container');

track.addEventListener('mouseenter', () => {
  track.style.animationPlayState = 'paused';
});

track.addEventListener('mouseleave', () => {
  track.style.animationPlayState = 'running';
});





// this is for nav bar toggle button display

// JavaScript toggle logic





const toggle = document.getElementById('toggle-container');
const nav = document.getElementById('nav-small-container');

// Toggle display on click
toggle.addEventListener('click', function () {
  const isHidden = nav.style.display === 'none' || nav.style.display === '';
  nav.style.display = isHidden ? 'flex' : 'none';
  document.body.style.overflow = isHidden ? 'hidden' : 'auto'; // Disable/enable scrolling
});

// Auto-hide when window width > 500px
window.addEventListener('resize', function () {
  if (window.innerWidth > 500) {
    nav.style.display = 'none';
    document.body.style.overflow = 'auto'; // Re-enable scrolling
  }
});


// this is for gmail to link to the gmail home page

function openGmail(email) {
  const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
  window.open(gmailURL, '_blank');
}



// this is for all social media that when i clicked that will open the social media home page

function openSocial(platform) {
  const links = {
    facebook: "https://www.facebook.com/your.username",
    instagram: "https://www.instagram.com/your.username",
    youtube: "https://www.youtube.com/@RajibTFvlog"
  };

  const url = links[platform];
  if (url) {
    window.open(url, "_blank");
  } else {
    alert("Social link not found.");
  }
}



