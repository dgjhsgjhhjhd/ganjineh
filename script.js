

const defaults = {
  gold: 0.9,
  cash: 1715200,
  price: 24795687,
  history: []
};

let state;

try {
  state = {
    ...defaults,
    ...JSON.parse(localStorage.getItem("ganjineh") || "{}")
  };
} catch {
  state = { ...defaults };
}

let mode = "buy";

const format = n =>
  new Intl.NumberFormat("fa-IR").format(Math.round(n));

function save() {
  localStorage.setItem("ganjineh", JSON.stringify(state));
  render();
}

function render() {
  // موجودی طلا
  document.getElementById("goldBalance").textContent =
    state.gold.toFixed(1) + " گرم";

  // موجودی کیف پول
  document.getElementById("cashBalance").textContent =
    format(state.cash) + " تومان";

  document.getElementById("walletValue").textContent =
    format(state.cash) + " تومان";

  // ارزش دارایی فقط بر اساس طلا
  document.getElementById("assetValue").textContent =
    format(state.gold * state.price) + " تومان";

  // قیمت هر گرم طلا
  document.getElementById("goldPrice").textContent =
    format(state.price) + " تومان";

  document.getElementById("adminPrice").value = state.price;

  const body = document.getElementById("historyBody");
  body.innerHTML = "";

  [...state.history].reverse().forEach(item => {
    const row = document.createElement("tr");

    [
      item.type,
      item.amount + " گرم",
      format(item.total) + " تومان",
      item.time
    ].forEach(value => {
      const td = document.createElement("td");
      td.textContent = value;
      row.appendChild(td);
    });

    body.appendChild(row);
  });

  if (!state.history.length) {
    body.innerHTML =
      '<tr><td colspan="4">تراکنشی ثبت نشده است.</td></tr>';
  }

  calculate();
}

function setMode(value) {
  mode = value;

  document.getElementById("buyTab")
    .classList.toggle("active", mode === "buy");

  document.getElementById("sellTab")
    .classList.toggle("active", mode === "sell");

  document.getElementById("tradeBtn").textContent =
    mode === "buy" ? "خرید آزمایشی" : "فروش آزمایشی";

  calculate();
}

function calculate() {
  const amount = Math.max(
    0,
    Number(document.getElementById("amount").value) || 0
  );

  document.getElementById("unitPrice").textContent =
    format(state.price) + " تومان";

  document.getElementById("totalPrice").textContent =
    format(amount * state.price) + " تومان";
}

function trade() {
  const amount = Number(
    document.getElementById("amount").value
  );

  if (!Number.isFinite(amount) || amount <= 0) {
    alert("مقدار معتبر وارد کنید.");
    return;
  }

  const total = amount * state.price;

  if (mode === "buy") {
    if (total > state.cash) {
      alert("موجودی کیف پول کافی نیست.");
      return;
    }

    state.cash -= total;
    state.gold += amount;

  } else {
    if (amount > state.gold) {
      alert("موجودی طلا کافی نیست.");
      return;
    }

    state.gold -= amount;
    state.cash += total;
  }

  state.history.push({
    type: mode === "buy" ? "خرید" : "فروش",
    amount,
    total,
    time: new Date().toLocaleTimeString("fa-IR")
  });

  save();

  alert("معامله آزمایشی ثبت شد.");
}

function deposit() {
  state.cash += 10000000;
  save();
  alert("موجودی نمایشی اضافه شد.");
}

function resetData() {
  if (confirm("اطلاعات بازنشانی شود؟")) {
    state = { ...defaults, history: [] };
    save();
  }
}

function showAdmin() {
  document.getElementById("admin").scrollIntoView({
    behavior: "smooth"
  });
}

function changePrice() {
  const price = Number(
    document.getElementById("adminPrice").value
  );

  if (!Number.isFinite(price) || price < 1000) {
    alert("قیمت معتبر نیست.");
    return;
  }

  state.price = price;
  save();

  alert("قیمت نمایشی تغییر کرد.");
}

document.getElementById("amount")
  .addEventListener("input", calculate);

render();


document.getElementById("amount")
  .addEventListener("input", calculate);

render();
