'use strict';
// Logic for Dark Mode, light mode, purple mode
const themes = document.querySelectorAll('.theme');
const toggleBtnBg = document.querySelector('.theme-btn');
const toggleBtn = document.querySelectorAll('.toggleBtn');

// Section themes to change

const themeChanges = {
  bodyTheme: document.body,
  toggleBtnBg: document.querySelector('.theme-btn'),
  toggleBtn: document.querySelectorAll('.toggleBtn'),
  calcDisplay: document.querySelector('#calc-display'),
  btnsBg: document.querySelector('.btns'),
  dotBtn: document.querySelector('.dot'),
  equalTo: document.querySelector('.equalTo'),
  numbersBtns: document.querySelectorAll('.number'),
  operatorBtns: document.querySelectorAll('.operator'),
  deleteBtn: document.querySelector('.delete'),
  resetBtn: document.querySelector('.reset'),
};

let currentIndex = 0;

const toggleBtnArr = Array.from(themeChanges.toggleBtn);
function tbai() {
  toggleBtnArr.forEach((tba, i) => {
    if (i === currentIndex) {
      tba.style.display = 'block';
    } else {
      tba.style.display = 'none';
    }
  });
}

function themetoggling() {
  Object.values(themeChanges).forEach(tItem => {
    if (tItem instanceof NodeList) {
      tItem.forEach(el => {
        el.classList.add('light-mode');

        //   console.log(el); LOGS THE OBJECT WITH THAT PROPERTY OF NODELIST
      }); // loop inside the NodeList
    } else {
      tItem.classList.add('light-mode');
      // console.log(tItem); // single element
    }
  });
}
function nextToggling() {
  Object.values(themeChanges).forEach(togItem => {
    if (togItem instanceof NodeList) {
      togItem.forEach(ele => {
        if (ele.classList.contains('light-mode')) {
          ele.classList.remove('light-mode');
          ele.classList.add('purple-mode');

          //   console.log(el); LOGS THE OBJECT WITH THAT PROPERTY OF NODELIST
        }
      }); // loop inside the NodeList
    } else {
      togItem.classList.remove('light-mode');
      togItem.classList.add('purple-mode');
      // console.log(tItem); // single element
    }
  });
}

function resetToggling() {
  Object.values(themeChanges).forEach(togItem => {
    if (togItem instanceof NodeList) {
      togItem.forEach(ele => {
        ele.classList.remove('light-mode');
        ele.classList.remove('purple-mode');

        //   console.log(el); LOGS THE OBJECT WITH THAT PROPERTY OF NODELIST
      }); // loop inside the NodeList
    } else {
      togItem.classList.remove('light-mode');
      togItem.classList.remove('purple-mode');
      // console.log(tItem); // single element
    }
  });
}

// The Two other buttons should be hidden on loading the page
document.addEventListener('DOMContentLoaded', function () {
  console.log('DOM fully loaded and parsed');
  tbai();
});
// once i click the button it switches to the next button
toggleBtnBg.addEventListener('click', function (a) {
  const target = a.target;
  console.log(target);
  //   if i click the theme button
  if (target === toggleBtnBg) {
    // then add to the current index
    currentIndex++;
    tbai();
    if (currentIndex === 1) {
      themetoggling();
    }
    if (currentIndex === 2) {
      nextToggling();
    }

    if (currentIndex >= toggleBtnArr.length) {
      currentIndex = 0;
      tbai();
      resetToggling();
    }
  }
});

// LOGIC FOR CALCULATION

// GET ALL THE NUMBERS
const allBtns = document.querySelectorAll('.btns button');
const screenDisplay = document.querySelector('#calc-display');
const dot = document.querySelector('.dot');
const numbers = document.querySelectorAll('.number');
const operators = document.querySelectorAll('.operator');
const reset = document.querySelector('.reset');
const equalTo = document.querySelector('.equalTo');
const del = document.querySelector('.delete');

let firstNumbers;
let secondNumbers;
let step = 0;
let operation;
let result = 0;
let firstNumArr = [];
let secondNumArr = [];
let dotUsed = false;

function getNumbers() {
  numbers.forEach(number => {
    number.addEventListener('click', function () {
      if (step === 0 || step === 1) {
        firstNumArr.push(number.textContent);
        step = 1;
        screenDisplay.value = firstNumArr.join('');
      } else if (step === 2) {
        secondNumArr.push(number.textContent);
        screenDisplay.value = secondNumArr.join('');
      }
    });
  });
}
getNumbers();

operators.forEach(op => {
  op.addEventListener('click', function (e) {
    step = 2;
    operation = e.target.textContent;
    dotUsed = false;
  });
});

function forClear() {
  step = 0;
  screenDisplay.value = 0;
  operation = null;
  result = 0;
  firstNumArr = [];
  secondNumArr = [];
  firstNumbers = null;
  secondNumbers = null;
  dotUsed = false;
}

function forDot() {
  dot.addEventListener('click', function () {
    if (step === 0 || step === 1) {
      if (!firstNumArr.includes('.')) {
        firstNumArr.push('.');
        firstNumbers = Number(firstNumArr.join(''));
        screenDisplay.value = firstNumArr.join('');
      }
    } else if (step === 2) {
      if (!secondNumArr.includes('.')) {
        secondNumArr.push('.');
        secondNumbers = Number(secondNumArr.join(''));
        screenDisplay.value = secondNumArr.join('');
      }
    }
  });
}
forDot();

function forDelete() {
  del.addEventListener('click', function () {
    if (step === 0 || step === 1) {
      if (firstNumArr.length > 0) {
        firstNumArr.pop();
        if (firstNumArr.length === 0) {
          screenDisplay.value = '';
          firstNumbers = null;
        } else {
          firstNumbers = Number(firstNumArr.join(''));
          screenDisplay.value = firstNumArr.join('');
        }
      }
    } else if (step === 2) {
      if (secondNumArr.length > 0) {
        secondNumArr.pop();
        if (secondNumArr.length === 0) {
          screenDisplay.value = '';
          secondNumbers = null;
        } else {
          secondNumbers = Number(secondNumArr.join(''));
          screenDisplay.value = secondNumArr.join('');
        }
      }
    }
  });
}
forDelete();

function calculateEquals() {
  firstNumbers = Number(firstNumArr.join(''));
  secondNumbers = Number(secondNumArr.join(''));

  if (operation === '+') {
    result = firstNumbers + secondNumbers;
  } else if (operation === '-') {
    result = firstNumbers - secondNumbers;
  } else if (operation === 'x') {
    result = firstNumbers * secondNumbers;
  } else if (operation === '/') {
    result = firstNumbers / secondNumbers;
  }

  screenDisplay.value = result;
}

reset.addEventListener('click', forClear);
equalTo.addEventListener('click', calculateEquals);
