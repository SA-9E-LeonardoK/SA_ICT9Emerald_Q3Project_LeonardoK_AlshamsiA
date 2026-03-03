const translations = {
  en: {
    nav_home: "Home",
    nav_booking: "Booking",
    nav_staff: "Staff",
    nav_register: "Register",
    nav_help: "Help",
    hero_title: "Chiikawa Express",
    hero_desc: "Travel across the city of Japan with Chiikawa Express — your cute, reliable, and affordable way to get around!",
    btn_book: "Book Now!",
    btn_how: "How to Book",
    fare_title: "Fare Guide",
    fare_regular: "Regular Rate",
    fare_pwd: "PWD Rate",
    fare_discount: "Chiikawa Park Discount",
    how_title: "How to Book",
    card1_title: "1. Choose your Route",
    card1_desc: "Select your starting station and destination from our available routes. Check the Fare Guide to see the ticket price for your trip!",
    card2_title: "2. Register & Book",
    card2_desc: "Create an account and log in to reserve your seat. Choose your preferred schedule, then confirm your booking!",
    card3_title: "Ride & Enjoy",
    card3_desc: "Present your ticket at the station and hop aboard! Sit back, relax, and enjoy the ride on the Chiikawa Express!",
    footer: "© 2026 9-Emerald | Aisha Alshamsi & Kyrene Leonardo",
    reg_title: "Registration",
    reg_desc: "Register and keep track of your bookings!",
    reg_fname: "First Name",
    reg_lname: "Last Name",
    reg_age: "Age",
    reg_contact: "Contact Number",
    reg_email: "Email",
    reg_username: "Username",
    reg_password: "Password",
    reg_terms: "I accept the Terms of Use and Privacy Policy",
    reg_submit: "Create my account",
    book_title: "Booking",
    book_desc: "Customize your Chiikawa Express experience!",
    book_pickup: "Pick-up Location",
    book_dropoff: "Drop-off Location",
    book_menu: "Complementary Train Menu",
    book_schedule: "Chosen Schedule",
    book_fare: "Fare",
    book_showfare: "Show Total Fare",
    book_lucky_title: "Chiikawa's Lucky Chance",
    book_lucky_desc: "Pick your favorite conductor and reveal this week's discount!",
  },
  jp: {
    nav_home: "ホーム",
    nav_booking: "予約",
    nav_staff: "スタッフ",
    nav_register: "登録",
    nav_help: "ヘルプ",
    hero_title: "ちいかわエクスプレス",
    hero_desc: "ちいかわエクスプレスで日本の街を旅しよう！かわいくて、頼れて、お手頃な移動手段です！",
    btn_book: "今すぐ予約！",
    btn_how: "予約方法",
    fare_title: "運賃ガイド",
    fare_regular: "通常料金",
    fare_pwd: "障害者割引",
    fare_discount: "ちいかわパーク割引",
    how_title: "予約方法",
    card1_title: "1. ルートを選ぶ",
    card1_desc: "ご利用可能なルートから出発駅と目的地を選んでください。運賃ガイドで料金をご確認ください！",
    card2_title: "2. 登録して予約",
    card2_desc: "アカウントを作成してログインし、座席を予約してください。ご希望の時間を選んで予約を確定しましょう！",
    card3_title: "乗って楽しもう",
    card3_desc: "駅でチケットを提示して乗車してください！ゆったりリラックスして、ちいかわエクスプレスの旅をお楽しみください！",
    footer: "© 2026 9-Emerald | Aisha Alshamsi & Kyrene Leonardo",
    reg_title: "登録",
    reg_desc: "アカウントを作成して予約を管理しましょう！",
    reg_fname: "名",
    reg_lname: "姓",
    reg_age: "年齢",
    reg_contact: "電話番号",
    reg_email: "メールアドレス",
    reg_username: "ユーザー名",
    reg_password: "パスワード",
    reg_terms: "利用規約とプライバシーポリシーに同意します",
    reg_submit: "アカウントを作成する",
    book_title: "予約",
    book_desc: "ちいかわエクスプレスの旅をカスタマイズしよう！",
    book_pickup: "乗車駅",
    book_dropoff: "降車駅",
    book_menu: "列車内お弁当メニュー",
    book_schedule: "ご希望の時間",
    book_fare: "運賃",
    book_showfare: "合計運賃を表示",
    book_lucky_title: "ちいかわのラッキーチャンス",
    book_lucky_desc: "好きな車掌を選んで今週の割引を当てよう！",
  }
};

