let amount = document.getElementById("amount");
let term = document.getElementById("term");
let interestrate = document.getElementById("interestrate");
const clearbtn = document.getElementById("clear-btn");
const calculatebtn = document.getElementById("cal");
const repayment = document.getElementById("repayment");
const interestonly = document.getElementById("interestonly");
const radioButtons = document.querySelectorAll('input[name="type"]');
const right = document.getElementById('right')
const maincalculations = document.getElementById("calculation-container");
let result = document.getElementById(".result");


clearbtn.addEventListener("click", () => {
  console.log("clicked");
  amount.value = "";
  term.value = "";
  interestrate.value = "";
  maincalculations.style.display='none'
  right.style.display='flex'
    console.log(result);

  radioButtons.forEach((r) => (r.checked = false));
});

calculatebtn.addEventListener("click", () => {
    console.log(amount.value.length);  
    if (amount.value.length === 0) {
     const result = "Amount is required";
     const error= document.getElementById('erroramount')
     error.style.display= 'flex'

     setTimeout(() => {
        error.style.display= 'none'
     }, 3000)
      console.log(result);
      return;
    } else if (term.value.length === 0) {
        const result = "Term is required";
        const error = document.getElementById('errorterm')
        error.style.display= 'flex'

        setTimeout(() => {
            error.style.display= 'none'
        }, 3000)
        console.log(result);
        return 
    } else if(interestrate.value.length === 0 ){
        const result = 'Interest is required';
        const error = document.getElementById('errorinterest')
        error.style.display= 'flex'
        setTimeout(() => {
            error.style.display= 'none'
        }, 3000)
        console.log(result)
        return
    }
  let selectedType = "";
  radioButtons.forEach((r) => {
    if (r.checked) {
      selectedType = r.value;
    }
  });
  console.log("Selected Type:", selectedType);

  if (selectedType === "repayment") {
    result = calculateRepaymentMortgage();
    console.log(result);
  } else if (selectedType === "interest") {
    result = calculateInterestOnlymortgage();
    console.log(result);
  }else{
    const error=document.getElementById('errortype')
    error.style.display= 'flex'

    setTimeout(()=> {
      error.style.display='none'
    }, 3000)
    return
  }
  const monthlypay=document.getElementById('monthly-pay')
  const total=document.getElementById('total')

  monthlypay.innerHTML= `$${result.monthly.toLocaleString()}`
  total.innerHTML= `$${result.total.toLocaleString()}`
  right.style.display='none'
  maincalculations.style.display= 'flex'
});

function calculateRepaymentMortgage() {
  const p = parseFloat(amount.value);
  const r = parseFloat(interestrate.value) / 100 / 12;
  const n = parseInt(term.value) * 12;

  if (isNaN(p) || isNaN(r) || isNaN(n) || p <= 0 || r <= 0 || n <= 0) {
    return {
      monthly: 0,
      total: 0,
    };
  }
  const monthly = (p * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
  const total = monthly * n;

  return {
    monthly: Math.round(monthly * 100) / 100,
    total: Math.round(total * 100) / 100,
  };
}

function calculateInterestOnlymortgage() {
  const p = parseFloat(amount.value);
  const r = parseFloat(interestrate.value) / 100 / 12;
  const n = parseInt(term.value) * 12;

  if (isNaN(p) || isNaN(r) || isNaN(n) || p <= 0 || r <= 0 || n <= 0) {
    return {
      monthly: 0,
      total: 0,
    };
  }
  const monthly = p * r;
  const total = monthly * n;

  return {
    monthly: Math.round(monthly * 100) / 100,
    total: Math.round(total * 100) / 100,
  };
}

