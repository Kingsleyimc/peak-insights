const questions = [
  "1. Do you have a clear business strategy?",
  "2. Are your financial records up-to-date?",
  "3. Do you consistently meet revenue goals?",
  "4. Is your team motivated and productive?",
  "5. Do you have a strong online presence?",
  "6. Are your customers satisfied with your services?",
  "7. Do you regularly review your business performance?",
  "8. Is your pricing strategy competitive?",
  "9. Do you have a solid marketing plan?",
  "10. Are your operational processes efficient?",
  "11. Do you invest in employee training?",
  "12. Is your cash flow stable?",
  "13. Do you adapt quickly to market changes?",
  "14. Are your products/services innovative?",
  "15. Do you have a loyal customer base?",
  "16. Is your business compliant with regulations?",
  "17. Do you use data to drive decisions?",
  "18. Are your sales channels effective?",
  "19. Do you have a succession plan?",
  "20. Is your brand well-recognized?",
  "21. Do you manage risks effectively?",
  "22. Are your suppliers reliable?",
  "23. Do you have a clear target audience?",
  "24. Is your technology up-to-date?",
  "25. Do you plan for long-term growth?"
];

let currentIndex = 0;
let totalScore = 0;
let averageScore = 0;

const swiperWrapper = document.getElementById('swiperWrapper');

questions.forEach((question, index) => {
  const slide = document.createElement('div');
  slide.className = 'swiper-slide';
  slide.innerHTML = `
    <div>
      <div class="question">
        ${question}
      </div>
      <div class="btn-container">
        <button class="answer-btn no-btn" data-score="0">No</button>
        <button class="answer-btn at-time-btn" data-score="50">At times</button>
        <button class="answer-btn yes-btn" data-score="100">Yes</button>
      </div>
    </div>
  `;
  swiperWrapper.appendChild(slide);
})

const swiper = new Swiper('.swiper', {
  direction: 'horizontal',
  allowTouchMove: false,
  speed: 0,
  effect: 'slide',
  pagination: {
    el: '.swiper-pagination',
    type: 'bullets',
    clickable: false
  }
});

// Disable swiping (only allow button clicks)
swiper.allowTouchMove = false;

document.querySelectorAll('.answer-btn').forEach(button => {
  button.addEventListener('click', function() {
    // Get the score from the button's data attribute
    const score = parseInt(this.getAttribute('data-score'));
    
    // Add score to total
    totalScore += score;
    
    console.log(`Score added: ${score}, Total score: ${totalScore}`);
    
    // Move to next slide
    currentIndex++;
    
    // Check if we've reached the end
    if (currentIndex < questions.length) {
      swiper.slideNext();
    } else {
      // Show email container when all questions are answered
      showEmailContainer();
    }
  });
});

function showEmailContainer() {
  const container = document.querySelector('.container');
  const emailContainer = document.getElementById('email-container');
  
  container.style.display = 'none';
  emailContainer.style.display = 'flex';

  averageScore = Math.ceil(totalScore/25);
  
  console.log(`Final Score: ${totalScore} out of ${questions.length * 100}`);
}


function getScoreMessage(score) {
  if (score === 0) return {category:"At Risk", message:"High value areas are broken or missing. You need a business rescue + clarity sprint ASAP"};
  if (score <= 25) return {category:"Needs Attention", message:"Some critical areas need improvement. Consider a focused optimization session to fix gaps"};
  if (score <= 50) return {category:"Caution", message:"Half of your key areas are working, but improvement is needed. Schedule a strategy review soon"};
  if (score <= 75) return {category:"On Track", message:"Most areas are functioning well, minor tweaks recommended to maximize impact"};
  return {category:"Excellent", message:"All key areas are strong. Keep up the good work and continue refining"};
}

 function sendEmail() {
  const email = document.querySelector("#emailInput").value.trim();

  const {category, message} = getScoreMessage(averageScore);

  const userMessage = `
    <p>Hello,</p>
    <p>Here are your <strong>Business Health Diagnostic</strong> results:</p>

    <table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse;">
      <tr><td><strong>Score</strong></td><td>${averageScore}%</td></tr>
      <tr><td><strong>Category</strong></td><td>${category}</td></tr>
      <tr><td><strong>Message</strong></td><td>${message}</td></tr>
    </table>

    <p>Thank you for using our tool!</p>
    <p>Best regards,<br>Your Business Team</p>
  `;

  const templateParams = {
    email: email,
    score: averageScore + "%",
    category: category,
    message: userMessage,
  };

  emailjs
  .send("service_f7ua8j6", "template_si40m2g", templateParams)
  .then(
    () => alert("Email sent!!"))
  .catch(() => alert("Email not sent"));
 }

document.querySelector('.start-over').addEventListener('click', function() {
  // Reset score and index
  totalScore = 0;
  currentIndex = 0;
  
  // Reset swiper to first slide
  swiper.slideTo(0);
  
  // Show container and hide result screens
  document.querySelector('.container').style.display = 'block';
  document.getElementById('email-container').style.display = 'none';
  document.getElementById('result-sent-container').style.display = 'none';
  
  // Clear email input
  document.getElementById('emailInput').value = '';
});