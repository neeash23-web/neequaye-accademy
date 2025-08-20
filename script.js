
// Simple interactivity for the demo site
document.addEventListener('DOMContentLoaded', function(){
  // Nav toggle
  const btn = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-list');
  if(btn && nav){
    btn.addEventListener('click', ()=> nav.classList.toggle('open'));
  }

  // Sample news injection for index and news page
  const sampleNews = [
    {title: "Term Begins", date: "2025-09-01", excerpt: "Welcome back! Term starts on September 1st. Please check the calendar for orientation details."},
    {title: "Science Fair", date: "2025-10-15", excerpt: "Annual science fair — students to present projects. Registration opens next week."},
    {title: "Football Tournament", date: "2025-11-05", excerpt: "Inter-school tournament hosted at Neequaye Academy."}
  ];

  const newsCards = document.getElementById('news-cards');
  if(newsCards){
    sampleNews.slice(0,3).forEach(n => {
      const el = document.createElement('div');
      el.className = 'card';
      el.innerHTML = `<h4>${n.title}</h4><small>${n.date}</small><p>${n.excerpt}</p>`;
      newsCards.appendChild(el);
    });
  }

  const newsList = document.getElementById('news-list');
  if(newsList){
    sampleNews.forEach(n=>{
      const item = document.createElement('div');
      item.className = 'card';
      item.innerHTML = `<h4>${n.title}</h4><small>${n.date}</small><p>${n.excerpt}</p>`;
      newsList.appendChild(item);
    });
  }

  // Contact form (basic demo behavior)
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const msg = document.getElementById('form-msg');
      msg.textContent = 'Thanks — your message has been received (demo).';
      form.reset();
    });
  }
});
