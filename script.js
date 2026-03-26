const catalog = document.querySelector('.catalog')
const addedItems = [
  {
    img: '/img/тросс 1 5.png',
    title: 'Стальной канат для лифта GRS 8X19W-CWC 1570'
  },
  {
    img: './img/ремень12 5.png',
    title: 'Плоский тяговый ремень для лифта GRS AAA717AX1 (8 кордов)'
  }
]

function renderItems() {
  document.querySelectorAll('.item-js').forEach(el => el.remove())

  if (window.innerWidth >= 768) {
    addedItems.forEach(item => {
      const div = document.createElement('div')
      div.className = 'item item-js'
      div.innerHTML = `
        <img class="catalog-img" src="${item.img}" alt="">
        <div class="item-content">
          <p class="name-item">${item.title}</p>
          <p class=""><img src="/img/accept.svg" height="14px" alt=""> В наличии 50 м.</p>
          <button class="more">Подробнее</button>
        </div>`
      catalog.appendChild(div)
    })
  }

  if (window.innerWidth >= 1440) {
    catalog.style.gridTemplateColumns = 'repeat(2, 1fr)'
  } else if (window.innerWidth >= 768) {
    catalog.style.gridTemplateColumns = '1fr'
  } else {
    catalog.style.gridTemplateColumns = 'repeat(2, 1fr)'
  }

  // Update special item
  updateSpecialItem()
}

// Special item update
const specialItemP = document.querySelector('.item-special p:last-of-type')

function updateSpecialItem() {
  if (window.innerWidth >= 768) {
    specialItemP.innerHTML = '<img src="/img/await.svg" height="14px" alt=""> Под заказ'
  } else {
    specialItemP.innerHTML = '<img src="/img/accept.svg" height="14px" alt=""> В наличии 50 м.'
  }
}

// Burger menu toggle
const burgerBtn = document.querySelector('.burger-btn')
const navMenu = document.querySelector('.nav-menu')
const burgerImg = burgerBtn.querySelector('img')

burgerBtn.addEventListener('click', () => {
  navMenu.classList.toggle('show')
  burgerImg.src = navMenu.classList.contains('show') ? './img/close.svg' : './img/Burger.svg'
})

window.addEventListener('resize', renderItems)
window.addEventListener('load', renderItems)
