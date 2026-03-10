const todos = document.querySelector(".todos")
const input = document.getElementById("input")

console.log(todos);
function handle(e) {
    e.preventDefault()
    const newDev = document.createElement("div")
    newDev.setAttribute("class", 'todo')
    newDev.innerHTML =  `<p>${input.value}</p> <div><button id="btn"><i class="fa-solid fa-pencil"></i></button> <button id="btn"><i class="fa-solid fa-trash-can"></i></button></div>`
    newDev.addEventListener("click", () => {
        newDev.classList.add("line")
    })

    const deleteBtn = newDev.children[1]
    deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        newDev.remove()
    })
    console.log(deleteBtn);
    
    todos.appendChild(newDev)
}
const btn = document.getElementById("btn")
todos.addEventListener("click", (e) => {
    let child = todos.children
    
})