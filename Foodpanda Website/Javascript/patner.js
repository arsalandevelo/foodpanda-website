const countries = [
    { name: "Malaysia", title: "Are you ready to reach more customers?", img: "https://picsum.photos/id/10/600/400" },
    { name: "Philippines", title: "Expand your reach in the Philippines!", img: "https://picsum.photos/id/11/600/400" },
    { name: "Bangladesh", title: "Grow your business in Bangladesh", img: "https://picsum.photos/id/12/600/400" },
    { name: "Hong Kong", title: "Join the market leader in HK", img: "https://picsum.photos/id/13/600/400" },
    { name: "Pakistan", title: "Connect with new customers in Pakistan", img: "https://picsum.photos/id/14/600/400" },
    { name: "Singapore", title: "Boost your sales in Singapore", img: "https://picsum.photos/id/15/600/400" },
    { name: "Taiwan", title: "Reach millions across Taiwan", img: "https://picsum.photos/id/16/600/400" },
    { name: "Cambodia", title: "Start your journey in Cambodia", img: "https://picsum.photos/id/17/600/400" },
    { name: "Laos", title: "Partner with us in Laos", img: "https://picsum.photos/id/18/600/400" },
    { name: "Myanmar", title: "Ready to grow in Myanmar?", img: "https://picsum.photos/id/19/600/400" }
];

const buttonNav = document.getElementById('buttonNav');
const slidesTrack = document.getElementById('slidesTrack');

// 1. Generate Buttons and Slides dynamically
countries.forEach((country, index) => {
    // Create Button
    const btn = document.createElement('button');
    btn.className = `country-btn ${index === 0 ? 'active' : ''}`;
    btn.innerText = country.name;
    btn.onclick = () => moveToSlide(index);
    buttonNav.appendChild(btn);

    // Create Slide
    const slide = document.createElement('div');
    slide.className = 'slide';
    slide.innerHTML = `
        <div class="slide-content">
            <h2>${country.title}</h2>
            <p>Don't miss out on earnings. Join foodpanda today to reach more customers and increase your revenue effectively.</p>
            <button class="cta-btn">Get Started Now!</button>
        </div>
        <div class="slide-image" style="background-image: url('${country.img}')"></div>
    `;
    slidesTrack.appendChild(slide);
});

// 2. Navigation Function
function moveToSlide(index) {
    // Move Track
    slidesTrack.style.transform = `translateX(-${index * 10}%)`;
    
    // Update active button state
    const allBtns = document.querySelectorAll('.country-btn');
    allBtns.forEach(btn => btn.classList.remove('active'));
    allBtns[index].classList.add('active');
}