function setLanguage(lang) {
  const t = translations[lang];

  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  navLinks[0].textContent = t.nav_home;
  navLinks[1].textContent = t.nav_booking;
  navLinks[2].textContent = t.nav_staff;
  navLinks[3].textContent = t.nav_register;
  navLinks[4].textContent = t.nav_help;

  if (document.querySelector(".hero-text")) {
    document.querySelector(".hero-text h1").textContent = t.hero_title;
    document.querySelector(".hero-text p").textContent = t.hero_desc;
    document.querySelector(".btn-book").textContent = t.btn_book;
    document.querySelector(".btn-how").textContent = t.btn_how;
    document.querySelector(".fare-guide h2").textContent = t.fare_title;
    const fareHeaders = document.querySelectorAll(".fare-table thead th");
    fareHeaders[0].textContent = t.fare_regular;
    fareHeaders[1].textContent = t.fare_pwd;
    fareHeaders[2].textContent = t.fare_discount;
    document.querySelector(".how-to-book h2").textContent = t.how_title;
    const cards = document.querySelectorAll(".card p:first-child");
    const descs = document.querySelectorAll(".card p:last-child");
    cards[0].textContent = t.card1_title;
    descs[0].textContent = t.card1_desc;
    cards[1].textContent = t.card2_title;
    descs[1].textContent = t.card2_desc;
    cards[2].textContent = t.card3_title;
    descs[2].textContent = t.card3_desc;
  }

  if (document.querySelector(".registration")) {
    document.querySelector(".registration h1").textContent = t.reg_title;
    document.querySelector(".registration p").textContent = t.reg_desc;
    const labels = document.querySelectorAll(".right-panel label");
    labels[0].textContent = t.reg_fname;
    labels[1].textContent = t.reg_lname;
    labels[2].textContent = t.reg_age;
    labels[3].textContent = t.reg_contact;
    labels[4].textContent = t.reg_email;
    labels[5].textContent = t.reg_username;
    labels[6].textContent = t.reg_password;
    document.querySelector(".terms span").textContent = t.reg_terms;
    document.querySelector(".submit-btn").textContent = t.reg_submit;
  }

  if (document.querySelector(".booking")) {
  document.querySelector(".booking h1").textContent = t.book_title;
  document.querySelector(".booking .subtitle").textContent = t.book_desc;

  const h6s = document.querySelectorAll(".booking h6");
  h6s[0].textContent = t.book_pickup;
  h6s[1].textContent = t.book_dropoff;
  h6s[2].textContent = t.book_menu;
  h6s[3].textContent = t.book_schedule;
  h6s[4].textContent = t.book_fare;

  document.querySelector(".btn-showfare").textContent = t.book_showfare;
  document.querySelector(".lucky-section h1").textContent = t.book_lucky_title;
  document.querySelector(".lucky-section p").textContent = t.book_lucky_desc;
  }

  document.querySelector("footer p").textContent = t.footer;
}

function luckyChance(element) {
  if (clicked === true) {
    window.alert("You already picked your lucky conductor!");
    return;
  }
  clicked = true;
  discount = (Math.floor(Math.random() * 6) + 1) * 0.05;
  window.alert("Congratulations! You got a " + (discount * 100) + "% discount!");
  element.classList.add("clicked");
}

function submitForm() {
  alert("Account successfully created!");
  setTimeout(function() {
    window.location.href = "page3.html";
  }, 1000);
}

console.log("script loaded!");