import React from 'react'

const App = () => {
  localStorage.setItem("Name1","Tejasree")
  localStorage.setItem("Name2","Hemasree")
  localStorage.clear();
    localStorage.setItem("Name2","Hemasree")

  localStorage.getItem("Name2")
  localStorage.removeItem("Name2")
  const user={name:"Gowtham",age:21}
  localStorage.setItem("user", JSON.stringify(user));
  const user1=JSON.parse(localStorage.getItem("user"))
  console.log(user1.name)
  return (
    <div>
      App
    </div>
  )
}

export default App
