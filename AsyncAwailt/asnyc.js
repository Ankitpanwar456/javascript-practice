// async await
// async function always return a promise

//  async function greet(){
    // return "rohit" // 
    // return new promise((resolve,reject)=>{
        // resolve("rohit")})

        // 5 vi line our 6 line dono line ka same mtlb he async me hum direct return kar skte he  
//  }

//  const result=greet();
//  result.then((result)=>console.log(result))



 async function github(){
  console.log("github hamra async task he");
  const response=await fetch("https://api.github.com/users");
  const data= await response.json();
  console.log(data);
//   create main div after that insert sub div
  const details=document.getElementById("main");
  for( let info of data)
  {
    const subDiv=document.createElement("div")
    subDiv.className="subDiv";
    const button=document.createElement("button")
    button.className="btn";
    button.textContent="Info";
    button.addEventListener((e)=>{
        e.target
    })
    const image=document.createElement("img");
    const userName=document.createElement("h2");
    const anchor=document.createElement("a");
    image.src=info.avatar_url;
    userName.textContent=info.login;
    anchor.href=info.html_url;
    anchor.textContent="visit Profile";
    subDiv.append(image,userName,anchor,button)
    details.append(subDiv);
 
  }
}

github();