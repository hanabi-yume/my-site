<template>
  <div>


    <section class="contacts-hero">
      <img src="/img/top1.jpg" alt="" />
      <div class="overlay"></div>

      <div class="hero-content">
        <h1>GO TO TOP</h1>
        <p>GO TO TOP - Ваш быстрый старт продаж</p>
        <h2>-КОНТАКТЫ-</h2>
      </div>
    </section>


      <section class="about-section">
      <div class="container">

        <h2 class="section-title">О КОМПАНИИ</h2>

        <div class="about-text">
          <p>
            Стимулирование и увеличение продаж – именно такую конечную цель мы ставим себе при разработке стратегии продвижения сайтов в поисковых системах.
          </p>
<br>
          <p>
            В рамках этого подхода мы решаем следующие задачи:
          </p>
<br>
          <p>
            подбор качественных ключевых запросов;<br>
            увеличение видимости сайта в поисковых системах;<br>
            продвижение сайта в ТОП-10 по стратегически важным ключевым запросам;<br>
            увеличение естественного целевого трафика из поисковых систем;<br>
            увеличение конверсии на посадочных страницах.
          </p>
<br>
          <p>
    Основным в разработке стратегии продвижения является создание индивидуального решения, максимально соответствующего технологическим возможностям и внешним факторам вашего сайта.
  </p>
<br>
  <p>
    В управлении проектами мы придерживаемся строгого планирования и контроля задач. Технология работы по каждому проекту доступна клиентам в нашей информационной системе.
  </p>
<br>
  <p>
    Мы считаем, что добиться успеха можно только при условии полного понимания всех ключевых элементов проекта. Поэтому мы всегда на связи со своими клиентами, регулярно встречаемся и конструктивный диалог – приоритетный элемент нашего сотрудничества.
  </p>
<br>
  <p>
    Стратегия, основанная на взаимовыгодном партнерстве, очень важна для нас. Прозрачность финансовых расчетов и их простота создают доверительные и долгосрочные отношения.
  </p>
<br>
  <p>
    Мы не работаем со сложными системами оплаты с обеспечительными платежами, предоплатой и последующими перерасчетами. Все расчеты производятся в конце месяца по факту выполненных работ и на основании фактически достигнутых показателей.
  </p>
        </div>

      </div>
    </section>



    <section class="team-section">
      <div class="container">

        <h2 class="section-title">СВЯЖИТЕСЬ С НАМИ</h2>

        <div class="team-row">

          <div class="team-card">
            <img src="/img/woman.jpg" />
            <div>
              <h3>Елена Белкина</h3>
              <p class="role">директор</p>
              <p>по вопросам сотрудничества:</p>
              <a href="#" class="role">belkina@gototop.ru</a>
            </div>
          </div>

          <div class="team-card">
            <img src="/img/man.jpg" />
            <div>
              <h3>Дмитрий Рогозин</h3>
              <p class="role">директор отдела продаж</p>
              <p>по вопросам развития бизнеса:</p>
              <a href="#" class="role">rogozin@gototop.ru</a>
            </div>
          </div>

        </div>
      </div>
    </section>



    <section class="contact-blue">
      <div class="container contact-blue-wrapper">

        <div class="contact-info">
          <p><b>Адрес:</b><br>Москва, Большая Спасская 12</p>
          <p><b>Телефон:</b><br>8 (495) 626-46-00</p>
          <p><b>E-mail:</b><br>info@gototop.ru</p>
        </div>

        <div class="contact-form">
          <h3>Напишите нам</h3>
          <input type="text" placeholder="ФИО">
          <input type="email" placeholder="E-mail">
          <textarea placeholder="Ваше сообщение"></textarea>
          <button>ОТПРАВИТЬ</button>
        </div>

      </div>
    </section>



    <section class="map">
      <iframe
        src="https://maps.google.com/maps?q=Москва&t=&z=15&ie=UTF8&iwloc=&output=embed"
        width="100%"
        height="450"
        style="border:0;"
        loading="lazy">
      </iframe>
    </section>

  </div>
</template>

<script>
export default {}
</script>

<style scoped>

/* HERO */
.contacts-hero {
  position: relative;
  height: 50vh;
  overflow: hidden;
}
.contacts-hero img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 0%;



}
.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.55);
}
.hero-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #fff;
  text-align: center;
}
.hero-content h1 { font-size: 36px; margin-bottom: 10px; }
.hero-content h2 { font-size: 24px; margin-top: 15px; }

/* ABOUT */
.about-section {
  background: #f3f3f3;
  padding: 90px 0;
}
.about-text {
  max-width: 900px;
  color: #555;
  line-height: 1.7;
}

/* TEAM */
.team-section {
  padding: 90px 0;
}
.team-row {
  display: flex;
  gap: 60px;
}
.team-card {
  flex: 1;
  display: flex;
  gap: 20px;
  background: #f5f5f5;
  padding: 20px;
}
.team-card img {
  width: 200px;
  object-fit: cover;
}
.team-card h3 {
  margin-bottom: 5px;
}
.role {
  color: #2ea3db;
  margin-bottom: 10px;
}

/* BLUE BLOCK */
.contact-blue {
  background: #2ea3db;
  padding: 70px 0;
  color: #fff;
}
.contact-blue-wrapper {
  display: flex;
  gap: 60px;
}
.contact-info { flex: 1; }
.contact-form { flex: 1; }
.contact-form input,
.contact-form textarea {
  width: 100%;
  margin-bottom: 15px;
  padding: 10px;
  border: none;
}
.contact-form textarea { height: 120px; }
.contact-form button {
  width: 100%;
  padding: 12px;
  background: #ff5a7a;
  border: none;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

/* MAP */
.map iframe { display: block; }





</style>
