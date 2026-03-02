<template>
  <div class="site">
    <header class="header">
      <div class="container header__wrapper">
        <div class="logo">
          <img src="/img/web.png" alt="logo" />
          <span>
  <span class="logo-blue">GO TO </span>
  <span class="logo-red">TOP</span>
</span>

        </div>

        <nav class="nav">
          <router-link to="/">ГЛАВНАЯ</router-link>
          <router-link to="/news">НОВОСТИ</router-link>
          <router-link to="/about">О КОМПАНИИ</router-link>
          <router-link to="/contacts">КОНТАКТЫ</router-link>
        </nav>
      </div>
    </header>

    <router-view />

    <footer class="footer">
    <div class="container footer-grid">
      <div>
        <h4>О НАС</h4>
        <p>
          Мы оказываем всестороннюю помощь компаниям и физическим лицам –
          собственникам веб-ресурсов, которые готовы использовать сайт, как
          эффективный рекламный инструмент, позволяющий развивать бизнес.
        </p>
      </div>

      <div>
        <h4>ЧИТАЙТЕ В НОВОСТЯХ</h4>
        <p>Новые разработки</p>
        <p>Мы работаем, вы отдыхаете</p>
      </div>

      <div>
  <h4>КОНТАКТЫ</h4>

  <p class="footer-contact">
    <img src="/img/placeholder.png" alt="">
    Москва, Большая Спасская 12
  </p>

  <p class="footer-contact">
    <img src="/img/telephone.png" alt="">
    8 (495) 626-46-00
  </p>

  <p class="footer-contact">
    <img src="/img/mail.png" alt="">
    info@gototop.com
  </p>
</div>


    </div>

    <div class="footer-bottom">
      2018 Все права защищены
    </div>
  </footer>
  </div>
</template>

<script>
export default {}
</script>
