 const flavors = document.querySelectorAll('.fl');
  flavors.forEach(f => {
    f.addEventListener('click', () => {
      document.querySelector('.fl.act')?.classList.remove('act');
      f.classList.add('act');
    });
  });

  const flavourData = {
    blueBerry: {
      bg: 'herosection/blueBerry_optimized.png',
      cake: 'Hero section right side cake/bl.png',
      color: '#6a73ff',
      text: '#3a3a6f',
      btn: '#6a73ff'
    },
    strawBerry: {
      bg: 'herosection/strawberry_optimized.png',
      cake: 'Hero section right side cake/str.png',
      color: '#ff4b93',
      text: '#6b1e3f',
      btn: '#ff4b93'
    },
    mango: {
      bg: 'herosection/mango_optimized.png',
      cake: 'Hero section right side cake/mn.png',
      color: '#ece808',
      text: '#8a7500',
      btn: '#f5d300'
    },
    choco: {
      bg: 'herosection/choco_optimized.png',
      cake: 'Hero section right side cake/ch.png',
      color: 'chocolate',
      text: '#4b2c1a',
      btn: 'chocolate'
    }
  };

  const flavours = document.querySelectorAll('.fl');
  const heroSection = document.querySelector('.heroSection');
  const rightCake = document.querySelector('.rightCake img');
  const navLinks = document.querySelectorAll('.H'); 
  const heroHeading = document.querySelector('.contentOnHero h2');
  const heroText = document.querySelector('.contentOnHero p')
   const orderBtn = document.querySelector('.shopnow');
  flavors.forEach(fl=>{
    fl.classList.remove("act")
    fl.addEventListener("click",()=>{
        fl.classList.add("act");

        //detect which flavour........................
        let flavour;
        if(fl.classList.contains("b"))
            flavour="blueBerry";
        else if (fl.classList.contains('s')) flavour = 'strawBerry';
      else if (fl.classList.contains('m')) flavour = 'mango';
      else if (fl.classList.contains('c')) flavour = 'choco';

 const {bg,cake,text,btn}=flavourData[flavour]

 heroSection.style.backgroundImage = `url(${bg})`;
      rightCake.src = cake;

      // change hero text colors
      heroHeading.style.color = text;
      heroText.style.color = text;
    orderBtn.style.backgroundColor = btn;
    navLinks.forEach(link=>{
        link.style.color = text;
    })
    })
  })

  window.addEventListener('DOMContentLoaded', () => {
    const defaultFlavour = document.querySelector('.fl.b'); // blueBerry div
    if(defaultFlavour){
        defaultFlavour.click(); // triggers the same click logic
    }
});