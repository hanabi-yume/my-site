<template>
  <div>

    <section class="news-hero">
      <img src="/img/top2.jpg" alt="" />

      <div class="news-overlay"></div>

      <div class="news-hero-content">
        <h1>НОВЫЕ РАЗРАБОТКИ И НОВЫЕ ТРЕНИНГИ</h1>
        <p>GO TO TOP - НОВОСТИ</p>
      </div>
    </section>


    <section class="news-content">
      <div class="container">
        <h2 class="section-title">
          НОВЫЕ РАЗРАБОТКИ И НОВЫЕ ТРЕНИНГИ
        </h2>

        <p>
          Компания маркетинговых инноваций <b class="news-subtitle">GO TO TOP </b> внедряет и сопровождает
          целый комплекс маркетинговых бизнес-процессов, встраивая
          Маркетинговую систему продаж для компаний, желающих получить качественно новые результаты:
        </p>

        <p><b class="news-subtitle">Капитализация маркетинга.</b></p>
        <p>
          В ваших руках актив успеха, система, учитывающая создание
          качественного продукта и его максимальные продажи с наибольшей выгодой.
        </p>

        <p><b class="news-subtitle">Сокращение человеческого фактора.</b></p>
        <p>
          На вашу деятельность больше не повлияет уход сотрудников, особенности бизнес партнеров,
          смена управляющего состава или исполнителей.
        </p>

        <p><b class="news-subtitle">Экономия маркетинговых бюджетов.</b></p>
        <p>
          Средства, вложенные в маркетинг и рекламу, имеют накопительный
          эффект, а накопленный опыт позволяет исключить риски и сократить ненужные траты.
        </p>

        <p><b class="news-subtitle">Мощное конкурентное преимущество.</b></p>
        <p>
          Пока другие ломают головус над тем, как выжить в кризис,
          вы уверенно движетесь вперед.
        </p>
        <p class="news-subtitle">
Стабильность и возможность планировать собственное развитие.
</p>
      </div>
    </section>


    <section class="news-other">
  <div class="container">

    <h2 class="section-title">ДРУГИЕ НОВОСТИ</h2>

    <div class="news-other-row">

      <div class="news-card">
        <img src="/img/news1.jpg" />
        <div>
          <p><b>1 января 2018</b></p>
          <p>
            Мы начинаем этот год с наших новых разработок
            в области маркетинга. Ждем 
            Вас на наших тренингах и лекциях
          </p>
          <a href="#">ПОДРОБНЕЕ</a>
        </div>
      </div>

      <div class="news-card">
        <img src="/img/news2.jpg" />
        <div>
          <p><b>12 марта 2018</b></p>
          <p>
            Мы работаем, вы отдыхаете!
            Теперь мы предоставляем полный спектр услуг по привлечению клиентов!
          </p>
          <a href="#">ПОДРОБНЕЕ</a>
        </div>
      </div>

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


  </div>
</template>

<script>
export default {
  data() {

  },

  mounted() {


    
  },

  methods: {

 
scrollToContact() {
  window.location.href = '/#contact'
}


  }
}
</script>