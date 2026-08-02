let select = document.querySelectorAll(".currency");
let btn = document.getElementById("btn");
let input = document.getElementById("input");
let result = document.getElementById("result");

fetch("https://api.frankfurter.dev/v1/currencies")
  .then(res => {
    if (!res.ok) {
      throw new Error("Could not fetch currencies");
    }

    return res.json();
  })
  .then(data => displayDropDown(data))
  .catch(error => {
    console.error(error);
    alert("Currency list could not be loaded");
  });


function displayDropDown(data) {
  let currencies = Object.entries(data);

  currencies.forEach(([code, name]) => {
    let option = `
      <option value="${code}">
        ${code} - ${name}
      </option>
    `;

    select[0].innerHTML += option;
    select[1].innerHTML += option;
  });

  select[0].value = "USD";
  select[1].value = "INR";
}


btn.addEventListener("click", () => {
  let curr1 = select[0].value;
  let curr2 = select[1].value;
  let inputVal = Number(input.value);

  if (!inputVal || inputVal <= 0) {
    alert("Please enter a valid amount");
    return;
  }

  if (curr1 === curr2) {
    alert("Choose different currencies");
    return;
  }

  convert(curr1, curr2, inputVal);
});


function convert(curr1, curr2, inputVal) {
  fetch(
    `https://api.frankfurter.dev/v1/latest?amount=${inputVal}&from=${curr1}&to=${curr2}`
  )
    .then(res => {
      if (!res.ok) {
        throw new Error("Conversion failed");
      }

      return res.json();
    })
    .then(data => {
      result.value = data.rates[curr2];
    })
    .catch(error => {
      console.error(error);
      alert("Unable to convert currency");
    });
}