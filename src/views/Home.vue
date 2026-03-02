<template>

  <div class="site">
  

  <section class="slider">
  <div class="slides">
    <img src="/img/back1.jpg" class="slide active" />
    <img src="/img/site2.jpg" class="slide" />
    <img src="/img/site3.jpg" class="slide" />
  </div>


  <div class="slider-overlay"></div>


  <div class="slider-content">
    <h1>ВАШ САЙТ – ГЛАВНЫЙ БИЗНЕС-ИНСТРУМЕНТ</h1>
    <p>GO TO TOP - Ваш быстрый старт продаж</p>
    <button class="btn-white">О НАС</button>
  </div>

  <button class="prev">&#10094;</button>
  <button class="next">&#10095;</button>
</section>


  <section class="advantages">
    <div class="container grid-3">
      <div class="adv-item">
        <img src="/img/computer.png" />
        <h3>СОЗДАДИМ ПРОДАЮЩИЙ САЙТ</h3>
        <p>
          Нету сайта? Не беда. Наши специалисты разработают оптимизированный
          продающий сайт для Вашей компании в минимальные сроки.
        </p>
      </div>

      <div class="adv-item">
        <img src="/img/networking.png" />
        <h3>ВЫБЕРЕМ АУДИТОРИЮ</h3>
        <p>
          Составим аудиторию Ваших потенциальных клиентов для качественных
          продаж.
        </p>
      </div>

      <div class="adv-item">
        <img src="/img/settings.png" />
        <h3>НАСТРОИМ СТАТИСТИКУ</h3>
        <p>
          Настроим статистику сайта, будем анализировать действия пользователей
          и улучшать функционал.
        </p>
      </div>

      <div class="adv-item">
        <img src="/img/networking2.png" />
        <h3>РАЗОВЬЕМ СОЦ. СЕТИ</h3>
        <p>
          Для качественных продаж крайне необходимо вести активную деятельность
          в социальных сетях. Наши специалисты комплексно подойдут к вопросу
          управления клиентами через соц. сети.
        </p>
      </div>

      <div class="adv-item">
        <img src="/img/laptop.png" />
        <h3>МИНИМИЗИРУЕМ БЮДЖЕТ</h3>
        <p>
          Главное не тратить деньги впустую. Мы следим за тем, какая реклама
          дает максимальный результат и стремимся найти самые активные точки
          продаж для минимизации рекламного бюджета.
        </p>
      </div>

      <div class="adv-item">
        <img src="/img/startup.png" />
        <h3>ПРИВЛЕЧЕМ КЛИЕНТОВ</h3>
        <p>
          Наша цель – максимальное количество клиентов для Ваших продаж. Мы
          работаем по всем направлениям интернет-маркетинга для того, чтобы
          найти именно Ваших потенциальных клиентов.
        </p>
      </div>
    </div>
  </section>

  <section class="cta">
    <div class="container cta-wrapper">
      <p>
        ХОТИТЕ НАЧАТЬ ЗАРАБАТЫВАТЬ В ИНТЕРНЕТЕ? ПРОСТО СВЯЖИТЕСЬ С НАМИ.
      </p>
      <button class="btn-white" @click="scrollToContact">
  СВЯЗАТЬСЯ
</button>

    </div>
  </section>

  <section class="works">
    <div class="container">
      <h2 class="section-title">ПОСЛЕДНИЕ РАБОТЫ</h2>

      <div class="grid-3">
        <img src="/img/site1.jpg" />
        <img src="/img/site2.jpg" />
        <img src="/img/site3.jpg" />
      </div>
    </div>
  </section>

  <section class="stats">
    <div class="container grid-4">
      <div>
        <h2>456</h2>
        <p>СЧАСТЛИВЫХ КЛИЕНТОВ</p>
      </div>
      <div>
        <h2>322</h2>
        <p>ПРОЕКТА</p>
      </div>
      <div>
        <h2>290</h2>
        <p>САЙТОВ В ТОП</p>
      </div>
      <div>
        <h2>132</h2>
        <p>САЙТА РАЗРАБОТАНО</p>
      </div>
    </div>
  </section>

 <section class="home-news">
  <div class="container">

    <h2 class="section-title">НОВОСТИ</h2>

    <div class="home-news-row">

      <div class="home-news-card">
        <img src="/img/news1.jpg" />
        <div>
          <p><b>1 января 2018</b></p>
          <p>
            Мы начинаем этот год с наших новых разработок
            в области маркетинга.
          </p>
          <a href="#">ПОДРОБНЕЕ</a>
        </div>
      </div>

      <div class="home-news-card">
        <img src="/img/news2.jpg" />
        <div>
          <p><b>12 марта 2018</b></p>
          <p>
            Мы работаем, вы отдыхаете!
            Теперь мы предоставляем полный спектр услуг.
          </p>
          <a href="#">ПОДРОБНЕЕ</a>
        </div>
      </div>

    </div>

  </div>
</section>




  <section class="contact" id="contact">
  <form @submit.prevent="sendFake" class="container contact-wrapper">
    <div class="form-left">
      <input type="text" v-model="form.name" placeholder="ФИО" required />
      <input type="email" v-model="form.email" placeholder="Email" required />
      <input type="tel" v-model="form.phone" placeholder="Телефон" />
      <button type="submit" class="btn-blue">
        ОТПРАВИТЬ ВОПРОС
      </button>
    </div>

    <div>
      <textarea v-model="form.message" placeholder="Ваше сообщение"></textarea>
    </div>
  </form>

  <div v-if="sent" class="success">
     Сообщение успешно отправлено!
  </div>
</section>



 </div>
</template>

<script>
export default {
  data() {
    return {

      currentSlide: 0,
      slides: [],

      form: {
        name: '',
        email: '',
        phone: '',
        message: ''
      },
      sent: false
    }
  },

  mounted() {
    // СЛАЙДЕР
    this.slides = document.querySelectorAll('.slide')
    this.showSlide(this.currentSlide)

    document.querySelector('.next')
      .addEventListener('click', this.nextSlide)

    document.querySelector('.prev')
      .addEventListener('click', this.prevSlide)

    
  },

  methods: {

    showSlide(index) {
      this.slides.forEach(slide =>
        slide.classList.remove('active')
      )
      this.slides[index].classList.add('active')
    },

    nextSlide() {
      this.currentSlide++
      if (this.currentSlide >= this.slides.length) {
        this.currentSlide = 0
      }
      this.showSlide(this.currentSlide)
    },

    prevSlide() {
      this.currentSlide--
      if (this.currentSlide < 0) {
        this.currentSlide = this.slides.length - 1
      }
      this.showSlide(this.currentSlide)
    },

 //заглушка хз?
    sendFake() {
      this.sent = true

      setTimeout(() => {
        this.sent = false
        this.form = {
          name: '',
          email: '',
          phone: '',
          message: ''
        }
      }, 3000)
    },
    scrollToContact() {
  const section = document.getElementById('contact')
  section.scrollIntoView({ behavior: 'smooth' })
}

  }
}
</script>
