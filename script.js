var container1 = document.querySelector("#container1")
var action1 = document.querySelector("#action1")

action1.addEventListener("click", () => {
  var paraEle = document.createElement("p")
  paraEle.setAttribute("id", "text1")
  paraEle.innerHTML = "Being honest and having strong moral principles, even when it's difficult."
  paraEle.classList.add("text")
  container1.appendChild(paraEle)

  var btnEle = document.createElement("button")
  btnEle.setAttribute("id", "remove1")
  btnEle.innerHTML = "Done"
  btnEle.classList.add("btn-remove")
  container1.appendChild(btnEle)

  btnEle.addEventListener("click", () => {
    let ele1 = document.querySelector("#text1")
    let ele2 = document.querySelector("#remove1")
    ele1.remove()
    ele2.remove()
  })
})

var container2 = document.querySelector("#container2")
var action2 = document.querySelector("#action2")

action2.addEventListener("click", () => {
  var paraEle = document.createElement("p")
  paraEle.setAttribute("id", "text2")
  paraEle.innerHTML = "Caring for others and showing empathy toward their struggles."
  paraEle.classList.add("text")
  container2.appendChild(paraEle)

  var btnEle = document.createElement("button")
  btnEle.setAttribute("id", "remove2")
  btnEle.innerHTML = "Back"
  btnEle.classList.add("btn-remove")
  container2.appendChild(btnEle)

  btnEle.addEventListener("click", () => {
    let ele1 = document.querySelector("#text2")
    let ele2 = document.querySelector("#remove2")
    ele1.remove()
    ele2.remove()
  })
})

var container3 = document.querySelector("#container3")
var action3 = document.querySelector("#action3")

action3.addEventListener("click", () => {
  var paraEle = document.createElement("p")
  paraEle.setAttribute("id", "text3")
  paraEle.innerHTML = "Respect means treating someone or something with care, kindness."
  paraEle.classList.add("text")
  container3.appendChild(paraEle)

  var btnEle = document.createElement("button")
  btnEle.setAttribute("id", "remove3")
  btnEle.innerHTML = "Return"
  btnEle.classList.add("btn-remove")
  container3.appendChild(btnEle)

  btnEle.addEventListener("click", () => {
    let ele1 = document.querySelector("#text3")
    let ele2 = document.querySelector("#remove3")
    ele1.remove()
    ele2.remove()
  })
})


var container4 = document.querySelector("#container4")
var action4 = document.querySelector("#action4")

action4.addEventListener("click", () => {
  var paraEle = document.createElement("p")
  paraEle.setAttribute("id", "text4")
  paraEle.innerHTML = "Striving to learn, improve, and evolve emotionally."
  paraEle.classList.add("text")
  container4.appendChild(paraEle)

  var btnEle = document.createElement("button")
  btnEle.setAttribute("id", "remove4")
  btnEle.innerHTML = "Return"
  btnEle.classList.add("btn-remove")
  container4.appendChild(btnEle)

  btnEle.addEventListener("click", () => {
    let ele1 = document.querySelector("#text4")
    let ele2 = document.querySelector("#remove4")
    ele1.remove()
    ele2.remove()
  })
})