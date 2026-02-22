const menuBtn = document.querySelector('.photosnap-header__menu-btn')
const links = document.querySelector('.photosnap-header__nav-items')
const toggleBtn = document.querySelector('.pricing__toggle-btn')
const roundBtn = document.querySelector('.pricing__round-btn')
const price = document.querySelectorAll('.pricing__cards-item-price')

// Navbar functionality
menuBtn.addEventListener('click', () => {
    links.classList.toggle('open-menu')

    if (links.classList.contains('open-menu')) {
        menuBtn.src = 'assets/shared/mobile/close.svg'
    }
    else {
        menuBtn.src = 'assets/shared/mobile/menu.svg'
    }
})


// Pricing toggle functionality
const monthyPricing = [19.00, 39.00, 99.00]
const yearlyPricing = [190.00, 390.00, 990.00]

toggleBtn.addEventListener('click', () => {
    roundBtn.classList.toggle('pricing__round-btn--active')


    price.forEach((price, i) => {
        if (roundBtn.classList.contains('pricing__round-btn--active')) {
            price.textContent = `$${yearlyPricing[i]}.00`
        }
        else {
            price.textContent = `$${monthyPricing[i]}.00`
        }
    })

})